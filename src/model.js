export const STORAGE='aof-akademi-v1';
export const initial=()=>({answers:{},wrong:{},flags:{},read:{},resume:{},theme:'light',size:18,exam:null,last:null});
export const lessonPages=u=>u.modules.flatMap(m=>[...m.paras.map((_,part)=>({type:'lesson',m,part})),{type:'example',m}]);
export const quizPages=qs=>qs.map(q=>({type:'question',q}));
export function record(state,q,a){const wrong={...state.wrong};if(a===q.correct)delete wrong[q.id];else wrong[q.id]=true;return {...state,answers:{...state.answers,[q.id]:a},wrong};}
export function shuffle(xs,random=Math.random){const a=[...xs];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a;}
export function makeExam(units,random=Math.random){const extra=new Set(shuffle(units,random).slice(0,4).map(u=>u.n));return {ids:shuffle(units.flatMap(u=>shuffle(u.bank,random).slice(0,extra.has(u.n)?3:2).map(q=>q.id)),random),answers:{},finished:false,index:0};}
export function examScore(exam,all){const correct=exam.ids.filter(id=>exam.answers[id]===all.find(q=>q.id===id)?.correct).length;const answered=exam.ids.filter(id=>Number.isInteger(exam.answers[id])).length;return {correct,wrong:answered-correct,blank:exam.ids.length-answered,total:exam.ids.length};}
export function readableBlocks(text){
 if(text.split(/\s+/).length<58||typeof Intl.Segmenter!=='function')return [text];
 const boundaries=Array.from(new Intl.Segmenter('tr',{granularity:'sentence'}).segment(text),s=>s.index+s.segment.length).filter(i=>i>0&&i<text.length&&(/\s/.test(text[i-1])||/\s/.test(text[i])));
 if(!boundaries.length)return [text];
 const cut=boundaries.reduce((a,b)=>Math.abs(b-text.length/2)<Math.abs(a-text.length/2)?b:a);
 return [text.slice(0,cut).trim(),text.slice(cut).trim()].filter(Boolean);
}
