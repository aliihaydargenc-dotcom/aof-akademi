const assert = require('node:assert/strict');
const {chromium, devices} = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const url = process.env.AOF_URL || 'http://127.0.0.1:3000';
(async () => {
 const browser = await chromium.launch(process.env.CHROMIUM_BIN ? {executablePath:process.env.CHROMIUM_BIN} : {});
 try {
  for(const width of [320,360,390,430,1440]){
   const context = await browser.newContext(width < 500 ? {...devices['Pixel 7'],viewport:{width,height:820},reducedMotion:'reduce',serviceWorkers:'block'} : {viewport:{width,height:900},reducedMotion:'reduce',serviceWorkers:'block'});
   const page = await context.newPage();
   const expected = 'Öğeler hiyerarşik veya ağ benzeri bağlantılarla ilişkilendirilir. Ağaç ve graf örneklerdir.';
   await page.goto(url+'/?ders=algorithms&ekran=test&unite=2&sayfa=4');
   const block=page.locator('.question-title + pre');
   await block.waitFor();
   assert.equal(await block.textContent(),expected);
   const metrics=await block.evaluate(el=>({fits:el.scrollWidth<=el.clientWidth+1,whiteSpace:getComputedStyle(el).whiteSpace}));
   assert.equal(metrics.fits,true,'screenshot question fits at '+width+' px');
   assert.equal(metrics.whiteSpace,'pre-wrap');
   const py=await (await context.request.get(url+'/content/python')).json();
   const unit=py.units.find(u=>u.n===7);
   const i=unit.bank.findIndex(q=>q.id==='fin26-py-7-01');
   assert.ok(i>=0);
   await page.goto(url+'/?ders=python&ekran=test&unite=7&sayfa='+i);
   await block.waitFor();
   const code=await block.textContent();
   assert.equal(code,unit.bank[i].q.split('\n').slice(1).join('\n'));
   assert.match(code,/\n    def __init__/);
   assert.equal(await block.evaluate(el=>el.scrollWidth<=el.clientWidth+1),true);
   await context.close();
   console.log(width+' px: screenshot text fits; Python indentation preserved.');
  }
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
