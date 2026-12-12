const assert = require('node:assert/strict');
const {chromium, devices} = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const url = process.env.AOF_URL || 'http://127.0.0.1:3000';
(async () => {
 const browser = await chromium.launch(process.env.CHROMIUM_BIN ? {executablePath: process.env.CHROMIUM_BIN} : {});
 try {
  const context = await browser.newContext({...devices['Pixel 7'], viewport:{width:320,height:780}, reducedMotion:'reduce', serviceWorkers:'block'});
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const exam = () => page.evaluate(() => new Promise((resolve,reject) => {
   const open = indexedDB.open('aof-akademi-progress');
   open.onerror = () => reject(open.error);
   open.onsuccess = () => {
    const db = open.result;
    const read = db.transaction('courses').objectStore('courses').get('python');
    read.onsuccess = () => {resolve(read.result?.state?.exam); db.close();};
    read.onerror = () => reject(read.error);
   };
  }));
  await page.goto(url + '/?ders=python&ekran=examIntro');
  const cards = page.locator('.final-preset-card');
  await cards.first().waitFor();
  assert.equal(await cards.count(), 5);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  await cards.first().getByRole('button').click();
  const options = page.getByRole('group', {name:'Cevap seçenekleri'}).getByRole('button');
  await options.first().waitFor();
  let draft;
  for(let i=0;i<30&&!draft;i++){draft=await exam();if(!draft)await new Promise(r=>setTimeout(r,80));}
  assert.ok(draft);
  assert.equal(draft.questions.length,20);
  assert.equal(draft.deadline-draft.startedAt,30*60_000);
  assert.equal(draft.config.penalty,0.25);
  assert.equal(await page.locator('summary').filter({hasText:'Çözümü göster'}).count(),0);
  await options.nth(draft.questions[0].correct).click();
  await page.waitForFunction(id => new Promise(resolve => {
   const req=indexedDB.open('aof-akademi-progress');
   req.onsuccess=()=>{const db=req.result;const read=db.transaction('courses').objectStore('courses').get('python');
    read.onsuccess=()=>{resolve(typeof read.result?.state?.exam?.answers?.[id]==='number');db.close();};};
  }),draft.questions[0].id);
  const labels=await options.allTextContents();
  await page.reload();
  await options.first().waitFor();
  assert.deepEqual(await options.allTextContents(),labels);
  assert.equal(await options.nth(draft.questions[0].correct).getAttribute('aria-pressed'),'true');
  page.on('dialog',d=>d.accept());
  await page.getByRole('button',{name:'Denemeyi sonlandır',exact:true}).click();
  await page.getByText('1 doğru · 0 yanlış · 19 boş',{exact:true}).waitFor();
  await page.getByRole('button',{name:'Çözümleri incele',exact:true}).click();
  assert.equal(await page.locator('.option.correct > span:nth-child(2)').textContent(),draft.questions[0].opts[draft.questions[0].correct]);
  assert.deepEqual(errors,[]);
  console.log('320 px: 5 final presets, locked options, 20 questions, 30 minutes, refresh and correct score.');
 } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
