const Effects = (() => {
  let audio, enabled = true;
  function unlock() {
    if (!enabled || !window.AudioContext) return;
    try {
      audio ||= new AudioContext();
      if (audio.state==='suspended') audio.resume().catch(()=>{});
    } catch { audio = null; }
  }
  // Short inharmonic transients for hard plastic against wood.
  function tick(pitch=1, strength=1) {
    if (!audio || !enabled) return;
    const now = audio.currentTime;
    [470,1290,3160].forEach((hz,i)=>{
      const tone = audio.createOscillator(), gain = audio.createGain();
      tone.frequency.value = hz*pitch;
      gain.gain.setValueAtTime(Timing.volume*strength/(i+1),now);
      gain.gain.exponentialRampToValueAtTime(.0001,now+.066-i*.013);
      tone.connect(gain).connect(audio.destination);
      tone.start(now);
      tone.stop(now+.08);
    });
  }
  function animate(el,frames,duration,delay=0) {
    return el.animate(frames,{duration,delay,fill:'forwards',easing:'linear'}).finished;
  }
  async function run(cells,{move,flipped}) {
    const {from,to,kind,capture} = move;
    const source = cells[from], dest = cells[to], tile = source.firstChild;
    const leap = kind==='leap', flip = kind==='flip';
    if (!tile.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      tick(leap?.56:1); return;
    }
    source.style.zIndex = 5;
    const length = leap ? Timing.leap : capture ? Timing.hop : flip ? Timing.flip : Timing.slide;
    const height = leap ? 2.28 : capture ? .54 : flip ? .18 : 0;
    const x = dest.offsetLeft-source.offsetLeft, y = dest.offsetTop-source.offsetTop;
    const frames = Array.from({length:41},(_,i)=>{
      const t=i/40, u=t*t*(3-2*t), h=4*t*(1-t)*height;
      const lift=h*source.offsetHeight;
      return {
        transform:'translate('+x*u+'px,'+(y*u-lift)+'px) scale('+(1+h*.19)+') rotateY('+(flip?180*u:0)+'deg)',
        filter:'drop-shadow(0 '+lift*.76+'px '+lift*.13+'px rgba(35,15,0,'+(h?.24:0)+'))'
      };
    });
    tick(1.6,.32);
    if (capture) animate(dest.firstChild,[{opacity:1},{opacity:0,transform:'scale(.45)'}],length*.22,length*.78);
    if (flip) setTimeout(()=>tile.classList.toggle('light'),length/2);
    await animate(tile,frames,length);
    tick(leap?.46:capture?.81:1.13,leap?1.8:1);
    if (!leap) return;
    setTimeout(()=>tick(.74,.6),55);
    const impact = animate(document.querySelector('.frame'),[0,5,-3,2,-1,0].map(n=>({
      transform:'rotateX(16deg) translateY('+n+'px)'
    })),215);
    await Promise.all([impact,...flipped.map(async (i,k)=>{
      const neighbor = cells[i].firstChild, delay = k*15;
      setTimeout(()=>neighbor.classList.toggle('light'),delay+Timing.ripple*.5);
      await animate(neighbor,[
        'none','translateX(-6%) rotate(-6deg)','translateX(6%) rotate(5deg)',
        'translateY(-23%) rotateY(90deg)','translateY(-14%) rotateY(150deg)',
        'translateY(3%) rotateY(180deg)','rotateY(180deg)'
      ].map(transform=>({transform})),Timing.ripple,delay);
      tick(1+k*.09,.34);
    })]);
  }
  return {run,unlock,toggle(){enabled=!enabled;unlock();tick();},get sound(){return enabled;}};
})();
