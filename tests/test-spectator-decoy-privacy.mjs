import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const context=vm.createContext({console});
vm.runInContext("const ROWS=6,COLS=8,H='human',A='ai',T=['rock','paper','scissors','decoy'];const other=o=>o===H?A:H;function peerRoomMatchPlayers(){return []}",context);
for(const file of ['src/js/10-rules.js','src/js/12-duel-projection.js','src/js/15-duel-local-core.js'])vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file});
const source=fs.readFileSync('src/js/36-peer-room-match.js','utf8');
const start=source.indexOf('function peerRoomMatchSpectatorPayload(');
const end=source.indexOf('\nfunction peerRoomMatchPayloadForSeat(',start);
assert.ok(start>=0&&end>start,'exercise the production spectator payload builder');
vm.runInContext(source.slice(start,end),context,{filename:'src/js/36-peer-room-match.js'});
vm.runInContext('globalThis.api={makeLocalDuelState,applyLocalDuelMove,projectDuelState,projectEventsForViewer,peerRoomMatchSpectatorPayload};',context);
const api=context.api;
let cases=0;
for(const owner of ['human','ai'])for(const [attacker,defender] of [['rock','decoy'],['decoy','rock'],['decoy','decoy'],['rock','scissors']]){
  const state=api.makeLocalDuelState(owner),other=owner==='human'?'ai':'human';
  state.board[0]=[{owner:other,type:defender,id:100}];state.nextId=200;
  const move=api.applyLocalDuelMove(state,owner,attacker,0);
  assert.equal(move.error,null);
  const payload=api.peerRoomMatchSpectatorPayload(move.state,2,move.events);
  for(const piece of payload.state.board.flat())assert.equal(piece.type,null,'spectator live board is masked');
  assert.equal(payload.state.lastMove.type,null);
  assert.deepEqual(Object.values(payload.state.inventory.self),[0,0,0,0]);
  assert.equal(payload.state.inventory.opponentTotal,0);
  const event=payload.events.find(e=>e.kind==='combat');
  if(attacker==='decoy'||defender==='decoy'){
    for(const piece of [event.atk,event.def])assert.ok(piece.type===null||piece.type==='decoy','spectator must not learn either player’s R/P/S identity from Decoy contact');
    const playerEvent=api.projectEventsForViewer(move.events,owner).find(e=>e.kind==='combat');
    assert.equal(playerEvent.atk.type,attacker,'player still knows their own identity');
    if(defender!=='decoy')assert.equal(playerEvent.def.type,null,'opponent remains hidden from player');
  }else{
    assert.equal(event.atk.type,attacker,'normal combat legitimately reveals the attacker');
    assert.equal(event.def.type,defender,'normal combat legitimately reveals the defender');
  }
  const terminal={...move.state,winner:owner};
  const final=api.peerRoomMatchSpectatorPayload(terminal,3,[]);
  for(const piece of final.state.board.flat())assert.ok(piece.type,'terminal reveal still shows all identities');
  cases++;
}
console.log('PASS spectator privacy: '+cases+' real combat payloads, both seats, Decoy contacts, normal reveals, terminal boards');
