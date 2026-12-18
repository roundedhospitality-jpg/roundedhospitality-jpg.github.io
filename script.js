{
const menuButton=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav-links');
if(menuButton&&nav){menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')==='true';menuButton.setAttribute('aria-expanded',String(!open));nav.classList.toggle('is-open',!open)});nav.addEventListener('click',e=>{if(e.target.closest('a')){menuButton.setAttribute('aria-expanded','false');nav.classList.remove('is-open')}})}
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!calm&&'IntersectionObserver' in window){
  const items=[...document.querySelectorAll('[data-reveal]')];
  const vh=innerHeight;
  items.forEach(el=>{if(el.getBoundingClientRect().top>vh*0.92)el.classList.add('pre')});
  const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('pre');e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
  items.forEach(el=>io.observe(el));
  const par=[...document.querySelectorAll('[data-parallax]')];let ticking=false;
  const move=()=>{ticking=false;const h=innerHeight;par.forEach(el=>{const r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;const p=(r.top+r.height/2-h/2)/h;el.style.transform=`translateY(${(p*-36).toFixed(1)}px) scale(1.08)`})};
  addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(move)}},{passive:true});move();
}
}
