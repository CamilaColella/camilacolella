// Genera los CV en PDF desde la página de trayectoria (hoja de estilos de impresión).
// Requiere el sitio servido en http://localhost:4000. Uso: node scripts/cv.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  for (const [lang, url] of [['es', '/trayectoria/'], ['en', '/en/experience/']]) {
    await p.goto('http://localhost:4000' + url, { waitUntil: 'networkidle' });
    await p.emulateMedia({ media: 'print' });
    await p.pdf({ path: `assets/cv/camila-colella-cv-${lang}.pdf`, format: 'A4', printBackground: true,
      margin: { top: '14mm', bottom: '16mm', left: '14mm', right: '14mm' } });
  }
  await b.close();
})();
