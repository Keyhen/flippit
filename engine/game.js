// Squares 0..63 run from a8 to h1. Red moves toward row zero.
const Game = (() => {
  const row = i => Math.floor(i / 8);
  const square = (x,y) => x>=0 && x<8 && y>=0 && y<8 ? y*8+x : -1;
  const far = (i,p) => p.skinny && row(i) === (p.side ? 7 : 0);
  function start() {
    const board = Array.from({length:64}, (_,i) => {
      const r = row(i);
      return r>=2 && r<=5 ? null :
        {side:r<2 ? 1 : 0, skinny:r===1 || r===6, light:Rules.startLight};
    });
    return {board,turn:Rules.first};
  }
  function moves(state,from) {
    const {board,turn,result} = state;
    const p = board[from], list = [];
    if (result || !p || p.side!==turn || far(from,p)) return list;
    function offer(to,kind) {
      if (to<0) return;
      const q = board[to];
      if (q && (q.side===turn || far(to,q) || q.light===p.light)) return;
      list.push({from,to,kind,capture:!!q});
      if (p.skinny && !q) list.push({from,to,kind:'flip',capture:false});
    }
    for (let dy=-1;dy<=1;dy++) for (let dx=-1;dx<=1;dx++) {
      if (!dx && !dy) continue;
      if (p.skinny && dy!==(turn ? 1 : -1)) continue;
      const at = n => square(from%8+n*dx,row(from)+n*dy);
      offer(at(1),'step');
      if (!p.skinny && board[at(1)]) offer(at(2),'leap');
    }
    return list;
  }
  const score = (board,side) => board.filter((p,i)=>p && p.side===side && far(i,p)).length;
  function play(state,action) {
    const move = moves(state,action.from).find(m=>m.to===action.to && m.kind===action.kind);
    if (!move) throw Error('Illegal move');
    const {from,to,kind} = move, board = state.board.slice(), flipped = [];
    const piece = {...board[from]};
    board[from] = null;
    if (kind==='flip') piece.light = !piece.light;
    board[to] = piece;
    if (kind==='leap') board.forEach((p,i)=>{
      if (!p || i===to || far(i,p)) return;
      if (Math.max(Math.abs(row(i)-row(to)),Math.abs(i%8-to%8))===1) {
        board[i] = {...p,light:!p.light};
        flipped.push(i);
      }
    });
    const next = {board,turn:1-state.turn};
    const reason = score(board,state.turn)>=Rules.goal ? 'goal'
      : !board.some(p=>p && p.side===next.turn) ? 'clear'
      : !board.some((_,i)=>moves(next,i).length) ? 'blocked' : null;
    if (reason) next.result = {winner:state.turn,reason};
    return {next,flipped,move};
  }
  return {start,moves,play,far,score};
})();
