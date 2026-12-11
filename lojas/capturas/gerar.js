// Gera as capturas das lojas a partir do PWA, com os dados de exemplo do próprio app.
// Uso (na raiz do repositório, com Google Chrome instalado):
//   npm i --no-save playwright-core
//   python3 -m http.server 8765 &
//   node lojas/capturas/gerar.js http://localhost:8765/ saida 440 956 3 iphone-6.9   # 1320x2868 (App Store)
//   node lojas/capturas/gerar.js http://localhost:8765/ saida 360 640 3 android      # 1080x1920 (Play)
// CHROME=/caminho/do/chrome se não for /usr/bin/google-chrome.
const { chromium } = require('playwright-core');
const [,, base, out, W, H, DPR, prefix] = process.argv;
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox','--lang=pt-BR'] });
  const ctx = await b.newContext({ viewport: { width: +W, height: +H }, deviceScaleFactor: +DPR, isMobile: true, hasTouch: true, locale: 'pt-BR' });
  const p = await ctx.newPage();
  p.on('pageerror', (e) => console.log('ERR', e.message));
  await p.goto(base + '#/boas-vindas'); await p.waitForTimeout(800);
  const shot = async (name) => { await p.waitForTimeout(700); await p.evaluate(() => window.scrollTo(0, 0)); await p.screenshot({ path: `${out}/${prefix}-${name}.png` }); console.log('ok', name); };
  await shot('01-boas-vindas');
  for (const n of ['age', 'limits', 'terms']) await p.check(`#f-welcome input[name=${n}]`);
  await p.click('#wl-go'); await p.waitForTimeout(500);
  await p.fill('#su-name', 'Ana');
  await p.fill('#su-email', 'ana@teste.local');
  const pw = p.locator('#f-signup input[type=password]');
  for (let i = 0; i < await pw.count(); i++) await pw.nth(i).fill('SenhaDeTeste#2026');
  const cb = p.locator('#f-signup input[type=checkbox]');
  for (let i = 0; i < await cb.count(); i++) await cb.nth(i).check();
  await p.locator('#f-signup button[type=submit]').click(); await p.waitForTimeout(4000);
  console.log('url', p.url());
  if (await p.locator('#demo-load').count()) { await p.click('#demo-load'); await p.waitForTimeout(1500); }
  await p.evaluate(() => { const t = document.getElementById('toast'); if (t) t.style.display = 'none'; });
  const go = async (h, name) => { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(900); await p.evaluate(() => { document.querySelectorAll('.card.warn').forEach((e) => { if (/exemplo/i.test(e.textContent)) e.remove(); }); document.querySelectorAll('.badge').forEach((e) => { if (e.textContent.trim()==='Exemplo') e.remove(); }); document.querySelectorAll('label').forEach((l) => { if (/dados de exemplo/i.test(l.textContent)) l.remove(); }); }); await shot(name); };
  await go('#/', '02-inicio');
  await go('#/registro/novo/1', '03-registro');
  await go('#/pensamentos', '04-pensamentos');
  await go('#/jornada', '05-jornada');
  await go('#/terapeuta', '06-terapeuta');
  await go('#/aprender', '07-aprender');
  await go('#/ajuda', '08-apoio-crise');
  await b.close();
})();
