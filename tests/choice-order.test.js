import test from 'node:test';
import assert from 'node:assert/strict';
import { choiceOrder } from '../src/choice-order.ts';
const q={id:'q1',module:'5.1',kind:'test',q:'Soru?',opts:['a','b','c','d','e'],correct:0,explanation:'Açıklama',wrongReasons:['doğru','b neden','c neden','d neden','e neden']};
test('display permutation is stable and canonical answer/reasons stay aligned',()=>{
 const order=choiceOrder(q,'python:test');
 assert.deepEqual(order,choiceOrder(q,'python:test'));
 assert.deepEqual([...order].sort(),[0,1,2,3,4]);
 assert.equal(q.opts[order[order.indexOf(q.correct)]],'a');
 assert.equal(q.wrongReasons[order[order.indexOf(q.correct)]],'doğru');
 assert.equal(q.correct,0);
});
test('exam snapshots and relative option questions are never permuted',()=>{
 assert.deepEqual(choiceOrder(q,'test',true),[0,1,2,3,4]);
 assert.deepEqual(choiceOrder({...q,originalOptions:[4,3,2,1,0]},'test'),[0,1,2,3,4]);
 assert.deepEqual(choiceOrder({...q,opts:['a','b','c','d','İlk iki seçenek']},'test'),[0,1,2,3,4]);
});
test('correct option is not systematically displayed first',()=>{
 const counts=[0,0,0,0,0];
 for(let i=0;i<600;i++)counts[choiceOrder({...q,id:'q'+i},'ai:test').indexOf(0)]++;
 for(const n of counts)assert.ok(n>75 && n<165,JSON.stringify(counts));
});

test('all 600 new questions retain the answer text and each course uses all displayed positions',async()=>{
 const {courses}=await import('../src/data/courses.ts');
 const {evaluate}=await import('../src/assessment.ts');
 const {logAnswer}=await import('../src/progress.ts');
 const {initial}=await import('../src/model.ts');
 let n=0;
 for(const course of courses){
  const fresh=course.units.flatMap(u=>u.bank).filter(q=>q.id.startsWith('fin26-'));
  assert.equal(fresh.length,120);const counts=[0,0,0,0,0];
  for(const item of fresh){
   const order=choiceOrder(item,`${course.id}:test`);
   const display=order.indexOf(item.correct);counts[display]++;n++;
   assert.equal(item.opts[order[display]],item.opts[item.correct]);
   assert.ok(evaluate(item,order[display]));
   const stored=logAnswer(initial(),course.id,item,order[display],{id:'test',session:'test',at:0,mode:'practice',activeMs:0,hints:0});
   assert.equal(stored.answers[item.id],item.correct);
   assert.equal(stored.events[0].correct,true);
  }
  for(const count of counts)assert.ok(count>=10&&count<=40,`${course.id}: ${counts}`);
 }
 assert.equal(n,600);
});
