
const assert=require('node:assert/strict');
const {chromium,devices}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const url=process.env.AOF_URL||'http://127.0.0.1:3000';
const storage='aof-duo-stats-v1';
(async()=>{
 const browser=await chromium.launch(process.env.CHROMIUM_BIN?{executablePath:process.env.CHROMIUM_BIN}:{});
 try{
 for(const width of [320,360,430,1366]){
  const context=await browser.newContext(width<500?{...devices['Pixel 7'],viewport:{width,height:850},reducedMotion:'reduce'}:{viewport:{width,height:900},reducedMotion:'reduce'});
  await context.addInitScript(key=>{if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify({xp:37,streak:2,lastDay:new Date().toISOString().slice(0,10)}));},storage);
  const page=await context.newPage(); const errors=[];page.on('pageerror',e=>errors.push(e.message));
  const python=await (await context.request.get(url+'/content/python')).json();
  await page.goto(url);await page.locator('.hero-value').filter({hasText:'37 XP'}).waitFor();
  const study=(n,idx=0)=>url+'/?ders=python&ekran=learn&unite='+n+'&sayfa='+idx;
  await page.goto(study(1));await page.locator('.teacher-card').waitFor();await page.getByRole('heading',{name:'Etkileşimli Akış: Girdi → İşlem → Çıktı'}).waitFor();
  let sample;
  for(const unit of python.units){
   let idx=0;
   for(const m of unit.modules){
    const qs=unit.bank.filter(q=>q.module===m.n&&!q.exercise&&q.opts.length>=2);
    for(let part=1;part<m.paras.length;part++){
     const q=qs[(part-1)%qs.length];
     if(q?.q.includes('\n')&&!sample)sample={u:unit.n,idx:idx+part,q};
    }
    idx+=m.paras.length+1;
   }
  }
  assert.ok(sample,'multiline mini-check fixture');
  await page.goto(study(sample.u,sample.idx));await page.locator('.mini-check-q').waitFor();
  assert.equal(await page.locator('.mini-check-q').textContent(),sample.q.q);
  const miniOption=i=>page.locator('.mini-opt').filter({has:page.getByText(sample.q.opts[i],{exact:true})});
  const wrong=(sample.q.correct+1)%sample.q.opts.length;
  const xp=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)).xp,storage);
  await miniOption(wrong).click();await page.locator('.mini-check-feedback.bad').waitFor();assert.equal(await xp(),37);
  await page.reload();await miniOption(sample.q.correct).click();
  await page.locator('.mini-check-feedback.good').getByText('Doğru! +10 XP',{exact:true}).waitFor();
  assert.equal(await xp(),47);
  await page.reload();await miniOption(sample.q.correct).click();
  await page.locator('.mini-check-feedback.good').getByText(/daha önce aldın/).waitFor();assert.equal(await xp(),47);
  await page.goto(url+'/?ders=python&ekran=duo');await page.locator('.order-card').first().waitFor();
  assert.ok(await page.evaluate(()=>Array.from(document.querySelectorAll('.practice-card,.duo-unit-select select,.order-card,.order-actions,.duo-bar')).every(e=>e.getBoundingClientRect().right<=innerWidth+0.5)));
  await page.getByRole('button',{name:'Yaşı oku yukarı'}).click();await page.getByRole('button',{name:'Yaşı oku yukarı'}).click();
  await page.getByRole('button',{name:'Yanıtı kaydet'}).click();await page.getByText(/15 XP kazandın/).waitFor();assert.equal(await xp(),62);
  await page.goto(url+'/?ders=python&ekran=analysis');
  await page.getByRole('heading',{name:'Çalışma analizi',level:1}).waitFor();
  assert.ok(await page.evaluate(()=>document.querySelector('.topbar .menu-wrap').getBoundingClientRect().right<=innerWidth));
  assert.deepEqual(errors,[]);
  console.log(width+' px: old XP, full question, correct/wrong feedback, one-time XP across reload, responsive practice');
  await context.close();
 }
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});

