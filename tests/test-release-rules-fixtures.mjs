import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const ctx=vm.createContext({console});
vm.runInContext("const ROWS=6,COLS=8,H='human',A='ai',T=['rock','paper','scissors','decoy'];const other=o=>o===H?A:H;",ctx);
for(const file of ['src/js/10-rules.js','src/js/12-duel-projection.js','src/js/15-duel-local-core.js'])vm.runInContext(fs.readFileSync(file,'utf8'),ctx);
vm.runInContext('globalThis.api={makeLocalDuelState,applyLocalDuelMove,projectDuelState,criticalColsFor};',ctx);
const {makeLocalDuelState:empty,applyLocalDuelMove:move,projectDuelState:view,criticalColsFor:critical}=ctx.api;
const piece=(owner,type,id)=>({owner,type,id});
let cases=0;
for(const owner of ['human','ai'])for(const atk of ['rock','paper','scissors','decoy'])for(const def of ['rock','paper','scissors','decoy']){
  const opp=owner==='human'?'ai':'human',state=empty(owner);
  state.board[2]=[piece(opp,def,100)];state.nextId=200;
  const before=JSON.stringify(state),result=move(state,owner,atk,2);
  assert.equal(result.error,null);assert.equal(JSON.stringify(state),before,'input state must stay immutable');
  const expected=atk==='decoy'||def==='decoy'||atk===def?'tie':({rock:'scissors',paper:'rock',scissors:'paper'}[atk]===def?'win':'lose');
  assert.equal(result.events[0].o,expected);
  assert.deepEqual(Array.from(result.state.board[2],p=>p.id),expected==='tie'?[100,200]:expected==='win'?[200]:[100]);
  assert.equal(result.state.inv[owner][atk],6);
  assert.equal(result.state.moveNumber,1);
  assert.equal(result.state.turn,opp);
  assert.ok(result.state.cooldowns.length===(expected==='tie'?0:1));
  for(const viewer of [owner,opp])for(const p of view(result.state,viewer).board.flat())assert.equal(p.type,p.owner===viewer?(p.id===200?atk:def):null);
  cases++;
}
for(const owner of ['human','ai']){
  const opp=owner==='human'?'ai':'human',state=empty(owner);
  state.board[2]=[piece(opp,'paper',100),piece(opp,'scissors',101),piece(opp,'scissors',102)];state.nextId=200;
  const result=move(state,owner,'rock',2);
  assert.deepEqual(Array.from(result.events.filter(e=>e.kind==='combat'),e=>e.o),['win','win','lose']);
  assert.deepEqual(Array.from(result.state.board[2],p=>p.id),[100]);
  assert.equal(result.state.cooldowns[0].protectedOwner,opp);
  cases++;
}
{
  const state=empty();state.nextId=200;
  state.board[0]=[piece('human','rock',1)];state.board[1]=[piece('human','paper',2)];
  state.board[2]=[piece('ai','scissors',100),piece('ai','scissors',101)];
  const result=move(state,'human','rock',2);
  assert.ok(result.events.some(e=>e.kind==='fortified'),'double capture completing a three earns Fortified');
  assert.equal(result.state.cooldowns[0].level,'fortified');cases++;
}
for(const level of ['normal','fortified']){
  const state=empty();state.nextId=200;
  state.board[3]=[piece('ai','rock',100),piece('ai','rock',101),piece('ai','rock',102)];
  state.cooldowns=[{pieceId:102,column:3,protectedOwner:'ai',blockedOwner:'human',level,eliminations:1}];
  assert.deepEqual(Array.from(critical(state,'human')),level==='normal'?[3]:[]);
  const result=move(state,'human','paper',3);
  if(level==='normal'){assert.equal(result.error,null);assert.equal(result.events[0].kind,'critical-defense')}
  else assert.equal(result.error,'blocked');
  cases++;
}
for(const owner of ['human','ai']){
  const state=empty(owner);
  for(let col=0;col<3;col++)state.board[col]=[piece(owner,'decoy',100+col)];
  const result=move(state,owner,'decoy',3);
  assert.equal(result.state.winner,owner);assert.equal(result.state.winReason,'connect4');
  assert.equal(move(result.state,owner,'rock',4).error,'match-complete');
  cases++;
}
{
  const state=empty();state.board[0]=Array.from({length:6},(_,i)=>piece('human','rock',i));
  assert.equal(move(state,'human','rock',0).error,'blocked');
  state.inv.human.rock=0;assert.equal(move(state,'human','rock',1).error,'inventory');
  const exhausted=empty();exhausted.inv.ai={rock:0,paper:0,scissors:0,decoy:0};
  assert.equal(move(exhausted,'human','paper',1).state.draw,true);cases++;
}
assert.equal(cases,40,'fixture coverage must remain explicit');
console.log('PASS 40 release rules fixtures: both seats, all RPS/Decoy outcomes, chain, Fortified, Critical Defense, Decoy wins, rejection and exhaustion');
