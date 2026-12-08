'use client';
import React,{useEffect,useRef,useState,useMemo} from 'react';
import {motion,useReducedMotion} from 'framer-motion';
import {courses} from './data/courses';
import dynamic from 'next/dynamic';
import { hasConceptVisual } from './visual-catalog';
import { Analysis } from './Analysis';
import { loadProgress, logAnswer, persistProgress } from './progress';
import { readLocation, studyLocation } from './navigation';
const Labs = dynamic(() => import('./Labs').then(mod => mod.Labs), { loading: () => <p role="status">Laboratuvar yükleniyor…</p> });
const StudyVisual = dynamic(() => import('./StudyVisual').then(mod => mod.StudyVisual));
const ConceptVisual = dynamic(() => import('./ConceptVisual').then(mod => mod.ConceptVisual));
import type {Module,Page,Route,StudyState,Unit,View} from './types';
import {initial,lessonPages,quizPages,makeExam,examScore,readableBlocks,updateCourseState} from './model';
const EMPTY:Unit[]=[]; const letters='ABCDE';

function Icon({name}:{name:'left'|'right'|'home'|'menu'|'close'|'book'|'star'}){const paths={left:'M15 18l-6-6 6-6',right:'M9 18l6-6-6-6',home:'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',menu:'M5 7h14M5 12h14M5 17h14',close:'M6 6l12 12M18 6L6 18',book:'M4 5h7v15H4zM13 5h7v15h-7z',star:'M12 3l2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.8-5.4 2.8 1-6-4.4-4.3 6.1-.9z'};return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]}/></svg>}
function Reveal({children,label='Çözümü göster'}:{children:React.ReactNode;label?:string}){return <details className="reveal"><summary>{label}<span className="plus" aria-hidden="true">+</span></summary><div className="explanation">{children}</div></details>}
function Code({lines}:{lines?:string[]}){return lines?.length?<pre><code>{lines.join('\n')}</code></pre>:null}
export default function Academy(){
 const [states,setStates]=useState<Record<string,StudyState>>(()=>({python:initial()})),[route,setRoute]=useState<Route>({view:'home',unit:0,index:0,dir:1}),[menu,setMenu]=useState(false),[error,setError]=useState(false),[courseId,setCourseId]=useState('python'),[hydrated,setHydrated]=useState(false);
 const reduceMotion=useReducedMotion();
 const studySession = useRef('');
 useEffect(() => { studySession.current = crypto.randomUUID(); }, []);
 const profile = useRef<Record<string, StudyState> | null>(null);
 const pendingSave = useRef(Promise.resolve());
 const readOnly = useRef(false);
 const scope = useRef({ id: '', logged: false, elapsed: 0, last: 0 });
 useEffect(() => {
   let cancelled = false;
   function restore() {
     const current = readLocation(location.search, courses);
     const savedIds: unknown = history.state?.academyIds;
     const ids = Array.isArray(savedIds) && savedIds.every(id => typeof id === 'string') ? savedIds : undefined;
     setCourseId(current.course);
     setRoute({ ...current.route, ids });
     setMenu(false);
   }
   restore();
   window.addEventListener('popstate', restore);
   loadProgress(localStorage).then(({ states, damaged }) => {
     if (cancelled) return;
     profile.current = states;
     readOnly.current = damaged;
     setStates(states);
     setError(damaged);
     setHydrated(true);
   }).catch(() => {
     if (cancelled) return;
     readOnly.current = true;
     setError(true);
     setHydrated(true);
   });
   return () => {
     cancelled = true;
     window.removeEventListener('popstate', restore);
   };
 }, []);
 function navigate(nextCourse: string, nextRoute: Route) {
   const url = studyLocation(nextCourse, nextRoute);
   if (url !== location.pathname + location.search) history.pushState({ academyIds: nextRoute.ids }, '', url);
   setCourseId(nextCourse);
   setRoute(nextRoute);
 }
 const course=courses.find(c=>c.id===courseId)||courses[0];
 const units=course.units??EMPTY;
 const all=useMemo(()=>units.flatMap(u=>u.bank),[units]);
 const state=states[courseId]??initial();
 function setState(update: StudyState | ((s: StudyState) => StudyState)) {
   const next = updateCourseState(profile.current ?? states, courseId, update);
   profile.current = next;
   setStates(next);
   if (readOnly.current || !hydrated) return;
   pendingSave.current = pendingSave.current.then(async () => {
     try {
       await persistProgress(courseId, next[courseId]);
       setError(false);
     } catch {
       setError(true);
     }
   });
 }
 const last=state.last;
 const {view,unit,index:routeIndex,dir}=route, u=units[unit-1], exam=state.exam, touch=useRef<[number,number]|null>(null), main=useRef<HTMLElement>(null), menuButton=useRef<HTMLButtonElement>(null);
 useEffect(()=>{document.documentElement.dataset.theme=state.theme;document.documentElement.style.setProperty('--reading',state.size+'px');},[state.theme,state.size]);
 const pages=useMemo<Page[]>(()=>view==='learn'&&u?lessonPages(u):view==='notes'&&u?u.modules.map(m=>({type:'note' as const,m})):view==='test'&&u?quizPages(u.bank):view==='wrong'?quizPages(all.filter(q=>route.ids ? route.ids.includes(q.id) : state.wrong[q.id])):view==='flags'?quizPages(all.filter(q=>route.ids ? route.ids.includes(q.id) : state.flags[q.id])):view==='exam'&&exam?quizPages(exam.ids.map(id=>all.find(q=>q.id===id)).filter(q=>q!==undefined)):[],[view,u,state.wrong,state.flags,route.ids,exam?.ids,all]);
 const index = Math.min(routeIndex, Math.max(0, pages.length - 1));
 const page=pages[index], isExam=view==='exam', reveal=!isExam||exam?.finished, question=page?.type==='question'?page.q:undefined;
 function go(v:View,n=unit,j=0,d=1,extra:Pick<Route,'ids'|'module'>={}){setMenu(false);navigate(courseId,{view:v,unit:n,index:j,dir:d,...extra});if(v==='learn'||v==='test')setState(s=>({...s,last:{view:v,unit:n,index:j},resume:v==='learn'?{...s.resume,[n]:j}:s.resume}));}
 function backToParent(){if(view==='unit'){go('home',0,0,-1);return;}if(u){go('unit',unit,0,-1);return;}if(view==='exam'){go(exam?.finished?'result':'examIntro',0,0,-1);return;}if(view==='result'){go('examIntro',0,0,-1);return;}go('home',0,0,-1);}
 const parentLabel=view==='unit'?'Üniteler':u?'Ünite '+unit:view==='exam'?(exam?.finished?'Sonuç':'Deneme'):view==='result'?'Deneme':'Üniteler';
 function startLearn(m:Module){const j=lessonPages(u).findIndex(p=>'m' in p&&p.m.n===m.n);go('learn',unit,j);}
 function newExam(){setState(s=>({...s,exam:{...makeExam(units),session:crypto.randomUUID()}}));go('exam',0);}
 function finish() {
   if (!exam || exam.finished) { go('result', 0); return; }
   const result = examScore(exam, all);
   if (result.blank && !window.confirm(result.blank + ' soru boş. Deneme bitirilsin mi?')) return;
   const session = exam.session ?? crypto.randomUUID();
   const at = Date.now();
   setState(previous => {
     let next: StudyState = { ...previous, exam: { ...exam, session, finished: true } };
     for (const id of exam.ids) {
       const item = all.find(question => question.id === id);
       if (!item || !Number.isInteger(exam.answers[id])) continue;
       next = logAnswer(next, courseId, item, exam.answers[id], {
         id: session + ':' + id, session, at, mode: 'exam', activeMs: null, hints: 0,
       });
     }
     return next;
   });
   go('result', 0);
 }
 function step(d:number){if(!page)return;const j=index+d;if(j<0){backToParent();return;}if(j>=pages.length){if(view==='learn'&&'m' in page){setState(s=>({...s,read:{...s.read,[page.m.n]:true}}));go('test',unit)}else if(isExam)finish();else go(u?'unit':'home',u?unit:0);return;}if(view==='learn'&&d>0&&page.type==='example')setState(s=>({...s,read:{...s.read,[page.m.n]:true}}));if(isExam)setState(s=>({...s,exam:{...s.exam!,index:j}}));go(view,unit,j,d,{ids:route.ids});}
 useEffect(() => {
   const current = { id: crypto.randomUUID(), logged: false, elapsed: 0, last: performance.now() };
   scope.current = current;
   let active = !document.hidden;
   function visibility() {
     const now = performance.now();
     if (active) current.elapsed += Math.min(30_000, now - current.last);
     active = !document.hidden;
     current.last = now;
   }
   document.addEventListener('visibilitychange', visibility);
   return () => document.removeEventListener('visibilitychange', visibility);
 }, [courseId, view, unit, index]);
 function answer(a: number) {
   if (!question) return;
   if (isExam) {
     if (exam && !exam.finished) setState(s => ({ ...s, exam: { ...exam, answers: { ...exam.answers, [question.id]: a } } }));
     return;
   }
   const current = scope.current;
   if (current.logged) return;
   current.logged = true;
   const activeMs = Math.round(current.elapsed + (document.hidden ? 0 : Math.min(30_000, performance.now() - current.last)));
   setState(s => logAnswer(s, courseId, question, a, {
     id: current.id, session: studySession.current, at: Date.now(), mode: 'practice', activeMs, hints: 0,
   }));
 }
 function review(kind:'wrong'|'flags'){if(!course.units){setMenu(false);return;}const ids=all.filter(q=>state[kind][q.id]).map(q=>q.id);go(kind,0,0,1,{ids});}
 useEffect(()=>{window.scrollTo(0,0);main.current?.focus({preventScroll:true});},[view,unit,index]);
 useEffect(()=>{function handler(e:KeyboardEvent){if(e.key==='Escape'){setMenu(false);menuButton.current?.focus();return}if(menu||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||(e.target instanceof Element&&e.target.closest('button,a,summary,input,textarea,select')))return;if(e.key==='ArrowRight'&&page){e.preventDefault();step(1)}if(e.key==='ArrowLeft'&&page){e.preventDefault();step(-1)}}window.addEventListener('keydown',handler);return()=>window.removeEventListener('keydown',handler)});
 function swipeStart(e:React.TouchEvent<HTMLElement>){if((e.target instanceof Element&&e.target.closest('button,a,details,pre'))||e.touches.length!==1){touch.current=null;return;}touch.current=[e.touches[0].clientX,e.touches[0].clientY]}
 function swipeEnd(e:React.TouchEvent<HTMLElement>){if(!touch.current||!e.changedTouches.length)return;const [x,y]=touch.current;touch.current=null;const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>85&&Math.abs(dx)>Math.abs(dy)*1.8)step(dx<0?1:-1)}
 const chosen=question?(isExam?exam?.answers[question.id]:state.answers[question.id]):undefined;
 const answered=Number.isInteger(chosen), result=view==='result'&&exam?examScore(exam,all):null;
 const row=(num:string,title:string,fn:()=>void)=><button className="chapter-row" key={num} onClick={fn}><span className="chapter-num">{num}</span><span>{title}</span><Icon name="right"/></button>;
 return <div className={'app '+(page?'has-page':'')}>
 <a className="skip-link" href="#academy-main">İçeriğe geç</a><header className="topbar">{view!=='home'?<button className="back-link" onClick={backToParent} aria-label={parentLabel+' ekranına dön'}><Icon name="left"/><span>{parentLabel}</span></button>:<button className="brand" onClick={()=>go('home',0)} aria-label="akademi ana sayfa"><span aria-hidden="true" className="brand-mark">a.</span><span>akademi</span></button>}{view!=='home'&&<button className="home-link icon-button" onClick={()=>go('home',0,0,-1)} aria-label="Ana sayfaya dön" title="Ana sayfa"><Icon name="home"/></button>}<div className="menu-wrap"><button ref={menuButton} className="icon-button" aria-label="Çalışma araçları" aria-expanded={menu} onClick={()=>setMenu(x=>!x)}><Icon name={menu?'close':'menu'}/></button>{menu&&<><button className="scrim" aria-label="Menüyü kapat" onClick={()=>setMenu(false)}/><nav className="popover" aria-label="Çalışma araçları"><button onClick={()=>review('wrong')}>Yanlışlarım</button><button onClick={()=>review('flags')}>İşaretlediklerim</button><button onClick={()=>{setState(s=>({...s,theme:s.theme==='dark'?'light':'dark'}));setMenu(false)}}>{state.theme==='dark'?'Açık görünüm':'Koyu görünüm'}</button><button onClick={()=>setState(s=>({...s,size:s.size>=22?16:s.size+2}))}>Yazı boyutu · {state.size}</button><button onClick={()=>go('analysis',0)}>Çalışma analizi</button><button onClick={()=>go('source',0)}>Kaynaklar</button><button onClick={()=>{if(confirm(course.title+' dersinin çalışma kayıtları silinsin mi?')){setState({...initial(),resetAt:Date.now()});go('home',0)}}}>İlerlemeyi sıfırla</button></nav></>}</div></header>
 {error&&<p className="storage-warning" role="status">Bu tarayıcı ilerlemeyi kaydedemiyor.</p>}
 <main id="academy-main" ref={main} tabIndex={-1} className={'workspace '+(view==='home'?'home':'')} onTouchStart={swipeStart} onTouchEnd={swipeEnd}>
 <motion.div key={courseId+'-'+view+'-'+unit+'-'+index} className="sheet" initial={!hydrated||reduceMotion?false:{opacity:0,x:dir<0?-18:18}} animate={{opacity:1,x:0}} transition={{duration:reduceMotion?0:0.2,ease:[0.2,0.7,0.25,1]}}>
 {!hydrated?<p role="status">Çalışma kayıtları yükleniyor…</p>:view==='home'?<><aside className="course-sidebar"><span className="eyebrow">Yapay Zekâ ile Programlama</span><h2 className="course-heading">Dersler</h2><nav className="course-list" aria-label="Dersler">{courses.map(c=><button key={c.id} className={'course-row '+(c.id===courseId?'active':'')} aria-pressed={c.id===courseId} onClick={()=>navigate(c.id,{view:'home',unit:0,index:0,dir:1})}><span>{c.title}</span><Icon name="right"/></button>)}</nav></aside><section className="course-panel" aria-label={course.title}><div className="course-panel-inner" key={course.id}><h1 className="course-title">{course.title}<span className="period">.</span></h1>{course.units?<>{last&&<button className="text-action resume-link" onClick={()=>go(last.view,last.unit,last.index)}>Kaldığım yerden <Icon name="right"/></button>}<div className="contents course-contents"><h2>İçindekiler</h2>{course.units.map(v=>row(String(v.n).padStart(2,'0'),v.title,()=>go('unit',v.n)))}<button className="text-action" onClick={()=>go('analysis',0)}>Çalışma analizi <Icon name="right"/></button><button className="text-action" onClick={()=>go('labs',0)}>Laboratuvarlar <Icon name="right"/></button><button className="text-action exam-link" onClick={()=>go('examIntro',0)}>Karma deneme <Icon name="right"/></button></div></>:<p className="course-pending" role="status">Bu dersin içeriği henüz hazır değil.</p>}</div></section></>:
 view==='unit'?<><p className="eyebrow">Ünite {unit}</p><h1>{u.title}</h1>{courseId==='math'&&unit>=5&&<p className="source-note">Ek çalışma · Bu ünitenin tam resmî metni henüz doğrulanmadı.</p>}<div className="contents unit-contents">{u.modules.map(m=>row(m.n,m.title,()=>startLearn(m)))}</div><div className="unit-actions"><button className="primary" onClick={()=>go('learn',unit,state.resume[unit]||0)}>Konu anlatımı <Icon name="right"/></button><button className="secondary" onClick={()=>go('test',unit)}>Soru bankası <Icon name="right"/></button><button className="text-action" onClick={()=>go('notes',unit)}>Sınav notları <Icon name="right"/></button></div></>:
 view==='examIntro'?<><p className="eyebrow">{course.title} · Karma deneme</p><h1>Final provası</h1><p className="reading">8 üniteden 20 soru. Çözümler deneme sonunda.</p>{courseId==='math'&&<p className="source-note">5–8. üniteler ek çalışma kapsamındadır.</p>}<div className="unit-actions">{exam&&!exam.finished?<><button className="primary" onClick={()=>go('exam',0,exam.index||0)}>Denemeye devam et <Icon name="right"/></button><button className="secondary" onClick={()=>{if(window.confirm('Mevcut denemenin yerine yeni deneme başlatılsın mı?'))newExam()}}>Yeni deneme <Icon name="right"/></button></>:<button className="primary" onClick={newExam}>Yeni deneme <Icon name="right"/></button>}</div></>:
 view==='result'&&result?<><p className="eyebrow">Deneme sonucu</p><h1 className="score">{result.correct}<small> / {result.total}</small></h1><p className="reading">{result.correct} doğru · {result.wrong} yanlış · {result.blank} boş</p><div className="unit-actions"><button className="primary" onClick={()=>go('exam',0)}>Çözümleri incele <Icon name="right"/></button><button className="secondary" onClick={newExam}>Yeni deneme</button></div></>:
 view==='labs'?<Labs key={courseId + (route.module ?? '')} course={courseId} module={route.module} openLesson={(module,test)=>{
   const target=units.find(item=>item.modules.some(lesson=>lesson.n===module));
   if(!target)return;
   const pages=test?quizPages(target.bank):lessonPages(target);
   const found=pages.findIndex(page=>test?page.type==='question'&&page.q.module===module:page.type==='example'&&page.m.n===module);
   go(test?'test':'learn',target.n,Math.max(0,found));
 }}/>:view==='analysis'?<Analysis course={course} state={state}/>:view==='source'?<><h1>Kaynaklar</h1><p className="reading">{course.source??'Bu dersin resmî kaynak bilgisi henüz eklenmedi.'} Anlatımlar ve sorular özgündür; resmî sınav sorularının kopyası değildir.</p>{courseId==='python'?<p><a href="https://docs.python.org/3/">Python belgeleri</a> · <a href="https://peps.python.org/">PEP belgeleri</a> · <a href="https://packaging.python.org/">Paketleme rehberi</a></p>:courseId==='structures'?<p><a href="https://learn.microsoft.com/dotnet/csharp/">C# belgeleri</a> · <a href="https://learn.microsoft.com/dotnet/api/system.collections.generic">.NET koleksiyonları</a></p>:null}</>:
 !page?<><h1>Bu liste boş.</h1><p>Test çözdükçe burada tekrar edebileceğin sorular yer alacak.</p><button className="text-action" onClick={()=>go('home',0)}>Ünitelere dön <Icon name="right"/></button></>:
 page.type==='lesson'?<><p className="eyebrow">{page.m.n} · {page.part+1}/3{courseId==='math'&&unit>=5?' · Ek çalışma':''}</p><h1>{page.m.title}</h1>{page.part===0&&<div className="everyday"><span>Günlük hayattan</span><p>{page.m.everyday}</p></div>}<article className="reading">{readableBlocks(page.m.paras[page.part]).map((p,j)=><p key={j}>{p}</p>)}</article>{page.part===2&&<aside className="note"><strong>Aklında kalsın</strong><p>{page.m.note}</p></aside>}</>:
 page.type==='example'?<><p className="eyebrow">{page.m.n} · Çözümlü örnek</p><h1>{page.m.title}</h1><Code lines={page.m.code}/><button className="text-action" onClick={()=>go('labs',0,0,1,{module:page.m.n})}>Dersin laboratuvarları <Icon name="right"/></button>{courseId==='structures'&&['4.2','4.4','4.5','7.3','7.6','8.2','8.5'].includes(page.m.n)&&<StudyVisual moduleId={page.m.n}/>}
 {courseId==='algorithms'&&['6.1','6.3','7.5'].includes(page.m.n)&&<StudyVisual moduleId={page.m.n==='7.5'?'7.3':'4.2'}/>}
 {hasConceptVisual(courseId,page.m.n)&&<ConceptVisual course={courseId} moduleId={page.m.n}/>}
 {courseId==='math'&&unit>=5&&<p className="source-note">Ek çalışma · Resmî metinle ayrıntılı karşılaştırılmadı.</p>}<p className="reading">{page.m.question}</p><Reveal><p>{page.m.solution}</p></Reveal></>:
 page.type==='note'?<><p className="eyebrow">{page.m.n} · Sınav notu</p><h1>{page.m.title}</h1><p className="reading">{page.m.note}</p><button className="text-action" onClick={()=>startLearn(page.m)}>Konuyu oku <Icon name="right"/></button></>:
 <><div className="question-head"><p className="eyebrow">{isExam?'Karma deneme':'Soru '+(index+1)}</p>{!isExam&&<button className={'icon-button '+(state.flags[page.q.id]?'flagged':'')} aria-label={state.flags[page.q.id]?'İşareti kaldır':'Daha sonra tekrar et'} aria-pressed={!!state.flags[page.q.id]} onClick={()=>setState(s=>({...s,flags:{...s.flags,[page.q.id]:!s.flags[page.q.id]}}))}><Icon name="star"/></button>}</div><h1 className="question-title">{page.q.q}</h1><div className="options" role="group" aria-label="Cevap seçenekleri">{page.q.opts.map((o,j)=>{const status=answered?(reveal?(j===page.q.correct?'correct':j===chosen?'wrong':''):(j===chosen?'selected':'')):'';return <button key={j} className={'option '+status} disabled={isExam&&!!exam?.finished} aria-pressed={chosen===j} onClick={()=>answer(j)}><span className="letter">{letters[j]}</span><span>{o}</span>{status==='correct'&&<span className="answer-mark" aria-label="Doğru">✓</span>}{status==='wrong'&&<span className="answer-mark" aria-label="Yanlış">×</span>}</button>})}</div>{answered&&reveal&&<p className={'feedback '+(chosen===page.q.correct?'good':'bad')} role="status">{chosen===page.q.correct?'Doğru cevap.':'Yanlış cevap. Doğru seçenek: '+letters[page.q.correct]}</p>}{reveal&&<Reveal><strong>Doğru seçenek: {letters[page.q.correct]}</strong><p>{page.q.explanation}</p></Reveal>}</>}
 </motion.div></main>
 {page&&<footer className="page-nav"><div className="nav-inner"><button className="nav-button previous" onClick={()=>step(-1)} aria-label={index===0?'Geri dön: '+parentLabel:'Önceki sayfa'}><Icon name="left"/><span>{index===0?'Geri dön':'Önceki'}</span></button><span className="page-count" aria-label={'Sayfa '+(index+1)+' / '+pages.length}>{index+1} <span>/</span> {pages.length}</span><button className="nav-button next" onClick={()=>step(1)} aria-label={index===pages.length-1?(view==='learn'?'Teste geç':isExam?(exam?.finished?'Sonuç':'Denemeyi bitir'):'Tamam'):'Sonraki sayfa'}><span>{index===pages.length-1?(view==='learn'?'Teste geç':isExam?(exam?.finished?'Sonuç':'Bitir'):'Tamam'):'Sonraki'}</span><Icon name="right"/></button></div></footer>}
 </div>
}

