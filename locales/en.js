const Lang = {
  title:'Flippit', teams:['Red','Blue'], turn:'to move', won:'wins',
  menu:'Menu', rules:'Rulebook', close:'Close', restart:'New game',
  confirm:'Start over?', reset:'This will replace the current game.', cancel:'Keep playing',
  sound:['Sound off','Sound on'], home:'Back to Keyhen', resume:'Resume',
  again:'Play again', score:'Safe', board:'Game board', empty:'Empty',
  skinny:'skinny', fat:'fat', dark:'dark', light:'light', safe:'safe',
  select:'Select a piece to move.', stuck:'No moves for this piece. Choose another.',
  target:'Choose a highlighted square.', step:'Move', flip:'Flip', set:'Set',
  split:'Flip to change shade. Set to keep it.',
  capture:'Capture', leap:'Leap', leapCapture:'Leap and capture',
  goal:'Three skinny pieces reached safety.', clear:'All opposing pieces were captured.',
  blocked:'Your opponent has no legal moves.',
  book:[
    ['Win the game','Get {goal} skinny pieces to the opposite back row, capture every opposing piece, or leave your opponent with no legal move.'],
    ['Take turns','Red starts at the bottom and moves up. Blue moves down. All pieces start dark. Select a piece, then a highlighted square. Take one move per turn.'],
    ['Skinny pieces','Move one square forward, straight or diagonally. On an empty target, tap Flip (upper left) to turn over or Set (lower right) to keep your shade. A flip move cannot capture.'],
    ['Fat pieces','Move one square in any direction, or leap over one adjacent piece of either color or shade to the next square in the same direction. No chained leaps.'],
    ['Capture','Land on an opponent of the opposite shade, dark on light or light on dark. A step or leap can capture. The jumped piece stays put.'],
    ['Leap impact','After landing, flip every neighboring piece, including diagonals, either team and the jumped piece. The leaper keeps its shade.'],
    ['Safety','A skinny piece on the far row stays there. It cannot move, flip or be captured.']
  ]
};
