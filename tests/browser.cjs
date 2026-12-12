const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const playwright = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const engine = process.env.AOF_BROWSER || 'chromium';
const browserType = playwright[engine];
const url = process.env.AOF_URL || 'http://127.0.0.1:3000';
const shots = process.env.AOF_SCREENSHOTS;
const phase = Number(process.env.AOF_PHASE || 6);

(async () => {
  const browser = await browserType.launch(engine === 'chromium' && process.env.CHROMIUM_BIN ? { executablePath: process.env.CHROMIUM_BIN } : {});
  try {
    for (const [width, height] of [[320,760],[360,800],[375,812],[390,844],[768,1024],[1024,768],[1440,900]]) {
      const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce', hasTouch: width < 900, serviceWorkers: 'block' });
      await context.addInitScript(() => {
        // Observe the actual local PDF blob without fetching it through the site's CSP.
        const createObjectURL = URL.createObjectURL.bind(URL);
        URL.createObjectURL = blob => {
          const url = createObjectURL(blob);
          if (blob.type === 'application/pdf') window.testBooklet = { url, text: blob.text() };
          return url;
        };
        if (localStorage.getItem('test-fixture-loaded')) return;
        localStorage.setItem('test-fixture-loaded', '1');
        localStorage.setItem('aof-akademi-v1', JSON.stringify({
          answers: { '1-2': 2 }, wrong: { '1-2': true }, flags: { '1-1': true }, read: { '1.1': true },
          resume: { 2: 2 }, exam: { ids: ['1-2'], answers: { '1-2': 2 }, index: 0, finished: true },
        }));
        localStorage.setItem('aof-akademi-v1:math', JSON.stringify({ answers: { '1-1': 3 }, flags: { '1-1': true } }));
      });
      const page = await context.newPage();
      const failures = [];
      page.on('pageerror', error => failures.push(error.message));
      const heading = name => page.getByRole('heading', { name, level: 1 });
      const button = name => page.getByRole('button', { name, exact: true });
      const tool = name => page.locator('.tool-card').filter({ has: page.getByText(name, { exact: true }) });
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
      await page.locator('summary').filter({ hasText: 'Çözümü göster' }).click();
      await page.getByText('Doğru yanıt:', { exact: false }).waitFor();
      await options.first().click();
      await page.locator('.feedback[role=status]').waitFor();
      await take('soru');
      await page.waitForFunction(() => new Promise(resolve => {
        const open = indexedDB.open('aof-akademi-progress');
        open.onsuccess = () => {
          const db = open.result;
          const request = db.transaction('courses').objectStore('courses').get('python');
          request.onsuccess = () => { resolve(request.result?.state?.events?.length === 1); db.close(); };
        };
      }));
      await page.reload({ waitUntil: 'domcontentloaded' });
      await page.getByRole('group', { name: 'Cevap seçenekleri' }).getByRole('button', { pressed: true }).waitFor();
      assert.equal(await options.first().getAttribute('aria-pressed'), 'true');
      await button('Ana sayfaya dön').click();
      await tool('Çalışma Analizi').click();
      await heading('Çalışma analizi').waitFor();
      await page.getByRole('heading', { name: 'Soru türüne göre hâkimiyet', level: 2 }).waitFor();
      assert.match(await page.locator('dl').filter({ hasText: 'Çoktan seçmeli' }).innerText(), /[01]\/1/);
      const migrated = await page.evaluate(async () => {
        const db = await new Promise(resolve => {
          const open = indexedDB.open('aof-akademi-progress');
          open.onsuccess = () => resolve(open.result);
        });
        const store = db.transaction('courses').objectStore('courses');
        const read = id => new Promise(resolve => {
          const request = store.get(id);
          request.onsuccess = () => resolve(request.result.state);
        });
        const [python, math] = await Promise.all([read('python'), read('math')]);
        db.close();
        return { python, math };
      });
      assert.equal(migrated.python.answers['1-2'], 2);
      assert.equal(migrated.python.wrong['1-2'], true);
      assert.equal(migrated.python.read['1.1'], true);
      assert.equal(migrated.python.resume['2'], 2);
      assert.equal(migrated.python.exam.answers['1-2'], 2);
      assert.equal(migrated.python.examHistory[0].answers['1-2'], 2);
      assert.equal(migrated.python.events.length, 1);
      assert.equal(migrated.python.events[0].hints, 1);
      assert.equal(migrated.math.answers['1-1'], 3);
      assert.equal(migrated.math.flags['1-1'], true);
      await take('analiz');
      assert.equal(await page.locator('.metrics div').filter({ hasText: 'Toplam yanıt' }).locator('dd').innerText(), '1');
      assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('aof-akademi-v1')).flags['1-1']), true);
      if (phase >= 2) {
        await button('Ana sayfaya dön').click();
        await tool('Etkileşimli Laboratuvarlar').click();
        await heading('Laboratuvarlar').waitFor();
        await page.getByRole('tab', { name: 'Adım Adım Deneyler' }).click();
        await page.getByLabel('Son sayı', { exact: true }).fill('3');
        await button('Hesapla').click();
        await page.getByText('Toplam: 6', { exact: true }).waitFor();
        await take('laboratuvar');
      }
      if (phase >= 3) {
        await button('Ana sayfaya dön').click();
        await tool('Kişisel Çalışma (FSRS)').click();
        await heading(/Kişisel çalışma.*FSRS/).waitFor();
        await take('tekrar');
        await button('Oturumu başlat').click();
        await options.first().waitFor();
      }
      if (phase >= 4) {
        await button('Ana sayfaya dön').click();
        await tool('Final & Karma Denemeler').click();
        await page.getByRole('button', { name: /^Yeni deneme başlat/ }).click();
        await page.locator(".question-title").waitFor();
        await take('deneme');
        assert.equal(await page.locator('summary').filter({ hasText: 'Çözümü göster' }).count(), 0);
        for (let i = 0; i < 19; i++) await button('Sonraki sayfa').click();
        page.once('dialog', dialog => dialog.accept());
        await button('Denemeyi bitir').click();
        await page.getByText('Bilgi Eksiği (Boş): 20', { exact: true }).waitFor();
        await take('sonuc');
        await button('Yeni deneme').click();
        const legacy = page.getByRole('button', { name: /Önceki deneme/ });
        await legacy.click();
        await page.getByText('Bilgi Eksiği (Boş): 0', { exact: true }).waitFor();
        await button('Çözümleri incele').click();
        await page.locator('.question-title').waitFor();
        await page.locator('header .back-link').click();
        await page.getByText('Bilgi Eksiği (Boş): 0', { exact: true }).waitFor();
      }
      if (phase >= 5) {
        await button('Ana sayfaya dön').click();
        await tool('Kavram Haritası').click();
        await heading('Kavram haritası').waitFor();
        await take('harita');
      }
      if (phase >= 6) {
        await button('Ana sayfaya dön').click();
        await tool('Ayarlar & Yedek').click();
        await heading('Ayarlar ve yedekleme').waitFor();
        await take('ayarlar');
      }
      if (width === 390) {
        await page.goto(url + '/?ders=math');
        await heading('Yapay Zekâ için Matematik.').waitFor();
        await tool('Sınav Benzeri Sorular').click();
        await heading('Sınav benzeri sorular').waitFor();
        assert.equal(await page.locator('main .chapter-row').count(), 8);
        await page.getByText(/Resmî vize kapsamı: 1–4. üniteler/).waitFor();
        await page.getByText(/1–8. üniteleri kapsar/).waitFor();
        await take('sinav-benzeri');
        await page.getByRole('button', { name: /8 İntegral/ }).click();
        await page.getByText('Sınav benzeri · Ünite 8', { exact: true }).waitFor();
        const choices = page.getByRole('group', { name: 'Cevap seçenekleri' }).getByRole('button');
        assert.equal(await choices.count(), 5);
        const correctIntegralChoice = choices.filter({has: page.getByText('10', {exact: true})});
        await correctIntegralChoice.click();
        await page.locator('.feedback.good[role=status]').waitFor();
        await button('Sonraki sayfa').click();
        await page.reload({ waitUntil: 'domcontentloaded' });
        await heading(/geometrik alan/).waitFor();
        await button('Önceki sayfa').click();
        assert.equal(await correctIntegralChoice.getAttribute('aria-pressed'), 'true');
        await button('Sonraki sayfa').click();
        await button('Sonraki sayfa').click();
        await heading(/sağlayan f/).waitFor();
        await button('Sonraki sayfa').click();
        await heading(/yer değiştirme/).waitFor();
        await button('Tamam').click();
        await heading('Sınav benzeri sorular').waitFor();
        assert.equal(await page.getByRole('link', { name: 'Anadolu Üniversitesi eKampüs' }).getAttribute('href'), 'https://ekampus.anadolu.edu.tr/');
        await page.getByLabel('Cihazındaki sınav PDF’sini seç').setInputFiles({
          name: 'kitapcik.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4\n%%EOF'),
        });
        const pdf = page.getByRole('link', { name: /Seçilen kitapçığı aç/ });
        await pdf.waitFor();
        const blobUrl = await pdf.getAttribute('href');
        assert.match(blobUrl, /^blob:/);
        const localBooklet = await page.evaluate(async () => ({
          url: window.testBooklet?.url, text: await window.testBooklet?.text,
        }));
        assert.deepEqual(localBooklet, { url: blobUrl, text: '%PDF-1.4\n%%EOF' });
      }
      assert.deepEqual(failures, []);
      console.log(width + ' px: faz ' + phase + ' akışı geçti');
      await context.close();
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
