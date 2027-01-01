// Shared game shell. The game supplies its own title, status and controls.
(() => {
  const bar = document.querySelector('header[data-keyhen]');
  if (!bar || bar.querySelector('.kh-home')) return;
  const root = location.protocol === 'file:' ? '../keyhen.github.io/index.html' : '../';
  const home = document.createElement('a');
  home.href = root;
  home.className = 'kh-home';
  home.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9"/></svg>';
  const site = document.createElement('div');
  site.className = 'kh-site';
  site.innerHTML = '<button type="button" aria-controls="kh-links" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button><nav id="kh-links" hidden></nav>';
  const toggle = site.firstChild, links = site.lastChild;
  bar.prepend(home);
  bar.append(site);
  function translate() {
    const es = document.documentElement.lang.startsWith('es');
    home.title = es ? 'Inicio de Keyhen' : 'Keyhen home';
    home.setAttribute('aria-label',home.title);
    toggle.title = es ? 'Menú de Keyhen' : 'Keyhen menu';
    toggle.setAttribute('aria-label',toggle.title);
    links.setAttribute('aria-label','Keyhen');
    bar.querySelector('.kh-tools')?.setAttribute('aria-label',es?'Controles del juego':'Game controls');
    links.replaceChildren();
    for (const [text,href] of [
      [es?'Todos los juegos':'All games',root+'#games'],
      [es?'Acerca de Keyhen':'About Keyhen',root+'#about'],
      ['GitHub','https://github.com/Keyhen']
    ]) {
      const link = document.createElement('a');
      link.href = href;
      link.textContent = text;
      links.append(link);
    }
  }
  translate();
  new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  function open(value) {
    links.hidden = !value;
    toggle.setAttribute('aria-expanded',String(value));
  }
  toggle.onclick = () => open(links.hidden);
  document.addEventListener('keydown',e=>{
    if (e.key==='Escape' && !links.hidden) {
      e.preventDefault();
      e.stopPropagation();
      open(false);
      toggle.focus();
    }
  },true);
  for (const event of ['pointerdown','focusin']) document.addEventListener(event,e=>{
    if (!links.hidden && !site.contains(e.target)) open(false);
  });
  links.onclick=()=>open(false);
})();
