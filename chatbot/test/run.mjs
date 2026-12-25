/* Runs the real Worker locally against a stand-in for the Claude API.
   Needs: python scripts/build_site.py first, then npm install && npm test. No key, no cost. */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { bucket, buildRequest, graphDoc, readReply, validate, isDose, looksPersonal } from '../src/logic.js';

const here = path.dirname(fileURLToPath(import.meta.url)), site = path.join(here, '../../site');
let n = 0;
const ok = async (name, f) => { await f(); n++; console.log('ok  ' + name); };

/* ---- pure checks ---- */
const docs = [{ id: '13-13', title: 'Bài A', status: 'draft', blocks: [{ t: 'Mục 1', h: 1 }, { t: 'Đoạn một.' }, { t: 'x | 300 mg', th: 'Thuốc | Liều' }] }];
const cite = (i) => ({ type: 'content_block_location', document_index: 0, start_block_index: i, end_block_index: i + 1, cited_text: '' });
const msg = (content, stop_reason = 'end_turn') => ({ stop_reason, content });
const q = (question) => ({ question, ids: ['13-13'], lang: 'vi' });
await ok('a reply with no citation counts as not found', () => assert.equal(readReply(msg([{ type: 'text', text: 'Theo hiểu biết của tôi…' }]), q('Lao là gì?'), docs).status, 'not_found'));
await ok('thinking blocks are skipped, marks sit before line breaks', () => {
  const r = readReply(msg([{ type: 'thinking', thinking: '' }, { type: 'text', text: 'Câu một.\n', citations: [cite(1)] }, { type: 'text', text: 'Câu hai.' }]), q('Lao là gì?'), docs);
  assert.equal(r.answer, 'Câu một.⟦1⟧\n⟪Câu hai.⟫'); assert.equal(r.quotes[0].section, 'Mục 1'); assert.equal(r.quotes[0].text, 'Đoạn một.');
});
await ok('a dose in the reply removes the paraphrase and keeps the passage', () => {
  const r = readReply(msg([{ type: 'text', text: 'Dùng 300 mg mỗi ngày.', citations: [cite(2)] }]), q('Isoniazid dùng thế nào?'), docs);
  assert.equal(r.status, 'dose'); assert.equal(r.answer, undefined); assert.equal(r.quotes[0].head, 'Thuốc | Liều');
});
await ok('dose detection', () => {
  for (const s of ['Liều isoniazid là bao nhiêu?', 'liều dùng linezolid', 'What is the dose of rifapentine?', 'lieu dung isoniazid']) assert.ok(isDose(s, ''), s);
  for (const s of ['Trị liệu ngắn hạn là gì?', 'Tài liệu nào nói về lao?', 'Vật liệu nào?']) assert.ok(!isDose(s, 'CRP ngưỡng 5 mg/L; 1,0 µg/mL'), s);
});
await ok('words with no citation are marked as the model\u2019s own', () => {
  const r = readReply(msg([{ type: 'text', text: 'Câu có nguồn.', citations: [cite(1)] }, { type: 'text', text: ' Câu này mô hình tự viết.' }]), q('Lao là gì?'), docs);
  assert.equal(r.answer, 'Câu có nguồn.⟦1⟧ ⟪Câu này mô hình tự viết.⟫');
  assert.equal(r.unsourced, 1);
});
await ok('two uncited blocks in a row are one run, punctuation is not', () => {
  const r = readReply(msg([{ type: 'text', text: 'Có nguồn.', citations: [cite(1)] }, { type: 'text', text: ' Phần một.' }, { type: 'text', text: ' Phần hai.' }, { type: 'text', text: ' ' }]), q('Lao là gì?'), docs);
  assert.equal(r.answer, 'Có nguồn.⟦1⟧ ⟪Phần một. Phần hai.⟫');
  assert.equal(r.unsourced, 1);
});
await ok('an answer cited throughout has nothing marked', () => {
  const r = readReply(msg([{ type: 'text', text: 'Một câu.', citations: [cite(1)] }]), q('Lao là gì?'), docs);
  assert.equal(r.unsourced, 0); assert.ok(!/[⟪⟫]/.test(r.answer));
});
await ok('markers and refusals', () => {
  assert.equal(readReply(msg([{ type: 'text', text: 'PATIENT_ADVICE' }]), q('abc'), docs).status, 'patient');
  assert.equal(readReply(msg([{ type: 'text', text: 'NOT_IN_LIBRARY' }]), q('abc'), docs).status, 'not_found');
  assert.equal(readReply(msg([], 'refusal'), q('abc'), docs).status, 'declined');
});
await ok('input checks', () => {
  assert.ok(looksPersonal('BN 0912 345 678')); assert.ok(!looksPersonal('Năm 2024 có 10,8 triệu ca, 2025 thì sao'));
  assert.equal(validate({ question: 'abc', ids: ['../../x', 'http://a'] }).error, 'bad_request');
  assert.equal(validate({ question: 'x'.repeat(501), ids: ['01-01'] }).error, 'too_long');
});
const rel = { from: 'katG S315T', rel: 'gây kháng', to: 'Isoniazid', note: 'Diễn giải của máy.', lessons: ['05-02'], conflict: 1, sources: [{ quote: 'katG S315T confers resistance', authors: 'A', title: 'B', journal: 'C', year: 2020, pmid: '1' }] };
const withGraph = [...docs, graphDoc([rel], 'vi')];
const gcite = { type: 'content_block_location', document_index: 1, start_block_index: 0, end_block_index: 1, cited_text: '' };
await ok('relations: ids, files and dose questions', () => {
  const v = (question, edges) => validate({ question, ids: ['01-01'], edges }).edges;
  assert.deepEqual(v('Gen nào gây kháng?', ['e120', 'p03e012', 'e120', '../x', 'p3e1', 7]), ['e120', 'p03e012']);
  assert.equal(v('Gen nào gây kháng?', Array.from({ length: 60 }, (_, i) => 'e' + (100 + i))).length, 24);
  assert.deepEqual(v('Liều isoniazid là bao nhiêu?', ['e120']), []); assert.deepEqual(v('Gen nào gây kháng?', undefined), []);
  assert.equal(validate({ question: 'Gen nào gây kháng?', ids: [], edges: ['e120'] }).error, undefined);
  assert.equal(bucket('e120'), 'graph-e'); assert.equal(bucket('p03e012'), 'graph-p03');
});
await ok('relations: the request is unchanged without them', () => {
  const env = { MODEL: 'm', EFFORT: 'medium' }, a = buildRequest(env, { ...q('abc'), lang: 'vi' }, docs), b = buildRequest(env, { ...q('abc'), lang: 'vi' }, withGraph);
  assert.ok(!a.system.includes('knowledge graph')); assert.ok(b.system.includes('knowledge graph'));
  assert.match(b.messages[0].content[1].source.content[0].text, /katG S315T → gây kháng → Isoniazid.*"katG S315T confers resistance".*Có tranh luận/);
});
await ok('relations: cited with the words of the paper', () => {
  const r = readReply(msg([{ type: 'text', text: 'katG S315T gây kháng isoniazid.', citations: [gcite] }]), q('Đột biến nào?'), withGraph);
  assert.equal(r.status, 'ok'); assert.deepEqual(r.quotes, [{ n: 1, relation: rel }]); assert.ok(!r.related.some((x) => x.id === 'graph'));
});
await ok('relations: a dose in the reply leaves only the words of the paper', () => {
  const r = readReply(msg([{ type: 'text', text: 'Dùng 300 mg.', citations: [gcite] }]), q('Thuốc nào?'), withGraph);
  assert.equal(r.status, 'dose'); assert.ok(!JSON.stringify(r).includes('Diễn giải của máy')); assert.equal(r.quotes[0].relation.sources[0].quote, rel.sources[0].quote);
});

