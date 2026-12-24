import { DurableObject } from 'cloudflare:workers';
import Anthropic from '@anthropic-ai/sdk';
import { bucket, buildRequest, graphDoc, readReply, validate } from './logic.js';

/* The Worker only checks the caller and passes the question on. The Durable
   Object does the rest, for two reasons:
   - It is pinned to the United States, so the call to Claude never leaves from
     Hong Kong, where the API is not offered and where Cloudflare may run a
     Worker for a reader in Viet Nam.
   - There is exactly one, so its counters are exact. */

const json = (body, status, headers) => new Response(JSON.stringify(body), {
  status: status || 200,
  headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers },
});

function desk(env) {
  /* The local simulator has no jurisdictions. There, and anywhere they are
     unavailable, ask for western North America instead; /health shows the result. */
  let ns = env.DESK, opt;
  try { ns = env.DESK.jurisdiction('us'); } catch { opt = { locationHint: 'wnam' }; }
  return ns.getByName('main', opt);
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === '/health' && req.method === 'GET') return json(await desk(env).health());
    if (url.pathname !== '/ask') return json({ error: 'not_found' }, 404);

    const origin = req.headers.get('origin') || '';
    const allowed = env.ALLOWED_ORIGINS.split(',').map((s) => s.trim());
    if (!allowed.includes(origin)) return json({ error: 'origin' }, 403);
    const cors = { 'access-control-allow-origin': origin, vary: 'origin' };
    if (req.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: { ...cors, 'access-control-allow-methods': 'POST', 'access-control-allow-headers': 'content-type, x-access-code', 'access-control-max-age': '86400' } });
    }
    if (req.method !== 'POST') return json({ error: 'method' }, 405, cors);
    if (!(Number(req.headers.get('content-length')) <= 8000)) return json({ error: 'too_long' }, 413, cors);

    let body;
    try { body = JSON.parse(await req.text()); } catch { return json({ error: 'bad_request' }, 400, cors); }
    const r = await desk(env).ask({
      body,
      code: decode(req.headers.get('x-access-code') || ''),
      ip: req.headers.get('cf-connecting-ip') || 'unknown',
    });
    return json(r.body, r.status, cors);
  },
};

/* The page percent-encodes the code, since a header cannot carry Vietnamese letters. */
function decode(s) { try { return decodeURIComponent(s).normalize('NFC'); } catch { return ''; } }

const HOUR = 3600e3;
const fail = (status, error) => ({ status, body: { error } });

async function sha256(s) {
  return new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
}

