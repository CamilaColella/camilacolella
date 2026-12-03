// Genera assets/og/<lang>/<ref>.png (1200×630) y <ref>-thumb.webp (800×420, vía ImageMagick).
// Uso: python3 scripts/og.py > /tmp/og.json && node scripts/og.js /tmp/og.json
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path'); const { execFileSync } = require('child_process');
const root = path.resolve(__dirname, '..');
const items = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const font = f => 'data:font/woff2;base64,' + fs.readFileSync(path.join(root, 'assets/fonts', f)).toString('base64');
const colors = { measured:'#0b4f7a', decision:'#4a3aa8', delivered:'#3a4250', observed:'#7a2f5e', recommendation:'#6e2a8f', hypothesis:'#874600', expected:'#12151a', pending:'#555e6e' };
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const html = it => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:H;src:url(${font('hanken-grotesk-var.woff2')})}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#fff;font-family:H;color:#12151a;padding:64px 72px;display:flex;flex-direction:column;justify-content:space-between;border-top:14px solid #2b43b0}
.k{font-size:24px;font-weight:700;color:#555e6e;letter-spacing:.01em}
h1{font-family:H;font-weight:700;font-size:${it.title.length>110?50:it.title.length>80?58:66}px;line-height:1.06;letter-spacing:-.02em;max-width:1040px}
.f{display:flex;justify-content:space-between;align-items:center;font-size:24px}
.s{font-weight:700;color:${colors[it.status_type]||'#12151a'};border:3px solid currentColor;border-radius:999px;padding:8px 22px}
.n{font-weight:700}.n span{color:#555e6e;font-weight:500}
</style></head><body><p class="k">${esc(it.kicker)}</p><h1>${esc(it.title)}</h1>
<div class="f"><p class="n">Camila Colella <span>· UX Researcher</span></p>${it.status?`<p class="s">${esc(it.status)}</p>`:''}</div></body></html>`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  for (const it of items) {
    await p.setContent(html(it), { waitUntil: 'load' });
    await p.evaluate(() => document.fonts.ready);
    const out = path.join(root, 'assets/og', it.lang, it.ref + '.png');
    await p.screenshot({ path: out });
    execFileSync('convert', [out, '-resize', '800x420', '-quality', '82', out.replace('.png', '-thumb.webp')]);
  }
  await b.close();
  console.log('OK', items.length);
})();
