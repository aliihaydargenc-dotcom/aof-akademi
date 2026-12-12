const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const url = process.env.AOF_URL || 'http://127.0.0.1:3000';

(async () => {
  const proxy = process.env.AOF_BROWSER_PROXY;
  const browser = await chromium.launch({
    ...(process.env.CHROMIUM_BIN ? { executablePath: process.env.CHROMIUM_BIN } : {}),
    ...(proxy ? { proxy: { server: proxy, bypass: '127.0.0.1,localhost' } } : {}),
  });
  try {
    const context = await browser.newContext({ viewport: { width: 375, height: 812 }, hasTouch: true, serviceWorkers: 'block', ignoreHTTPSErrors: process.env.AOF_TEST_PROXY_CA === '1' });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => {
      if (m.type() === 'error') errors.push(m.text());
    });
    page.on('requestfailed', r => {
      if (!r.failure()?.errorText?.includes('ABORTED')) errors.push(r.url() + ': ' + r.failure()?.errorText);
    });
    try {
      const response = await page.goto(url + '/?ders=python&ekran=pylab');
      assert.equal(response.status(), 200);
      const csp = response.headers()['content-security-policy'];
      assert.match(csp, /frame-ancestors 'none'/);
      assert.match(csp, /'wasm-unsafe-eval'/);
      assert.doesNotMatch(csp, /'unsafe-eval'/);
      await page.getByRole('heading', { name: 'Canlı Python Çalışma Alanı' }).waitFor();
      await page.getByRole('button', { name: 'Çalıştır', exact: true }).click();
      await page.locator('pre').filter({ hasText: 'Vergili yüksek fiyatlar:' }).waitFor({ timeout: 50_000 });
      assert.match(await page.locator('pre').last().innerText(), /3630/);
      const sandbox = page.locator('iframe[title="İzole Python çalışma zamanı"]');
      assert.equal(await sandbox.getAttribute('sandbox'), 'allow-scripts');
      const frame = page.frames().find(f => f.url() === 'about:srcdoc');
      assert(frame);
      assert.equal(await frame.evaluate(() => self.origin), 'null');
      assert.equal(await frame.evaluate(() => {
        try { return !!parent.document; } catch { return false; }
      }), false);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 375);

      await page.goto(url + '/?ders=math&ekran=mathlab');
      await page.locator('.katex .katex-html').waitFor();
      await page.getByLabel('LaTeX formül girişi').fill('a^2 + b^2 = c^2');
      await page.locator('.katex-mathml annotation').filter({ hasText: 'a^2 + b^2 = c^2' }).waitFor({ state: 'attached' });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 375);
      assert.deepEqual(errors, []);
      console.log('375 px: Python çıktısı, kapalı iframe kökeni ve KaTeX düzenleme; CSP veya sayfa hatası yok.');
    } catch (error) {
      console.error('Page diagnostics:', errors, (await page.locator('body').innerText()).slice(-1300));
      throw error;
    }
    await context.close();
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
