const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const url = process.env.AOF_URL || 'http://127.0.0.1:3000';
const shots = process.env.AOF_SCREENSHOTS;
const phase = Number(process.env.AOF_PHASE || 6);

(async () => {
  const browser = await chromium.launch(process.env.CHROMIUM_BIN ? { executablePath: process.env.CHROMIUM_BIN } : {});
  try {
    for (const [width, height] of [[320,760],[360,800],[390,844],[768,1024],[1024,768],[1440,900]]) {
      const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce', hasTouch: width < 900 });
      await context.addInitScript(() => {
        if (localStorage.getItem('test-fixture-loaded')) return;
        localStorage.setItem('test-fixture-loaded', '1');
        localStorage.setItem('aof-akademi-v1', JSON.stringify({ flags: { '1-1': true }, read: { '1.1': true } }));
      });
      const page = await context.newPage();
      const failures = [];
      page.on('pageerror', error => failures.push(error.message));
      const heading = name => page.getByRole('heading', { name, level: 1 });
      const button = name => page.getByRole('button', { name, exact: true });
      const take = async name => {
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, name);
        if (shots && [390, 768, 1440].includes(width)) {
          fs.mkdirSync(shots, { recursive: true });
          await page.screenshot({ path: path.join(shots, width + '-' + name + '.png'), animations: 'disabled' });
        }
      };
      await page.goto(url);
      await heading(/Python ile Programlama/).waitFor();
      await page.locator('.chapter-row').first().waitFor();
      await take('dersler');
      await page.keyboard.press('Tab');
      assert.equal(await page.locator(':focus').textContent(), 'İçeriğe geç');
      await page.locator('.chapter-row').first().click();
      await button('Konu anlatımı').click();
      await heading(/Programlama ve Python/).waitFor();
      await take('okuyucu');
      await page.keyboard.press('ArrowRight');
      await button('Sonraki sayfa').click();
      await button('Sonraki sayfa').click();
      await page.getByText(/Çözümlü örnek/).waitFor();
      await page.locator('details summary').first().click();
      await take('ornek');
      await page.goBack();
      assert.equal(await page.getByText(/Çözümlü örnek/).count(), 0);
      await page.goForward();
      await page.getByText(/Çözümlü örnek/).waitFor();
      await page.locator('header .back-link').click();
      await button('Soru bankası').click();
      const options = page.getByRole('group', { name: 'Cevap seçenekleri' }).getByRole('button');
      await button('İşareti kaldır').waitFor();
      await options.first().click();
      await page.getByRole('status').filter({ hasText: /cevap/ }).waitFor();
      await take('soru');
      await page.waitForFunction(() => new Promise(resolve => {
        const open = indexedDB.open('aof-akademi-progress');
        open.onsuccess = () => {
          const db = open.result;
          const request = db.transaction('courses').objectStore('courses').get('python');
          request.onsuccess = () => { resolve(request.result?.state?.events?.length === 1); db.close(); };
        };
      }));
      await page.reload();
      await options.first().waitFor();
      assert.equal(await options.first().getAttribute('aria-pressed'), 'true');
      await button('Ana sayfaya dön').click();
      await button('Çalışma analizi').click();
      await heading('Çalışma analizi').waitFor();
      await take('analiz');
      assert.equal(await page.locator('.metrics div').filter({ hasText: 'Toplam yanıt' }).locator('dd').innerText(), '1');
      assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('aof-akademi-v1')).flags['1-1']), true);
      if (phase >= 2) {
        await button('Ana sayfaya dön').click();
        await button('Laboratuvarlar').click();
        await heading('Laboratuvarlar').waitFor();
        await page.getByLabel('Son sayı', { exact: true }).fill('3');
        await button('Hesapla').click();
        await page.getByText('Toplam: 6', { exact: true }).waitFor();
        await take('laboratuvar');
      }
      if (phase >= 3) {
        await button('Ana sayfaya dön').click();
        await button('Kişisel çalışma').click();
        await heading('Kişisel çalışma').waitFor();
        await take('tekrar');
        await button('Oturumu başlat').click();
        await options.first().waitFor();
      }
      if (phase >= 4) {
        await button('Ana sayfaya dön').click();
        await button('Karma deneme').click();
        await button('Yeni deneme').click();
        await page.locator(".question-title").waitFor();
        await take('deneme');
        assert.equal(await page.locator('summary').filter({ hasText: 'Çözümü göster' }).count(), 0);
        for (let i = 0; i < 19; i++) await button('Sonraki sayfa').click();
        page.once('dialog', dialog => dialog.accept());
        await button('Denemeyi bitir').click();
        await page.getByText(/20 boş/).waitFor();
        await take('sonuc');
      }
      if (phase >= 5) {
        await button('Ana sayfaya dön').click();
        await button('Kavram haritası').click();
        await heading('Kavram haritası').waitFor();
        await take('harita');
      }
      if (phase >= 6) {
        await button('Ana sayfaya dön').click();
        await button('Ayarlar ve yedekleme').click();
        await heading('Ayarlar ve yedekleme').waitFor();
        await take('ayarlar');
      }
      assert.deepEqual(failures, []);
      console.log(width + ' px: faz ' + phase + ' akışı geçti');
      await context.close();
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
