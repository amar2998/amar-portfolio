(function(){
const root=document.documentElement;
document.getElementById('theme').addEventListener('click',()=>{
  const next=root.dataset.theme==='dark'?'light':'dark';
  root.dataset.theme=next;try{localStorage.setItem('theme',next)}catch(e){}
});
const menu=document.getElementById('menu'),burger=document.getElementById('burger');
burger.addEventListener('click',()=>{menu.classList.toggle('open');burger.classList.toggle('open')});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');burger.classList.remove('open')}));

const count=el=>{
  const end=+el.dataset.count,suf=el.dataset.suffix||'',t0=performance.now(),dur=1600;
  (function tick(t){const p=Math.min((t-t0)/dur,1),e=1-Math.pow(1-p,3);
    el.textContent=Math.round(end*e).toLocaleString()+suf;if(p<1)requestAnimationFrame(tick)})(t0);
};
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  e.target.classList.add('in');
  e.target.querySelectorAll('[data-count]').forEach(count);
  io.unobserve(e.target);
}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

const bar=document.getElementById('progress'),links=[...menu.querySelectorAll('a')],
secs=links.map(a=>document.querySelector(a.getAttribute('href')));
const onScroll=()=>{
  const h=root.scrollHeight-innerHeight;bar.style.width=(scrollY/h*100)+'%';
  let cur=-1;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.4)cur=i});
  links.forEach((a,i)=>a.classList.toggle('active',i===cur));
};
addEventListener('scroll',onScroll,{passive:true});onScroll();

if(matchMedia('(hover:hover)').matches){
  document.querySelectorAll('.tilt').forEach(c=>{
    c.addEventListener('mousemove',e=>{
      if(!c.classList.contains('in'))return;
      const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
      c.style.setProperty('--mx',x+'px');c.style.setProperty('--my',y+'px');
      c.style.transform=`perspective(900px) rotateX(${(.5-y/r.height)*6}deg) rotateY(${(x/r.width-.5)*6}deg) translateY(-4px)`;
    });
    c.addEventListener('mouseleave',()=>c.style.transform='');
  });
}
document.getElementById('year').textContent=new Date().getFullYear();
})();
