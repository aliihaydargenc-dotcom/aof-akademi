const assert = require('node:assert/strict');
const { chromium, devices } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const url = process.env.AOF_URL || 'http://127.0.0.1:3000';
(async () => {
 const browser = await chromium.launch(process.env.CHROMIUM_BIN ? {executablePath:process.env.CHROMIUM_BIN} : {});
 try {
  for (const width of [320,390,1440]) {
   const context = await browser.newContext(width < 500 ? {...devices['Pixel 7'],viewport:{width,height:850},reducedMotion:'reduce'} : {viewport:{width,height:900},reducedMotion:'reduce'});
   const page = await context.newPage();
   const errors = [];
   page.on('pageerror', error => errors.push(error.message));
   const study = async (course, mod) => {
    const data = await (await context.request.get(url+'/content/'+course)).json();
    const unit = data.units.find(u=>u.modules.some(m=>m.n===mod));
    const idx = unit.modules.slice(0,unit.modules.findIndex(m=>m.n===mod)).reduce((n,m)=>n+m.paras.length+1,0);
    await page.goto(url+'/?ders='+course+'&ekran=learn&unite='+unit.n+'&sayfa='+idx);
   };
   const fits = () => page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth);
   await study('python','3.1');
   const loop = page.getByRole('region',{name:'Python döngü yürütme simülatörü'});
   await loop.waitFor();
   assert.ok(await loop.locator('.sim-code-line code').evaluateAll(nodes=>{
    const letterX=(el,index)=>{const r=document.createRange();r.setStart(el.firstChild,index);r.setEnd(el.firstChild,index+1);return r.getBoundingClientRect().left;};
    return nodes[3].textContent.startsWith('    ') && letterX(nodes[3],4)>letterX(nodes[2],0)+8;
   }), 'Python body indentation must be visible');
   await loop.getByRole('slider').fill('6');
   await loop.getByText('Beklenen toplam: 21').waitFor();
   const next = loop.getByRole('button',{name:'Sonraki adım'});
   for(let i=0;i<50&&await next.isEnabled();i++)await next.click();
   await loop.getByText('21 / 21',{exact:true}).waitFor();
   await loop.getByRole('button',{name:'for + range'}).click();
   await loop.getByRole('heading',{name:/for Döngüsü/}).waitFor();
   assert.ok(await fits());
   if (width === 390) await loop.screenshot({path:'/tmp/aof-visual-loop-390.png'});
   await study('math','5.3');
   await page.getByRole('button',{name:/Tekil \(det/}).click();
   await page.getByText(/det\(A\) = 0 ise matris tekildir/).waitFor();
   assert.ok(await fits());
   await page.goto(url+'/?ders=python&ekran=analysis');
   await page.getByText('Yeterli veri yok',{exact:true}).waitFor();
   await page.goto(url+'/?ders=python&ekran=test&unite=1');
   await page.locator('.visual-helper-drawer > summary').click();
   await page.locator('.visual-helper-drawer .guide-visual-card').waitFor();
   await page.getByRole('group',{name:'Cevap seçenekleri'}).getByRole('button').first().click();
   await page.waitForFunction(()=>new Promise(resolve=>{
    const open=indexedDB.open('aof-akademi-progress');
    open.onsuccess=()=>{const db=open.result;const read=db.transaction('courses').objectStore('courses').get('python');read.onsuccess=()=>{resolve(!!read.result?.state?.events?.length);db.close();};};
   }));
   const hints=await page.evaluate(()=>new Promise(resolve=>{
    const open=indexedDB.open('aof-akademi-progress');
    open.onsuccess=()=>{const db=open.result;const read=db.transaction('courses').objectStore('courses').get('python');read.onsuccess=()=>{resolve(read.result.state.events[0].hints);db.close();};};
   }));
   assert.equal(hints,1,'visual help counts as an assisted attempt');
   assert.deepEqual(errors,[]);
   console.log(width+' px: Python loop trace, determinant mode, readiness, quiz helper attribution.');
   await context.close();
  }
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
