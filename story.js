/* Going on, the band at the foot grows into the next page; going back, the top of the page shrinks into its card. */
const head=document.querySelector('header'),next=document.querySelector('.next');
const grows=e=>{head.style.viewTransitionName=e===head?'project':'none';next.style.viewTransitionName=e===next?'project':'none'};
next.addEventListener('click',()=>grows(next));
document.querySelectorAll('.bar a,footer a').forEach(a=>a.addEventListener('click',()=>grows(head)));

/* Text rises as it is reached. Without this script, or with reduced motion, it is simply there. */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&'IntersectionObserver'in window){
  document.documentElement.classList.add('js');
  document.querySelectorAll('.pb,.rows').forEach(l=>l.querySelectorAll('i').forEach((e,i)=>e.style.setProperty('--i',i)));
  const eye=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting||x.boundingClientRect.top<0){x.target.classList.add('in');eye.unobserve(x.target)}}),{rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('main h2,main section>div>*,.steps li,.list li').forEach(e=>{e.classList.add('r');eye.observe(e)});
}