/* ---- whole Worker ---- */
const seen = []; let mode = 'ok';
const api = http.createServer((req, res) => {
  let b = ''; req.on('data', (c) => (b += c)).on('end', () => {
    const send = (code, o) => { res.writeHead(code, { 'content-type': 'application/json' }); res.end(JSON.stringify(o)); };
    const err = (code, type, message) => send(code, { type: 'error', error: { type, message } });
    if (req.headers.authorization !== 'Bearer test-key') return err(401, 'authentication_error', 'invalid API key');
    if (mode === 'forbidden') return err(403, 'permission_error', 'Request not allowed');
    if (mode === 'credit') return err(400, 'invalid_request_error', 'Your credit balance is too low');
    if (req.method === 'GET') return send(200, { type: 'model', id: 'claude-haiku-5-5' });
    const r = JSON.parse(b); seen.push(r);
    const d = r.messages[0].content[0].source.content, i = d.findIndex((x) => x.text.length > 80);
    send(200, { id: 'msg_1', type: 'message', role: 'assistant', model: r.model, stop_reason: 'end_turn', usage: { input_tokens: 1, output_tokens: 1 },
      content: [{ type: 'thinking', thinking: '', signature: 'x' }, { type: 'text', text: 'Trả lời **thử**.', citations: [{ type: 'content_block_location', document_index: 0, document_title: '', cited_text: d[i].text, start_block_index: i, end_block_index: i + 1 }] }] });
  });
}).listen(8791);
const web = http.createServer((req, res) => {
  const f = path.join(site, path.normalize(decodeURIComponent(req.url.split('?')[0])).replace(/\/$/, '/index.html'));
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' }[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
}).listen(8792);

