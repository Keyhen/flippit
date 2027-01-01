function suite(report) {
  const red = (skinny=false,light=false)=>({side:0,skinny,light});
  const blue = (...args)=>({...red(...args),side:1});
  const position = (pieces,turn=0)=>({board:Object.assign(Array(64).fill(null),pieces),turn});
  const check = (name,ok)=>{if (!ok) throw Error(name); report(name);};
  const play = (s,from,to,kind='step')=>Game.play(s,{from,to,kind});
  const choices = (s,i,j)=>Game.moves(s,i).filter(m=>m.to===j).map(m=>m.kind).join();
  let s = Game.start();
  check('32 dark pieces, red first',s.turn===0 && s.board.filter(Boolean).length===32 && !s.board.some(p=>p?.light));
  check('Corner cannot wrap around',Game.moves(s,48).length===4 && !choices(s,48,47));
  check('Forward only',Game.moves(s,49).length===6 && !choices(s,49,50));
  const flip = play(s,49,40,'flip').next;
  check('Flip move changes face without changing source state',flip.board[40].light && !s.board[49].light && flip.turn===1);
  check('Blue advances down',choices(flip,9,18)==='step,flip');
  s = position({27:red(true),18:blue(false,true),19:blue(),20:red(false,true)});
  check('Only ordinary move can capture',choices(s,27,18)==='step' && !choices(s,27,19) && !choices(s,27,20));
  let rejected=false;
  try {play(s,27,18,'flip');} catch {rejected=true;}
  check('Engine rejects flip captures',rejected);
  check('Fat steps in eight directions',Game.moves(position({27:red()}),27).length===8);
  for (const side of [0,1]) for (const light of [false,true]) {
    s=position({27:red()});
    for (const n of [-9,-8,-7,-1,1,7,8,9]) s.board[27+n]={side,light,skinny:false};
    check('Eight leap directions over side '+side+', light='+light,Game.moves(s,27).filter(m=>m.kind==='leap').length===8);
  }
  s=position({43:red(),35:blue(),27:blue(false,true),18:red(),19:blue(),20:red(),26:blue(),28:red(),34:blue(),36:red()});
  const hit=play(s,43,27,'leap');
  check('Leap captures, flips eight neighbors, passes turn',hit.move.capture && hit.next.turn===1 &&
    hit.flipped.length===8 && hit.flipped.every(i=>hit.next.board[i].light) &&
    !hit.next.board[27].light && hit.next.board[27].side===0 && !hit.next.board[43]);
  s.board[27]=blue();
  check('Leap cannot capture same shade',!choices(s,43,27));
  s=position({0:red(true,true),9:blue(),17:blue(),25:blue(),50:red()},1);
  check('Safe pieces cannot be captured',!choices(s,9,0));
  s.board[9]=null;
  check('Impact skips safe pieces',play(s,25,9,'leap').next.board[0].light);
  check('Safe pieces cannot move',!Game.moves(position({0:red(true)}),0).length);
  check('Red third arrival',play(position({0:red(true),1:red(true),10:red(true),42:blue()}),10,2,'flip').next.result.reason==='goal');
  check('Blue third arrival',play(position({56:blue(true),57:blue(true),50:blue(true),42:red()},1),50,58).next.result.winner===1);
  check('Elimination',play(position({27:red(false,true),26:blue()}),27,26).next.result.reason==='clear');
  const end=play(position({27:red(),56:blue(true)}),27,26).next;
  check('No moves loses; game stops',end.result.reason==='blocked' && end.result.winner===0 && !Game.moves(end,26).length);
}
