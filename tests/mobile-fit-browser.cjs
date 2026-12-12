const assert=require('node:assert/strict');
const {chromium,devices}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const url=process.env.AOF_URL||'http://127.0.0.1:3000';
const courses=['python','algorithms','structures','math','ai'];
(async()=>{
 const browser=await chromium.launch(process.env.CHROMIUM_BIN?{executablePath:process.env.CHROMIUM_BIN}:{});
 try {
  const widths=process.env.AOF_QUICK?[390]:[320,390,430];
  for(const width of widths){
   const context=await browser.newContext({...devices['Pixel 7'],viewport:{width,height:850},reducedMotion:'reduce',serviceWorkers:'block'});
   const cases=[];
   for(const course of courses){
    const data=await(await context.request.get(url+'/content/'+course)).json();
    for(const u of data.units){
     let start=0, longest;
     for(const m of u.modules){
      const size=Math.max(0,...(m.code??[]).map(s=>s.length));
      if(!longest||size>longest.size)longest={course,n:u.n,i:start+m.paras.length-1,m,size};
      if((course==='python'&&m.n==='3.6')||(course==='structures'&&m.n==='3.3'))cases.unshift({course,n:u.n,i:start+2,m,reported:true});
      start+=m.paras.length+1;
     }
     if(!process.env.AOF_QUICK)cases.push({course,n:u.n,i:0,m:u.modules[0]},longest);
    }
   }
   const failures=[];
   let offset=0;
   await Promise.all(Array.from({length:process.env.AOF_QUICK?1:4},async()=>{
    const p=await context.newPage();
    const errors=[];p.on('pageerror',e=>errors.push(e.message));
    while(offset<cases.length){
     const {course,n,i,m}=cases[offset++];
     await p.goto(url+'/?ders='+course+'&ekran=learn&unite='+n+'&sayfa='+i,{waitUntil:'domcontentloaded'});
     await p.getByRole('heading',{name:m.title,exact:true,level:1}).waitFor();
     const spill=await p.evaluate(()=>{
      const reader=document.querySelector('.lesson-reader');
      const box=reader.getBoundingClientRect();
      return [reader,...reader.querySelectorAll(':scope > *, pre, .sim-code-box, .mini-opt, .teacher-tip-box > p, .lesson-chunk-card > p, .visual-explanation, .guide-visual-head, .sim-controls')].filter(el=>{
       const b=el.getBoundingClientRect();
       if(!b.width||!b.height)return false;
       return b.right>Math.min(innerWidth,box.right)+1||b.left<box.left-1||
        (!el.matches('.sim-code-box')&&el.scrollWidth>el.clientWidth+2);
      }).map(el=>el.className||el.tagName);
     });
     if(spill.length)failures.push(course+':'+m.n+' @'+width+'px: '+spill.join(', '));
    }
    failures.push(...errors);
    await p.close();
   }));
   assert.deepEqual(failures,[]);
   console.log(width+' px: '+cases.length+' lesson views; no clipped containers or text.');
   await context.close();
  }
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
