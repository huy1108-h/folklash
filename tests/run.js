// Chạy bộ test. Cần: npm i playwright (và npx playwright install chromium).
//   node tests/run.js                 chạy hết
//   node tests/run.js hero map-torii  chỉ những bài có tên chứa các chữ này
//   PICS=1 node tests/run.js map-court  chụp thêm ảnh vào tests/out (vài bài có)
//   node tests/run.js fuzz 60         chơi ngẫu nhiên trong 60 giây
//   node tests/run.js monkey 60       bấm loạn mọi nút trong 60 giây
//   node tests/run.js bot giong 10 drum 0   bot đánh 10 ván, in tỉ lệ thắng (thêm MODE=endless để chơi tiếp tới chết, MODE=rush cho Boss Rush, MODE=tall với số thứ tự truyện thay cho tên tướng)
// Bài nào sai sẽ in chữ SAI kèm dữ liệu. Bài sai lúc chạy chung được chạy lại một mình, vì vài bài nhạy với máy đang bận.
const http = require('http'), fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const ROOT = path.join(__dirname, '..'), OUT = path.join(__dirname, 'out'), CASES = path.join(__dirname, 'cases');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((q, r) => {
  let f = path.normalize(path.join(ROOT, decodeURIComponent(q.url.split('?')[0]))); if (f !== ROOT && !f.startsWith(ROOT + path.sep)) return r.writeHead(403).end();
  if (f.endsWith(path.sep)) f += 'index.html'; fs.readFile(f, (e, b) => { if (e) return r.writeHead(404).end(); if (/[?&]plain/.test(q.url)) b = b.toString().replace('</body>', NO_HOLIDAY + (/[?&]doors/.test(q.url) ? '' : NO_DOORS) + (/[?&]sky/.test(q.url) ? '' : NO_SKY) + '</body>'); r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }).end(b); });
});
// Các bài thường chạy như ngày không có lễ, để kết quả giống nhau mọi ngày trong năm. Bài holiday, fuzz, monkey và bot thì theo ngày thật.
const NO_HOLIDAY = '<script>HOL_DAYS.find = () => undefined</script>', NO_DOORS = '<script>for (const k in RITES) RITES[k].step = () => {}</script>', NO_SKY = '<script>rollSky = () => {}; cryTime = () => 999</script>', envOf = (c, env) => c.n === 'holiday' ? env : { ...env, GAME_URL: env.GAME_URL + (['doors', 'sky'].includes(c.n) ? '?plain&' + c.n : '?plain') }; // bài thường: không có lễ, trời quang, cửa giấu không tự mở
const run = (file, args, env, limit = 100000) => new Promise(ok => {
  let s = ''; const t0 = Date.now(), p = spawn(process.execPath, [file, ...args], { cwd: OUT, env: { ...process.env, ...env } }), t = setTimeout(() => { s += '\nSAI: quá giờ'; p.kill('SIGKILL'); }, limit);
  p.stdout.on('data', d => s += d); p.stderr.on('data', d => s += d); p.on('close', code => { clearTimeout(t); const last = s.trimEnd().split('\n').pop(); ok({ s: s.trim(), sec: Math.round((Date.now() - t0) / 1000), bad: !!code || /\bSAI\b|\w*Error\b/.test(s) || /\[[^\[\]]+\]$/.test(last) && /pageerror/.test(fs.readFileSync(file, 'utf8')) && !/\[\s*\]$/.test(last) }); });
});
server.listen(0, '127.0.0.1', async () => {
  fs.mkdirSync(OUT, { recursive: true }); const env = { GAME_URL: `http://localhost:${server.address().port}/index.html` }, [cmd, ...a] = process.argv.slice(2); let fail = 0;
  if (['fuzz', 'bot', 'monkey'].includes(cmd)) { const r = await run(path.join(__dirname, cmd + '.js'), a, { ...env, ...(cmd === 'bot' ? { MAP: a[2] || 'drum', DG: a[3] || '0' } : {}) }, 1800000); console.log(r.s); fail = r.bad ? 1 : 0; }
  else {
    const want = process.argv.slice(2), L = []; for (const f of fs.readdirSync(CASES).sort()) { const n = f.replace('.js', ''); if (want.length && !want.some(w => n.includes(w))) continue; for (const x of n === 'continue-run' ? ['A', 'B', 'C', 'D'] : ['']) L.push({ n: (n + ' ' + x).trim(), f: path.join(CASES, f), a: x ? [x] : process.env.PICS ? ['1'] : [], limit: n === 'save-size' ? 180000 : undefined }); }
    if (!L.length) { console.log('Không có bài nào khớp.'); process.exit(1); }
    const q = [...L], again = []; await Promise.all(Array.from({ length: +process.env.JOBS || 4 }, async () => { for (let c; c = q.shift();) { const r = await run(c.f, c.a, envOf(c, env), c.limit); console.log(r.bad ? '?' : 'ok', c.n, r.sec + 's'); if (r.bad) again.push([c, r]); if (process.env.VERBOSE) console.log(r.s); } }));
    for (const [c, r] of again) { const r2 = await run(c.f, c.a, envOf(c, env), c.limit); if (r2.bad) { fail++; console.log('\nHỎNG', c.n, '\n' + r2.s.slice(0, 1500)); } else console.log('\nchập chờn', c.n, '(chạy riêng thì qua) lần đầu:', (r.s.split('\n').filter(l => /SAI|Error|\[.+\]$/.test(l)).join('\n') || r.s.slice(-300)).slice(0, 700)); }
    console.log(`\n${L.length - fail}/${L.length} bài qua`);
  }
  server.close(); process.exit(fail ? 1 : 0);
});
