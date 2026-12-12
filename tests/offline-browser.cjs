const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const playwright = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const engine = process.env.AOF_BROWSER || 'chromium';
const browserType = playwright[engine];

const url = process.env.AOF_URL || 'http://127.0.0.1:3000';
const head = (page, name) => page.getByRole('heading', { level: 1, name });
const tool = (page, name) => page.locator('.tool-card').filter({ has: page.getByText(name, { exact: true }) });
const button = (page, name) => page.getByRole('button', { name, exact: true });
const waitMessage = (page, text) => page.getByRole('status').filter({ hasText: text }).waitFor();

(async () => {
  const browser = await browserType.launch(engine === 'chromium' && process.env.CHROMIUM_BIN ? { executablePath: process.env.CHROMIUM_BIN } : {});
  try {
    const source = await browser.newContext({ acceptDownloads: true, viewport: { width: 390, height: 844 } });
    let page = await source.newPage();
    await page.goto(url);
    await page.locator('.chapter-row').first().waitFor();
    await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
    await tool(page, 'Ayarlar & Yedek').click();
    await head(page, 'Ayarlar ve yedekleme').waitFor();
    await button(page, 'İndir: Python ile Programlama').click();
    await waitMessage(page, 'Ders çevrimdışı kullanıma hazır.');
    await button(page, 'Laboratuvar paketini indir').click();
    await waitMessage(page, 'Laboratuvar paketi hazır.');
    await source.setOffline(true);
    await page.close();
    page = await source.newPage();
    await page.goto(url);
    await page.locator('.chapter-row').first().waitFor();
    await tool(page, 'Etkileşimli Laboratuvarlar').click();
    await head(page, 'Laboratuvarlar').waitFor();
    await page.getByRole('tab', { name: 'Adım Adım Deneyler' }).click();
        await page.getByLabel('Son sayı', { exact: true }).fill('3');
    await button(page, 'Hesapla').click();
    await page.getByText('Toplam: 6', { exact: true }).waitFor();
    await button(page, 'Ana sayfaya dön').click();
    await page.locator('.chapter-row').first().click();
    await button(page, 'Soru bankası').click();
    await page.locator('.visual-helper-drawer > summary').click();
    await page.locator('.visual-helper-drawer .guide-visual-card').waitFor();
    await page.getByRole('group', { name: 'Cevap seçenekleri' }).getByRole('button').first().click();
    await page.locator('.feedback[role=status]').waitFor();
    await button(page, 'Ana sayfaya dön').click();
    await tool(page, 'Final & Karma Denemeler').click();
    await page.getByRole('button', { name: /^Yeni deneme başlat/ }).click();
    await page.locator('.question-title').waitFor();
    await page.waitForFunction(() => new Promise(resolve => {
      const open = indexedDB.open('aof-akademi-progress');
      open.onsuccess = () => {
        const db = open.result;
        const request = db.transaction('courses').objectStore('courses').get('python');
        request.onsuccess = () => {
          resolve(request.result?.state?.exam?.ids?.length === 20);
          db.close();
        };
      };
    }));
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('.question-title').waitFor();
    await button(page, 'Ana sayfaya dön').click();
    await tool(page, 'Ayarlar & Yedek').click();
    const downloading = page.waitForEvent('download');
    await button(page, 'Yedeği indir').click();
    const download = await downloading;
    const content = await fs.readFile(await download.path());

    const target = await browser.newContext();
    const other = await target.newPage();
    await other.goto(url);
    await page.getByText('Çevrimdışısın.', { exact: false }).waitFor();
    await other.locator('.chapter-row').first().waitFor();
    await tool(other, 'Ayarlar & Yedek').click();
    const archive = { name: 'study.json', mimeType: 'application/json', buffer: content };
    for (let i = 0; i < 2; i++) {
      await other.getByLabel('Yedek dosyası seç').setInputFiles(archive);
      await waitMessage(other, 'Yedek önizlemeye hazır.');
      if (i) await other.getByText(/Yinelenen olay: 1/).waitFor();
      await button(other, 'Aktarımı uygula').click();
      await waitMessage(other, 'Aktarım tamamlandı.');
    }
    await other.getByLabel('Yedek dosyası seç').setInputFiles({ ...archive, buffer: Buffer.from('broken JSON') });
    await other.getByRole('status').filter({ hasText: /Unexpected|JSON/ }).waitFor();
    await button(other, 'Ana sayfaya dön').click();
    await tool(other, 'Çalışma Analizi').click();
    assert.equal(await other.locator('.metrics div').filter({ hasText: 'Toplam yanıt' }).locator('dd').textContent(), '1');
    await source.setOffline(false);
    console.log('Çevrimdışı yeniden açma, laboratuvar, soru, deneme, iki tarayıcı bağlamında yedek ve tekrarlı içe aktarma geçti.');
    await target.close(); await source.close();
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