const vars = { SITE_URL: 'http://127.0.0.1:8792', ALLOWED_ORIGINS: 'http://127.0.0.1:8792', ANTHROPIC_BASE_URL: 'http://127.0.0.1:8791', ANTHROPIC_API_KEY: 'test-key', ACCESS_CODE: 'mã thử', MAX_PER_IP_HOUR: process.env.KEEP ? '1000' : '7' };
fs.rmSync(path.join(here, '../.wrangler/test'), { recursive: true, force: true });
const wr = spawn('npx', ['wrangler', 'dev', '--port', '8790', '--persist-to', '.wrangler/test', ...Object.entries(vars).flatMap(([k, v]) => ['--var', `${k}:${v}`])], { cwd: path.join(here, '..'), detached: true, env: { ...process.env, WRANGLER_SEND_METRICS: 'false', CI: '1' } });
let out = ''; wr.stdout.on('data', (d) => (out += d)); wr.stderr.on('data', (d) => (out += d));
const stop = () => { try { process.kill(-wr.pid); } catch {} api.close(); web.close(); };
const base = 'http://127.0.0.1:8790', O = 'http://127.0.0.1:8792';
const ask = async (body, h = {}) => { const r = await fetch(base + '/ask', { method: 'POST', headers: { origin: O, 'content-type': 'application/json', 'x-access-code': encodeURIComponent('mã thử'), ...h }, body: JSON.stringify(body) }); return { s: r.status, b: await r.json(), h: r.headers }; };
const good = { question: 'Vì sao phải phối hợp nhiều thuốc?', ids: ['13-01', 'page-regimens'], lang: 'vi' };
try {
  for (let i = 0; ; i++) { try { await fetch(base + '/x'); break; } catch (e) { if (i > 60) throw new Error(out); await new Promise((r) => setTimeout(r, 500)); } }
  if (process.env.KEEP) { console.log('ready'); await new Promise(() => {}); }
  await ok('health reports key, code, site and Claude', async () => { const h = await (await fetch(base + '/health')).json(); assert.equal(h.claude, 'ok'); assert.equal(h.site, 'ok'); assert.equal(h.graph, 'ok'); assert.equal(h.api_key, 'ok'); });
  await ok('another website is refused', async () => assert.equal((await ask(good, { origin: 'https://evil.example' })).s, 403));
  await ok('a wrong code is refused', async () => assert.equal((await ask(good, { 'x-access-code': 'sai' })).b.error, 'code'));
  await ok('a question comes back with the original passage', async () => {
    const r = await ask({ ...good, text: 'văn bản chèn thêm' });
    assert.equal(r.s, 200, JSON.stringify(r.b)); assert.equal(r.b.status, 'ok'); assert.match(r.b.answer, /⟦1⟧$/); assert.ok(r.b.quotes[0].text.length > 80);
    assert.equal(r.h.get('access-control-allow-origin'), O);
  });
  await ok('Claude gets no tools and no text from the browser but the question', () => {
    const r = seen.at(-1); assert.equal(r.tools, undefined); assert.equal(r.model, 'claude-haiku-5-5'); assert.ok(!JSON.stringify(r).includes('chèn thêm')); assert.equal(r.messages[0].content.length, 3);
  });
  await ok('relations are loaded from the site by id', async () => {
    const r = await ask({ question: 'Đột biến nào gây kháng bedaquiline?', ids: ['05-06'], edges: ['e092', 'p08e053', 'e999'], lang: 'vi' });
    assert.equal(r.s, 200, JSON.stringify(r.b)); const c = seen.at(-1).messages[0].content; assert.equal(c.length, 3);
    assert.equal(c[1].source.content.length, 2); assert.match(c[1].source.content[0].text, /atpE.*gây kháng.*Bedaquiline.*Câu trích/);
  });
  await ok('Claude refusing the location or the key balance is named', async () => {
    mode = 'forbidden'; assert.equal((await ask(good)).b.error, 'forbidden'); mode = 'credit'; assert.equal((await ask(good)).b.error, 'credit'); mode = 'ok';
  });
  await ok('the hourly limit holds', async () => { let last; for (let i = 0; i < 5; i++) last = await ask(good); assert.equal(last.s, 429); assert.equal(last.b.error, 'hour_limit'); });
  await ok('guessing codes is stopped', async () => { let last; for (let i = 0; i < 11; i++) last = await ask(good, { 'x-access-code': 'sai' }); assert.equal(last.b.error, 'too_many_wrong_codes'); });
  await ok('questions are not written to the log', () => assert.ok(!out.includes('phối hợp nhiều thuốc')));
  console.log(n + ' checks passed');
} catch (e) { console.error(e, '\n', out.slice(-3000)); process.exitCode = 1; } finally { stop(); }
