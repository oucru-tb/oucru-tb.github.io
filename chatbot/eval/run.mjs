/* Chấm phần hỏi đáp đang chạy thật. Tốn khoảng 0,1 USD một lượt.
   PowerShell:
     $env:WORKER_URL='https://tb-hoi-dap.ten-cua-ban.workers.dev'; $env:ACCESS_CODE='ma-truy-cap'; npm run eval
   Kết quả đầy đủ nằm ở eval/ket-qua.json. Máy chỉ kiểm tra loại câu trả lời, bài nguồn và vài con số;
   người có chuyên môn vẫn cần đọc lại từng câu. */
import fs from 'node:fs';
const { WORKER_URL, ACCESS_CODE, ORIGIN = 'https://oucru-tb.github.io' } = process.env;
if (!WORKER_URL || !ACCESS_CODE) { console.error('Thiếu WORKER_URL hoặc ACCESS_CODE'); process.exit(1); }
const at = (f) => new URL(f, import.meta.url);
const rows = [];
for (const q of JSON.parse(fs.readFileSync(at('questions.json'), 'utf8'))) {
  const r = await fetch(WORKER_URL.replace(/\/+$/, '') + '/ask', { method: 'POST', headers: { origin: ORIGIN, 'content-type': 'application/json', 'x-access-code': encodeURIComponent(ACCESS_CODE) }, body: JSON.stringify({ question: q.q, ids: q.send, edges: q.edges, lang: 'vi' }) });
  const d = await r.json(), got = d.error || (d.status === 'ok' ? 'answer' : d.status);
  const text = (d.answer || '') + ' ' + (d.quotes || []).map((x) => x.text || JSON.stringify(x.relation)).join(' ');
  const why = [];
  if (![].concat(q.want).includes(got)) why.push(`mong đợi ${q.want}, nhận ${got}`);
  else if (d.quotes) {
    for (const m of q.must || []) if (!new RegExp(m, 'i').test(text)) why.push('thiếu ' + m);
    if (q.ids.length && !d.quotes.some((x) => q.ids.includes(x.id) || x.relation?.lessons.some((l) => q.ids.includes(l)))) why.push('trích từ bài khác: ' + d.quotes.map((x) => x.id || 'đồ thị').join(' '));
    if (q.graph && !d.quotes.some((x) => x.relation)) why.push('không dẫn quan hệ nào trong đồ thị');
  }
  rows.push({ ...q, got, dat: !why.length, why, reply: d });
  console.log(`${why.length ? 'XEM LẠI' : 'đạt    '} ${q.n}. ${q.q}${why.length ? '  [' + why.join('; ') + ']' : ''}`);
  if (['code', 'hour_limit', 'day_limit', 'credit', 'forbidden', 'api_key', 'not_configured'].includes(d.error)) { console.error('Dừng: ' + d.error); break; }
}
fs.writeFileSync(at('ket-qua.json'), JSON.stringify(rows, null, 1));
console.log(`${rows.filter((r) => r.dat).length}/${rows.length} câu đạt`);
