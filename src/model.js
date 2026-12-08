export const STORAGE='aof-akademi-v1';
export const initial=()=>({answers:{},wrong:{},flags:{},read:{},resume:{},theme:'light',size:18,exam:null,last:null});
export const lessonPages=u=>u.modules.flatMap(m=>[...m.paras.map((_,part)=>({type:'lesson',m,part})),{type:'example',m}]);
export const quizPages=qs=>qs.map(q=>({type:'question',q}));
export function record(state,q,a){const wrong={...state.wrong};if(a===q.correct)delete wrong[q.id];else wrong[q.id]=true;return {...state,answers:{...state.answers,[q.id]:a},wrong};}
export function shuffle(xs,random=Math.random){const a=[...xs];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a;}
export function makeExam(units,random=Math.random){const extra=new Set(shuffle(units,random).slice(0,4).map(u=>u.n));return {ids:shuffle(units.flatMap(u=>shuffle(u.bank,random).slice(0,extra.has(u.n)?3:2).map(q=>q.id)),random),answers:{},finished:false,index:0};}
export function examScore(exam,all){const correct=exam.ids.filter(id=>exam.answers[id]===all.find(q=>q.id===id)?.correct).length;const answered=exam.ids.filter(id=>Number.isInteger(exam.answers[id])).length;return {correct,wrong:answered-correct,blank:exam.ids.length-answered,total:exam.ids.length};}
export function readableBlocks(text){if(text.split(/\s+/).length<58)return [text];const sentences=typeof Intl.Segmenter==='function'?Array.from(new Intl.Segmenter('tr',{granularity:'sentence'}).segment(text),x=>x.segment):[text];if(sentences.length<2)return [text];let target=Math.ceil(text.length/2),i=0,acc=0;while(i<sentences.length-1&&acc<target){acc+=sentences[i++].length;}return [sentences.slice(0,i).join('').trim(),sentences.slice(i).join('').trim()].filter(Boolean);}
