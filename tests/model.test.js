import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {initial,lessonPages,record,makeExam,examScore,readableBlocks} from '../src/model.ts';
const units=JSON.parse(readFileSync(new URL('../src/data/python.json',import.meta.url),'utf8'));
const all=units.flatMap(u=>u.bank);
test('complete curriculum and unique questions',()=>{assert.equal(units.length,8);assert.equal(units.flatMap(u=>u.modules).length,59);assert.equal(all.length,240);assert.equal(new Set(all.map(q=>q.id)).size,240);for(const u of units){assert.equal(u.bank.length,30);for(const m of u.modules){assert.ok(m.everyday&&m.solution&&m.question);assert.equal(m.paras.length,3);}for(const q of u.bank){assert.equal(q.opts.length,5);assert.ok(Number.isInteger(q.correct)&&q.correct>=0&&q.correct<5&&q.explanation);assert.ok(u.modules.some(m=>m.n===q.module));}}});
test('reader page sequence preserves every lesson and example',()=>{assert.equal(units.flatMap(lessonPages).length,236);assert.equal(units.flatMap(lessonPages).filter(p=>p.type==='example').length,59);});
test('wrong answers are removed after correction',()=>{const q=all[0];const s=record(initial(),q,(q.correct+1)%5);assert.equal(s.wrong[q.id],true);assert.equal(record(s,q,q.correct).wrong[q.id],undefined);});
test('exam samples 20 distinct questions across eight units',()=>{const e=makeExam(units,()=>.45);assert.equal(e.ids.length,20);assert.equal(new Set(e.ids).size,20);for(const u of units)assert.ok(e.ids.filter(id=>id.startsWith(u.n+'-')).length>=2);assert.equal(examScore(e,all).blank,20);e.answers[e.ids[0]]=all.find(q=>q.id===e.ids[0]).correct;assert.equal(examScore(e,all).correct,1);});
test('text splitting preserves original content',()=>{for(const u of units)for(const m of u.modules)for(const p of m.paras)assert.equal(readableBlocks(p).join(' ').replace(/\s+/g,' '),p.replace(/\s+/g,' '));});

import {storageKey,updateCourseState} from '../src/model.ts';
const structures=JSON.parse(readFileSync(new URL('../src/data/structures.json',import.meta.url),'utf8'));
test('data structures: eight units, 41 modules and 240 valid questions',()=>{
 assert.equal(structures.length,8);
 assert.equal(structures.flatMap(u=>u.modules).length,41);
 assert.equal(structures.flatMap(u=>u.bank).length,240);
 assert.equal(new Set(structures.flatMap(u=>u.bank.map(q=>q.id))).size,240);
 for(const u of structures){assert.equal(u.bank.length,30);for(const m of u.modules){assert.equal(m.paras.length,3);assert.ok(m.everyday&&m.note&&m.question&&m.solution);}for(const q of u.bank){assert.equal(q.opts.length,5);assert.equal(new Set(q.opts).size,5);assert.ok(q.correct>=0&&q.correct<5);assert.ok(u.modules.some(m=>m.n===q.module));assert.ok(q.explanation);}}
});
test('per-course storage keys preserve original Python records',()=>{assert.equal(storageKey('python'),'aof-akademi-v1');assert.notEqual(storageKey('python'),storageKey('structures'));});
test('same question IDs and exams stay isolated across courses',()=>{
 const q=structures[0].bank[0];let s={python:record(initial(),all[0],all[0].correct)};
 const snapshot=JSON.stringify(s.python);
 s=updateCourseState(s,'structures',v=>record(v,q,(q.correct+1)%5));
 s=updateCourseState(s,'structures',v=>({...v,exam:makeExam(structures,()=>.3)}));
 assert.equal(JSON.stringify(s.python),snapshot);assert.equal(s.structures.wrong[q.id],true);assert.equal(s.structures.exam.ids.length,20);
 s=updateCourseState(s,'structures',initial());assert.equal(JSON.stringify(s.python),snapshot);
});
test('structures exam and lesson pages',()=>{const qs=structures.flatMap(u=>u.bank);const e=makeExam(structures,()=>.3);assert.equal(new Set(e.ids).size,20);assert.equal(examScore(e,qs).blank,20);assert.equal(structures.flatMap(lessonPages).length,164);});

test('expanded content: each new topic has five unique questions and old indices are preserved',()=>{for(const u of structures){for(const m of u.modules.slice(-3)){assert.equal(u.bank.filter(q=>q.module===m.n).length,5);}assert.deepEqual(u.bank.slice(0,15).map(q=>q.id),Array.from({length:15},(_,i)=>u.n+'-'+(i+1)));assert.equal(new Set(u.bank.map(q=>q.q)).size,30);}});

const more=['algorithms','math','ai'].map(id=>[id,JSON.parse(readFileSync(new URL('../src/data/'+id+'.json',import.meta.url),'utf8'))]);
for(const [id,course] of more){test(id+' complete curriculum, valid questions and exam',()=>{assert.equal(course.length,8);assert.equal(course.flatMap(u=>u.modules).length,40);const all=course.flatMap(u=>u.bank);assert.equal(all.length,240);assert.equal(new Set(all.map(q=>q.id)).size,240);for(const u of course){assert.equal(u.bank.length,30);assert.equal(new Set(u.bank.map(q=>q.q)).size,30);for(const m of u.modules){assert.equal(m.paras.length,3);assert.ok(m.everyday&&m.question&&m.solution&&m.note);for(const p of m.paras)assert.equal(readableBlocks(p).join(' ').replace(/\\s+/g,' '),p.replace(/\\s+/g,' '));}for(const q of u.bank){assert.equal(q.opts.length,5);assert.equal(new Set(q.opts).size,5);assert.ok(Number.isInteger(q.correct)&&q.correct>=0&&q.correct<5&&q.explanation);assert.ok(u.modules.some(m=>m.n===q.module));}}const e=makeExam(course,()=>.42);assert.equal(e.ids.length,20);assert.equal(new Set(e.ids).size,20);assert.equal(examScore(e,all).blank,20);for(const u of course)assert.ok(e.ids.filter(id=>id.startsWith(u.n+'-')).length>=2);});}
test('all five courses have separate persistent keys',()=>{assert.equal(new Set(['python','structures','algorithms','math','ai'].map(storageKey)).size,5);});
test('Python original question and topic indices retained',()=>{for(const u of units){assert.deepEqual(u.bank.slice(0,15).map(q=>q.id),Array.from({length:15},(_,i)=>u.n+'-'+(i+1)));assert.equal(u.modules.slice(-3).length,3);for(const m of u.modules.slice(-3))assert.equal(u.bank.filter(q=>q.module===m.n).length,5);}});
test('math units 5–8 retain module numbers and identify supplementary sections', () => {
 const math = more.find(([id]) => id === 'math')[1];
 assert.equal(math.flatMap(u => u.bank.filter(q => q.kind === 'Uygulama')).length, 40);
 assert.deepEqual(math.slice(4).map(u => u.n), [5, 6, 7, 8]);
 assert.ok(math.slice(4).every(u => u.pages.startsWith('YZE103U')));
 assert.deepEqual(math.flatMap(u => u.modules).filter(m => m.pages.includes('ek çalışma')).map(m => m.n), ['5.5', '6.5', '8.5']);
});
