const $ = id => document.getElementById(id);
const dialog = document.querySelector('dialog');
const L = Lang;
let state = Game.start(), selected = null, busy = false;
const cells = [];
document.title = document.querySelector('h1').textContent = L.title;
$('board').ariaLabel = L.board;
for (const [id,label] of [['book',L.rules],['menu',L.menu],['close',L.close]]) {
  $(id).ariaLabel = $(id).title = label;
}
function makeCell(i,split=false) {
  const cell = document.createElement(split?'div':'button');
  cell.className = 'cell'+((i%8+Math.floor(i/8))%2?' alt':'');
  cell.style.backgroundPosition = (i%8)*-93+'px '+Math.floor(i/8)*-85+'px';
  if (!split) cell.onclick = ()=>select(i);
  return cell;
}
for (let i=0;i<64;i++) {
  const cell = makeCell(i);
  cells.push(cell);
  $('board').append(cell);
}
// Separate clipped buttons keep each triangle independently tappable and focusable.
function addChoice(cell,move,square) {
  const flip=move.kind==='flip';
  const button=document.createElement('button');
  button.className=flip?'flip':'set';
  button.ariaLabel=square+' '+(flip?L.flip:L.set);
  const icon=flip?'<path d="M4 11a8 8 0 0 1 14-4l2 3m0-6v6h-6M20 13a8 8 0 0 1-14 4l-2-3m0 6v-6h6"/>':'<circle cx="12" cy="12" r="8"/>';
  button.innerHTML='<span><svg aria-hidden="true" viewBox="0 0 24 24">'+icon+'</svg></span>';
  button.firstChild.append(flip?L.flip:L.set);
  button.onclick=()=>{if (!busy) {Effects.unlock();commit(move);}};
  cell.append(button);
}
function draw() {
  const moves = Game.moves(state,selected);
  cells.forEach((cell,i)=>{
    const p = state.board[i], options = moves.filter(m=>m.to===i), action=options[0];
    const split=options.length===2;
    if (split !== (cell.tagName==='DIV')) {
      const replacement=makeCell(i,split);
      cell.replaceWith(replacement);
      cells[i]=cell=replacement;
    }
    cell.replaceChildren();
    cell.style.zIndex = '';
    cell.classList.toggle('selected',selected===i);
    cell.classList.toggle('legal',!!action);
    cell.classList.toggle('jump',action?.kind==='leap');
    cell.classList.toggle('capture',!!action?.capture);
    let label = 'abcdefgh'[i%8]+(8-Math.floor(i/8))+' ';
    if (split) {
      cell.classList.add('split');
      for (const option of options) addChoice(cell,option,label);
      return;
    }
    if (p) {
      const tile = document.createElement('span');
      tile.className = ['tile',p.side?'blue':'red',p.skinny?'skinny':'fat',
        p.light?'light':'dark',Game.far(i,p)?'safe':''].join(' ');
      cell.append(tile);
      label += [L.teams[p.side],p.light?L.light:L.dark,p.skinny?L.skinny:L.fat,Game.far(i,p)?L.safe:''].join(' ');
    } else label += L.empty;
    if (action) label+=' '+(action.capture?(action.kind==='leap'?L.leapCapture:L.capture):L[action.kind]);
    cell.ariaLabel = cell.title = label;
  });
  $('scores').replaceChildren();
  L.teams.forEach((name,side)=>{
    const team = document.createElement('div'), score = Game.score(state.board,side);
    team.className='team';
    const title = document.createElement('b');
    title.textContent=name;
    team.append(title);
    team.title = L.score+': '+score+'/'+Rules.goal;
    team.setAttribute('aria-label',name+' '+team.title);
    for (let i=0;i<Rules.goal;i++) {
      const pip = document.createElement('i');
      if (i<score) pip.className='filled';
      team.append(pip);
    }
    $('scores').append(team);
  });
  const side = state.result?.winner ?? state.turn;
  $('turn').textContent=L.teams[side]+' '+(state.result?L.won:L.turn);
  $('turn').style.color=side?'var(--blue)':'var(--red)';
  $('hint').textContent=state.result?L[state.result.reason]:selected===null?L.select:
    moves.some(m=>m.kind==='flip')?L.split:moves.length?L.target:L.stuck;
}
function panel(title,paragraphs,buttons) {
  $('heading').textContent=title;
  $('content').replaceChildren();
  for (const [heading,body] of paragraphs) {
    const p=document.createElement('p'), b=document.createElement('b');
    b.textContent=heading;
    p.append(b,' '+body.replace('{goal}',Rules.goal));
    $('content').append(p);
  }
  for (const [label,fn] of buttons) {
    const b=document.createElement('button');
    b.textContent=label;
    b.onclick=()=>{dialog.close();fn?.();};
    $('content').append(b);
  }
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
}
function restart() {
  state=Game.start();selected=null;draw();
}
function book() {panel(L.rules,L.book,[[L.close]]);}
function menu() {
  panel(L.menu,[],[
    [L.resume],[L.rules,book],
    [L.sound[Number(Effects.sound)],()=>{Effects.toggle();menu();}],
    [L.restart,()=>panel(L.confirm,[['',L.reset]],[[L.cancel],[L.restart,restart]])]
  ]);
  const home=document.createElement('a');
  home.href=location.protocol==='file:'?'../keyhen.github.io/index.html':'../';
  home.textContent=L.home;
  $('content').append(home);
}
async function commit(action) {
  const outcome=Game.play(state,action);
  busy=true;
  $('book').disabled=$('menu').disabled=true;
  cells.forEach(c=>c.classList.remove('selected','legal'));
  try {await Effects.run(cells,outcome);}
  finally {
    state=outcome.next;selected=null;busy=false;
    $('book').disabled=$('menu').disabled=false;
    draw();
    if (state.result) panel($('turn').textContent,[['',L[state.result.reason]]],[[L.again,restart],[L.close]]);
  }
}
function select(i) {
  if (busy || state.result) return;
  Effects.unlock();
  const options=Game.moves(state,selected).filter(m=>m.to===i);
  if (options.length) return commit(options[0]);
  selected=state.board[i]?.side===state.turn && selected!==i ? i : null;
  draw();
}
$('close').onclick=()=>dialog.close();
$('book').onclick=book;
$('menu').onclick=menu;
document.addEventListener('keydown',e=>{
  if (e.key==='Escape' && !busy && !dialog.open) {selected=null;draw();}
});
draw();
