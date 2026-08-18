const animObs = new IntersectionObserver(e => {e.forEach(i => {if(i.isIntersecting) i.target.classList.add('visible')})},{threshold:.1});
document.querySelectorAll('[data-anim]').forEach(el => animObs.observe(el));

const panels = document.querySelectorAll('[data-parallax]');
const panelObs = new IntersectionObserver(e => {e.forEach(i => {i.target.classList.toggle('in-view',i.isIntersecting)})},{threshold:.25});
panels.forEach(p => panelObs.observe(p));

function imageParallax(){
  const vh = window.innerHeight;
  document.querySelectorAll('[data-img-parallax]').forEach(w => {
    const r = w.getBoundingClientRect();
    const p = Math.max(0,Math.min(1,(vh-r.top)/(vh+r.height)));
    w.querySelectorAll('img').forEach(img => {img.style.transform = `translateY(${(p-0.5)*-40}px)`});
  });
  panels.forEach(panel => {
    const r = panel.getBoundingClientRect();
    const p = 1-(r.top/vh);
    if(p > -0.5 && p < 2){
      const blob = panel.querySelector('.parallax-blob');
      if(blob) blob.style.transform = `translateY(${p*-30}px) scale(${1+Math.max(0,p)*0.06}) rotate(${p*2}deg)`;
    }
  });
}
window.addEventListener('scroll',()=>requestAnimationFrame(imageParallax),{passive:true});

const heroContent = document.querySelector('.hero-content');
const heroGlow = document.querySelector('.hero-glow');
function heroParallax(){
  const y = window.scrollY, vh = window.innerHeight;
  if(y < vh){
    const r = y/vh;
    if(heroContent){
      heroContent.style.transform = `translateY(${r*-60}px)`;
      heroContent.style.opacity = String(1-r*1.3);
    }
    if(heroGlow){
      heroGlow.style.transform = `translate(-50%,-50%) translateY(${r*60}px) scale(${1+r*0.4})`;
    }
  }
}
window.addEventListener('scroll',()=>requestAnimationFrame(heroParallax),{passive:true});

const header = document.getElementById('header');
const hero = document.getElementById('hero');
function updateHeader(){
  if(!header) return;
  const y = window.scrollY;
  header.classList.toggle('scrolled',y > 80);
  const hb = hero ? hero.offsetHeight : 0;
  const m = document.getElementById('material');
  const mt = m?m.offsetTop-100:Infinity, mb = m?m.offsetTop+m.offsetHeight:Infinity;
  const f = document.querySelector('.footer');
  const ft = f?f.offsetTop-100:Infinity;
  header.classList.toggle('on-light',!((y<hb-200)||(y>=mt&&y<mb)||(y>=ft)));
}
window.addEventListener('scroll',()=>requestAnimationFrame(updateHeader));
updateHeader();

document.querySelectorAll('.header-nav a').forEach(a=>{
  a.addEventListener('click',e=>{
    const h=a.getAttribute('href');if(!h || !h.startsWith('#'))return;
    e.preventDefault();const t=document.querySelector(h);if(t)t.scrollIntoView({behavior:'smooth',block:'start'});
  });
});

document.querySelectorAll('[data-scroll]').forEach(el=>{
  el.addEventListener('click',()=>{const t=document.querySelector(el.dataset.scroll);if(t)t.scrollIntoView({behavior:'smooth',block:'start'})});
});

const cursor=document.getElementById('cursor'),cursorText=document.getElementById('cursorText');
if(cursor){
  document.addEventListener('mousemove',e=>{cursor.style.transform=`translate3d(${e.clientX+16}px,${e.clientY-20}px,0)`});
  document.querySelectorAll('[data-cursor]').forEach(el=>{
    el.addEventListener('mouseenter',()=>{if(cursorText)cursorText.textContent=el.dataset.cursor||'';cursor.classList.add('active')});
    el.addEventListener('mouseleave',()=>cursor.classList.remove('active'));
  });
  if('ontouchstart' in window)cursor.style.display='none';
}

const dots=document.querySelectorAll('.bg-dot'),root=document.documentElement;
dots.forEach(dot=>{
  dot.addEventListener('click',()=>{
    dots.forEach(d=>d.classList.remove('active'));dot.classList.add('active');
    const dk=dot.dataset.theme==='dark';
    if(dk){root.style.setProperty('--bg','#1D1916');root.style.setProperty('--surface','#2C2722');root.style.setProperty('--elevated','#3A3330');root.style.setProperty('--ink','#FCF6EC');root.style.setProperty('--ink-60','rgba(252,246,236,.6)');root.style.setProperty('--ink-40','rgba(252,246,236,.4)');root.style.setProperty('--ink-20','rgba(252,246,236,.2)');root.style.setProperty('--ink-10','rgba(252,246,236,.1)');root.style.setProperty('--ink-06','rgba(252,246,236,.06)');}
    else{root.style.setProperty('--bg',dot.dataset.bg);root.style.setProperty('--surface',dot.dataset.surface);root.style.setProperty('--elevated',dot.dataset.elevated);root.style.setProperty('--ink','#2E2521');root.style.setProperty('--ink-60','rgba(46,37,33,.6)');root.style.setProperty('--ink-40','rgba(46,37,33,.4)');root.style.setProperty('--ink-20','rgba(46,37,33,.2)');root.style.setProperty('--ink-10','rgba(46,37,33,.1)');root.style.setProperty('--ink-06','rgba(46,37,33,.06)');}
    updateHeader();
  });
});
