'use client';
import {useState} from 'react';
import {motion,useReducedMotion} from 'framer-motion';

type Frame={values:number[];active:number[];text:string};
function sortingFrames(kind:string):Frame[]{
 const a=[5,3,4,1], frames:Frame[]=[{values:[...a],active:[],text:'Başlangıç: dört sırasız değer.'}];
 const save=(active:number[],text:string)=>frames.push({values:[...a],active,text});
 if(kind==='bubble'){
  for(let end=a.length-1;end>0;end--){for(let j=0;j<end;j++){save([j,j+1],a[j]+' ve '+a[j+1]+' karşılaştırılır.');if(a[j]>a[j+1]){[a[j],a[j+1]]=[a[j+1],a[j]];save([j,j+1],'Ters sıradaki komşular yer değiştirdi.')}}}
 }else if(kind==='selection'){
  for(let i=0;i<a.length-1;i++){let min=i;for(let j=i+1;j<a.length;j++){save([min,j],'En küçük aday '+a[min]+' ile '+a[j]+' karşılaştırılır.');if(a[j]<a[min])min=j;}[a[i],a[min]]=[a[min],a[i]];save([i,min],'En küçük öğe '+a[i]+' kendi yerine yerleşti.');}
 }else if(kind==='insertion'){
  for(let i=1;i<a.length;i++){let j=i;save([i],'Yeni öğe '+a[i]+' sıralı ön bölüme alınacak.');while(j>0&&a[j-1]>a[j]){[a[j-1],a[j]]=[a[j],a[j-1]];save([j-1,j],'Öğe soldaki daha büyük değerin önüne geçti.');j--;}}
 }else{
  function quick(lo:number,hi:number){if(lo>=hi)return;const pivot=a[hi];save([hi],'Pivot: '+pivot);let p=lo;for(let j=lo;j<hi;j++){save([j,hi],a[j]+' pivot '+pivot+' ile karşılaştırılır.');if(a[j]<pivot){[a[p],a[j]]=[a[j],a[p]];save([p,j],'Küçük değer sol bölüme alındı.');p++;}}[a[p],a[hi]]=[a[hi],a[p]];save([p],'Pivot '+pivot+' kesin yerine yerleşti.');quick(lo,p-1);quick(p+1,hi);}
  quick(0,a.length-1);
 }
 save([],'Sıralama tamamlandı.');return frames;
}
const graphNodes=['A','B','C','D','E'], graphEdges=[['A','B'],['A','C'],['B','D'],['C','E'],['D','E']];
const treeNodes=['8','3','12','10','14'], treeEdges=[['8','3'],['8','12'],['12','10'],['12','14']];
const posGraph:Record<string,[number,number]>={A:[180,35],B:[75,105],C:[285,105],D:[75,205],E:[285,205]};
const posTree:Record<string,[number,number]>={'8':[180,35],'3':[75,105],'12':[285,105],'10':[220,205],'14':[340,205]};
export function StudyVisual({moduleId}:{moduleId:string}){
 const [mode,setMode]=useState(moduleId.startsWith('4')?'bubble':moduleId.startsWith('7')?'inorder':'bfs');
 const [step,setStep]=useState(0);const reduce=useReducedMotion();
 const sort=moduleId.startsWith('4'),tree=moduleId.startsWith('7');
 const choices=sort?[['bubble','Bubble'],['selection','Selection'],['insertion','Insertion'],['quick','Quick']]:tree?[['preorder','Preorder'],['inorder','Inorder'],['postorder','Postorder']]:[['bfs','BFS'],['dfs','DFS']];
 const frames=sort?sortingFrames(mode):[];
 const order=tree?(mode==='preorder'?['8','3','12','10','14']:mode==='postorder'?['3','10','14','12','8']:['3','8','10','12','14']):mode==='dfs'?['A','B','D','E','C']:['A','B','C','D','E'];
 const limit=sort?frames.length-1:order.length;
 const k=Math.min(step,limit), frame=frames[k];
 const nodes=tree?treeNodes:graphNodes,edges=tree?treeEdges:graphEdges,positions=tree?posTree:posGraph;
 return <section className="study-visual" aria-label="Adım adım görsel anlatım">
 <h2>Adım adım incele</h2><div className="visual-choices">{choices.map(([id,label])=><button key={id} aria-pressed={id===mode} onClick={()=>{setMode(id);setStep(0)}}>{label}</button>)}</div>
 {sort?<div className="sort-values">{frame.values.map((v,i)=><motion.div layout={!reduce} key={v} className={frame.active.includes(i)?'highlight':''} transition={{duration:reduce?0:.25}}>{v}</motion.div>)}</div>:<svg viewBox="0 0 380 250" role="img" aria-label={tree?'İkili arama ağacı':'Yönsüz graf'} className="graph-visual">
 {edges.map(([a,b])=><line key={a+b} x1={positions[a][0]} y1={positions[a][1]} x2={positions[b][0]} y2={positions[b][1]} stroke="var(--line)" strokeWidth="2"/>)}
 {nodes.map(id=>{const visited=order.slice(0,k).includes(id),active=k>0&&order[k-1]===id;return <motion.g key={id} initial={false} animate={{opacity:1}}><circle cx={positions[id][0]} cy={positions[id][1]} r={19} fill={visited?'var(--wash)':'var(--paper)'} stroke={active?'var(--accent)':'var(--line)'} strokeWidth={active?3:1.5}/><text x={positions[id][0]} y={positions[id][1]+5} textAnchor="middle" fill="var(--ink)" fontSize="15">{id}</text></motion.g>})}
 </svg>}
 <p className="visual-explanation" aria-live="polite">{sort?frame.text:k===0?'Başlamak için sonraki adıma geç.':(k===limit?'Gezinme tamamlandı. ':'Ziyaret edilen: '+order[k-1]+'. ')+'Sıra: '+order.slice(0,k).join(' → ')}</p>
 {!sort&&<p className="visual-hint">{tree?'Önce/ortada/sonra kök sırasını karşılaştır.':'Komşular alfabetik sırada seçilir. BFS katmanları, DFS dalları izler.'}</p>}
 <div className="visual-nav"><button className="secondary" onClick={()=>setStep(s=>Math.max(0,s-1))} disabled={k===0}>‹ Önceki</button><span>{k+1}/{limit+1}</span><button className="secondary" onClick={()=>setStep(s=>Math.min(limit,s+1))} disabled={k===limit}>Sonraki ›</button></div>
 <button className="text-action" onClick={()=>setStep(0)}>Baştan al</button>
 </section>
}
