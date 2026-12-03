// QA del sitio: axe-core (WCAG 2.2 A/AA), desborde horizontal, errores de consola,
// teclado del reproductor, filtros y movimiento reducido.
// Requiere el sitio servido en http://localhost:4000 (npm run serve). Uso: npm run qa
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const axeSrc = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const BASE = 'http://localhost:4000';
const site = path.join(__dirname, '..', '_site');
const pages = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f);
  if (fs.statSync(p).isDirectory()) { if (!/assets|node_modules/.test(f)) walk(p); }
  else if (f === 'index.html' || f === '404.html') pages.push('/' + path.relative(site, p).replace(/index\.html$/, '')); } })(site);
const widths = [320, 375, 390, 768, 1024, 1280, 1440, 1920];
const report = { axe: [], overflow: [], console: [], checks: [] };
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext();
  const p = await ctx.newPage();
  let errs = []; p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); }); p.on('pageerror', e => errs.push(e.message));
  for (const url of pages) {
    errs = [];
    await p.setViewportSize({ width: 1280, height: 900 });
    await p.goto(BASE + url, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.querySelectorAll('.seq__toggle').forEach(b => b.click())); // auditar todos los pasos
    await p.addScriptTag({ content: axeSrc });
    const r = await p.evaluate(async () => (await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice'] } })).violations.map(v => ({ id: v.id, impact: v.impact, n: v.nodes.length, target: v.nodes.slice(0,3).map(n => n.target.join(' ')) })));
    if (r.length) report.axe.push({ url, r });
    for (const w of widths) {
      await p.setViewportSize({ width: w, height: 900 });
      const o = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (o > 0) report.overflow.push({ url, w, o });
    }
    if (errs.length) report.console.push({ url, errs });
  }
  // Reproductor: teclado y controles
  await p.setViewportSize({ width: 1280, height: 900 });
  await p.goto(BASE + '/casos/sistema-escucha-b2b/', { waitUntil: 'networkidle' });
  const seq = await p.evaluate(() => { const s = document.querySelector('[data-seq]'); const vis = () => [...s.querySelectorAll('.seq__step')].filter(e => !e.hidden && getComputedStyle(e).display !== 'none').length; return { enhanced: s.classList.contains('is-enhanced'), visible: vis() }; });
  report.checks.push({ name: 'seq muestra un paso por vez', ok: seq.enhanced && seq.visible === 1, seq });
  const next = p.locator('[data-seq] .seq__bar .seq__btn').nth(3);
  await next.focus(); await p.keyboard.press('Enter');
  const step = await p.evaluate(() => document.querySelector('[data-seq] .seq__count')?.textContent);
  report.checks.push({ name: 'Siguiente con teclado avanza', ok: /2/.test(step || ''), step });
  // Filtros
  await p.goto(BASE + '/casos/?cap=research-ops', { waitUntil: 'networkidle' });
  const vis = await p.evaluate(() => [...document.querySelectorAll('.case-list > li')].filter(li => !li.hidden).length);
  report.checks.push({ name: 'filtro por URL reduce la lista', ok: vis > 0 && vis < 12, vis });
  // Sin JS: contenido completo
  const nojs = await b.newContext({ javaScriptEnabled: false }); const q = await nojs.newPage();
  await q.goto(BASE + '/casos/sistema-escucha-b2b/'); const allSteps = await q.evaluate(() => [...document.querySelectorAll('.seq__step')].every(e => getComputedStyle(e).display !== 'none'));
  report.checks.push({ name: 'sin JS todos los pasos visibles', ok: allSteps });
  // Movimiento reducido: no hay autoplay ni transiciones
  const rm = await b.newContext({ reducedMotion: 'reduce' }); const r2 = await rm.newPage();
  await r2.goto(BASE + '/casos/sistema-escucha-b2b/', { waitUntil: 'networkidle' }); await r2.waitForTimeout(3000);
  const st = await r2.evaluate(() => document.querySelector('[data-seq] .seq__count')?.textContent);
  report.checks.push({ name: 'reduced motion: sin avance automático', ok: /^1\b|1 /.test(st || ''), st });
  await b.close();
  fs.mkdirSync(path.join(__dirname, 'output'), { recursive: true });
  fs.writeFileSync(path.join(__dirname, 'output', 'qa.json'), JSON.stringify(report, null, 2));
  console.log(`Páginas: ${pages.length} · axe: ${report.axe.length} con violaciones · overflow: ${report.overflow.length} · consola: ${report.console.length}`);
  for (const c of report.checks) console.log((c.ok ? 'OK  ' : 'FAIL') + ' ' + c.name, c.ok ? '' : JSON.stringify(c));
})();