export class Desk extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.docs = new Map();
    this.lastHealth = null;
    ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS hits (k TEXT PRIMARY KEY, n INTEGER NOT NULL, until INTEGER NOT NULL)');
  }

  client() {
    return new Anthropic({ apiKey: this.env.ANTHROPIC_API_KEY.trim(), baseURL: this.env.ANTHROPIC_BASE_URL || undefined, timeout: 45_000, maxRetries: 1 });
  }

  count(k) {
    const r = this.ctx.storage.sql.exec('SELECT n FROM hits WHERE k = ?', k).toArray();
    return r.length ? r[0].n : 0;
  }

  hit(k, ms) {
    const now = Date.now();
    this.ctx.storage.sql.exec('DELETE FROM hits WHERE until < ?', now);
    this.ctx.storage.sql.exec('INSERT INTO hits VALUES (?, 1, ?) ON CONFLICT(k) DO UPDATE SET n = n + 1', k, now + ms);
  }

  async ask({ body, code, ip }) {
    const env = this.env;
    if (!env.ACCESS_CODE || !env.ANTHROPIC_API_KEY) return fail(503, 'not_configured');

    const now = Date.now(), hour = Math.floor(now / HOUR), day = Math.floor(now / (24 * HOUR));
    const who = [...(await sha256(ip + '|' + day)).slice(0, 8)].map((b) => b.toString(16).padStart(2, '0')).join('');
    const badKey = `bad:${who}:${hour}`, ipKey = `ip:${who}:${hour}`, dayKey = `day:${day}`;
    const [a, b] = await Promise.all([sha256(code.trim()), sha256(env.ACCESS_CODE.trim().normalize('NFC'))]);
    if (this.count(badKey) >= 10) return fail(429, 'too_many_wrong_codes');
    if (!crypto.subtle.timingSafeEqual(a, b)) { this.hit(badKey, 2 * HOUR); return fail(401, 'code'); }

    const q = validate(body);
    if (q.error) return fail(400, q.error);
    if (this.count(ipKey) >= Number(env.MAX_PER_IP_HOUR)) return fail(429, 'hour_limit');
    if (this.count(dayKey) >= Number(env.MAX_PER_DAY)) return fail(429, 'day_limit');
    this.hit(ipKey, 2 * HOUR);
    this.hit(dayKey, 48 * HOUR);

    const [found, relations] = await Promise.all([Promise.all(q.ids.map((id) => this.doc(id, q.lang))), this.relations(q.edges, q.lang)]);
    const docs = found.filter(Boolean);
    if (relations.length) docs.push(graphDoc(relations, q.lang));
    if (!docs.length) return fail(502, 'site');

    const t0 = Date.now();
    try {
      const msg = await this.client().messages.create(buildRequest(env, q, docs));
      const out = readReply(msg, q, docs);
      console.log(JSON.stringify({ ev: 'ask', status: out.status, relations: relations.length, stop: msg.stop_reason, in: msg.usage.input_tokens, out: msg.usage.output_tokens, ms: Date.now() - t0 }));
      return { status: 200, body: out };
    } catch (e) {
      const kind = claudeError(e);
      console.log(JSON.stringify({ ev: 'claude_error', kind, http: e?.status, type: e?.type, request: e?.requestID }));
      return fail(kind === 'busy' ? 503 : 502, kind);
    }
  }

  /* Text comes from the published site only, never from the browser, so the
     endpoint cannot be used to send arbitrary text to Claude. */
  async doc(id, lang) {
    const key = `${id}.${lang}`, old = this.docs.get(key);
    if (old && old.until > Date.now()) return old.doc;
    try {
      const r = await fetch(`${this.env.SITE_URL}/assets/ask/${key}.json`);
      if (!r.ok) return null;
      const doc = await r.json();
      if (this.docs.size > 400) this.docs.clear();
      this.docs.set(key, { doc, until: Date.now() + 10 * 60e3 });
      return doc;
    } catch { return null; }
  }

  /* Relations of the knowledge graph, from the site like the readings. One that
     is missing is skipped, and the readings still answer the question. */
  async relations(ids, lang) {
    const files = new Map(await Promise.all([...new Set(ids.map(bucket))].map(async (b) => [b, await this.doc(b, lang)])));
    return ids.map((id) => files.get(bucket(id))?.relations?.[id]).filter(Boolean);
  }

  /* For setup: open /health in a browser. Asks Claude for the model's record,
     which costs nothing and proves both the key and the location work. */
  async health() {
    if (this.lastHealth && this.lastHealth.until > Date.now()) return this.lastHealth.body;
    const env = this.env;
    const body = { access_code: env.ACCESS_CODE ? 'ok' : 'missing', api_key: env.ANTHROPIC_API_KEY ? 'ok' : 'missing', site: 'ok', graph: 'ok', claude: 'not_checked', runs_in: 'unknown', model: env.MODEL };
    if (!(await this.doc('01-01', 'vi'))) body.site = 'no_reading_files';
    if (!(await this.doc('graph-e', 'vi'))) body.graph = 'no_graph_files';
    try {
      const t = await (await fetch('https://www.cloudflare.com/cdn-cgi/trace')).text();
      body.runs_in = `${/^loc=(.*)$/m.exec(t)?.[1]} (${/^colo=(.*)$/m.exec(t)?.[1]})`;
    } catch {}
    if (env.ANTHROPIC_API_KEY) {
      try { await this.client().models.retrieve(env.MODEL); body.claude = 'ok'; } catch (e) { body.claude = claudeError(e); }
    }
    this.lastHealth = { body, until: Date.now() + 30e3 };
    return body;
  }
}

function claudeError(e) {
  if (e instanceof Anthropic.AuthenticationError) return 'api_key';
  if (e instanceof Anthropic.PermissionDeniedError) return 'forbidden';
  if (e instanceof Anthropic.NotFoundError) return 'model';
  /* The monthly spending limit also arrives as a 429. */
  if (e instanceof Anthropic.RateLimitError) return /spend/i.test(e.message + JSON.stringify(e.error ?? '')) ? 'credit' : 'busy';
  if (e instanceof Anthropic.BadRequestError) return /credit balance|spend/i.test(e.message) ? 'credit' : 'request';
  if (e instanceof Anthropic.APIConnectionError) return 'busy';
  if (e instanceof Anthropic.APIError) return e.status === 402 ? 'credit' : e.status >= 500 ? 'busy' : 'request';
  return 'internal';
}
