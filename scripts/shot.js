// Uso: node scripts/shot.js <ruta> <ancho> <salida.png> [fullPage=1] [scale=1]
const { chromium } = require('playwright');
(async () => {
  const [path, w, out, full = '1', scale = '1'] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: +w, height: 900 }, deviceScaleFactor: +scale });
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:4000' + path, { waitUntil: 'networkidle' });
  await p.screenshot({ path: out, fullPage: full === '1' });
  if (errs.length) console.log('ERRORS', errs);
  await b.close();
})();
