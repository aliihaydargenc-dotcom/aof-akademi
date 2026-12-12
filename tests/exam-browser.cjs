const assert = require('node:assert/strict');
const playwright = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const engine = process.env.AOF_BROWSER || 'chromium';
const browserType = playwright[engine];
const url = process.env.AOF_URL || 'http://127.0.0.1:3000';

(async () => {
  const browser = await browserType.launch(engine === 'chromium' && process.env.CHROMIUM_BIN ? { executablePath: process.env.CHROMIUM_BIN } : {});
  try {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block' });
    const page = await context.newPage();
    await page.clock.install();
    await page.goto(url + '/?ders=python&ekran=examIntro');
    await page.getByLabel('Soru sayısı', { exact: true }).fill('1');
    await page.getByLabel('Süre (dk, 0 = süresiz)', { exact: true }).fill('1');
    await page.getByText('İleri deneme ayarları', { exact: true }).click();
    await page.getByRole('combobox', { name: /Soru dağılımı/ }).selectOption('choice');
    await page.getByRole('button', { name: /^Yeni deneme başlat/ }).click();
    await page.locator('.question-title').waitFor();
    const options = page.getByRole('group', { name: 'Cevap seçenekleri' }).getByRole('button');
    await options.first().click();
    await page.waitForFunction(() => new Promise(resolve => {
      const open = indexedDB.open('aof-akademi-progress');
      open.onsuccess = () => {
        const db = open.result;
        const read = db.transaction('courses').objectStore('courses').get('python');
        read.onsuccess = () => { resolve(Object.keys(read.result?.state?.exam?.answers ?? {}).length === 1); db.close(); };
      };
    }));
    assert.equal(await page.locator('summary').filter({ hasText: 'Çözümü göster' }).count(), 0);
    await page.clock.fastForward(30_000);
    await page.reload();
    await page.locator('.question-title').waitFor();
    assert.equal(await options.first().getAttribute('aria-pressed'), 'true');
    await page.clock.fastForward(31_000);
    await page.getByText('Bilgi Eksiği (Boş): 0', { exact: true }).waitFor();
    await page.getByRole('button', { name: 'Çözümleri incele', exact: true }).click();
    await page.getByText('Çözümü göster', { exact: false }).waitFor();
    await page.getByRole('button', { name: 'Ana sayfaya dön', exact: true }).click();
    await page.locator('.tool-card').filter({ has: page.getByText('Çalışma Analizi', { exact: true }) }).click();
    assert.equal(await page.locator('.metrics div').filter({ hasText: 'Toplam yanıt' }).locator('dd').textContent(), '1');
    console.log('Zamanlı deneme yenilemeden sonra bitirildi ve bir kez puanlandı.');
    await context.close();
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
