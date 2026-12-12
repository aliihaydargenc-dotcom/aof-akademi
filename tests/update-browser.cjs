const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const url = process.env.AOF_URL || 'http://127.0.0.1:3000';
const versionFile = 'public/aof-build-version.js';

(async () => {
  const origin = new URL(url);
  if (!['localhost', '127.0.0.1', '[::1]'].includes(origin.hostname)) throw new Error('Bu test yerel üretim sunucusu gerektirir.');
  const previous = await fs.readFile(versionFile, 'utf8');
  const browser = await chromium.launch(process.env.CHROMIUM_BIN ? { executablePath: process.env.CHROMIUM_BIN } : {});
  try {
    const page = await browser.newPage();
    const button = name => page.getByRole('button', { name, exact: true });
    const tool = name => page.locator('.tool-card').filter({has:page.getByText(name,{exact:true})});
    await page.goto(url + '/?ders=python&ekran=examIntro');
    await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
    await page.getByLabel('Soru sayısı', { exact: true }).fill('1');
    await button('Yeni deneme').click();
    await page.locator('.question-title').waitFor();
    await button('Ana sayfaya dön').click();
    await tool('Ayarlar & Yedek').click();
    await button('Güncellemeyi kontrol et').click({timeout:5000});
    await page.getByRole('status').filter({hasText:'Yeni sürüm bulunamadı'}).waitFor();
    await fs.writeFile(versionFile, 'self.AOF_BUILD = "e2e-' + Date.now() + '";\n');
    await button('Güncellemeyi kontrol et').click();
    await page.getByText(/Açık deneme bittikten sonra/).waitFor();
    assert.equal(await button('Yeni sürümü yükle').count(), 0);
    await button('Ana sayfaya dön').click();
    await tool('Final & Karma Denemeler').click();
    await button('Denemeye devam et').click();
    page.once('dialog', dialog => dialog.accept());
    await button('Denemeyi bitir').click();
    await page.getByText(/1 boş/).waitFor();
    await button('Ana sayfaya dön').click();
    await tool('Ayarlar & Yedek').click();
    await Promise.all([page.waitForEvent('framenavigated'), button('Yeni sürümü yükle').click()]);
    await page.getByRole('heading', { name: 'Ayarlar ve yedekleme' }).waitFor();
    await button('Ana sayfaya dön').click();
    await tool('Final & Karma Denemeler').click();
    await page.getByRole('heading', { name: 'Deneme geçmişi' }).waitFor();
    console.log('Yeni servis çalışanı açık denemede bekledi ve etkinleştirme sonrasında geçmiş korundu.');
  } finally {
    await fs.writeFile(versionFile, previous);
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
