import { evaluate, type Answer } from './assessment';
import type {Exam,Page,Question,StudyState,Unit} from './types';
export const STORAGE='aof-akademi-v1';
export const initial=():StudyState=>({answers:{},wrong:{},flags:{},read:{},resume:{},theme:'light',size:18,exam:null,last:null});
export const lessonPages=(u:Unit):Page[]=>u.modules.flatMap<Page>(m=>[...m.paras.map((_,part)=>({type:'lesson' as const,m,part})),{type:'example' as const,m}]);
export const quizPages=(qs:Question[]):Page[]=>qs.map(q=>({type:'question',q}));
export function record(state:StudyState,q:Question,a:Answer):StudyState{const wrong={...state.wrong};if(evaluate(q,a))delete wrong[q.id];else wrong[q.id]=true;return {...state,answers:{...state.answers,[q.id]:a},wrong};}
export function shuffle<T>(xs:T[],random=Math.random):T[]{const a=[...xs];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a;}
export function makeExam(units:Unit[],random=Math.random):Exam{const extra=new Set(shuffle(units,random).slice(0,4).map(u=>u.n));return {ids:shuffle(units.flatMap(u=>shuffle(u.bank,random).slice(0,extra.has(u.n)?3:2).map(q=>q.id)),random),answers:{},finished:false,index:0};}
export function examScore(exam: Exam, all: Question[]) {
 const bank = new Map((exam.questions ?? all).map(q => [q.id,q]));
 let correct=0, answered=0;
 for(const id of exam.ids){
  const answer=exam.answers[id],question=bank.get(id);
  if(answer===undefined || answer==='')continue;
  answered++;
  if(question && evaluate(question,answer))correct++;
 }
 return {correct,wrong:answered-correct,blank:exam.ids.length-answered,total:exam.ids.length};
}
export function readableBlocks(text:string):string[]{
 if(text.split(/\s+/).length<58||typeof Intl.Segmenter!=='function')return [text];
 const boundaries=Array.from(new Intl.Segmenter('tr',{granularity:'sentence'}).segment(text),s=>s.index+s.segment.length).filter(i=>i>0&&i<text.length&&(/\s/.test(text[i-1])||/\s/.test(text[i])));
 if(!boundaries.length)return [text];
 const cut=boundaries.reduce((a,b)=>Math.abs(b-text.length/2)<Math.abs(a-text.length/2)?b:a);
 return [text.slice(0,cut).trim(),text.slice(cut).trim()].filter(Boolean);
}

export function storageKey(courseId:string):string{return courseId==='python'?STORAGE:STORAGE+':'+courseId;}
export function updateCourseState(states:Record<string,StudyState>,id:string,update:StudyState|((s:StudyState)=>StudyState)):Record<string,StudyState>{
 return {...states,[id]:typeof update==='function'?update(states[id]??initial()):update};
}
