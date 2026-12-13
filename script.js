const links=[...document.querySelectorAll('nav a')];
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.hash==='#'+e.target.id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}),{rootMargin:'-50% 0px -50% 0px'});
document.querySelectorAll('section').forEach(s=>seen.observe(s));
const reveal=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');reveal.unobserve(e.target)}}),{threshold:.3});
document.querySelectorAll('section').forEach(s=>reveal.observe(s));
const box=document.body.appendChild(document.createElement('dialog'));
const big=box.appendChild(new Image());
box.addEventListener('click',()=>box.close());
document.querySelectorAll('.work').forEach(w=>{
  w.tabIndex=0;w.setAttribute('role','button');
  const open=()=>{big.src=w.src;big.alt=w.alt;box.showModal()};
  w.addEventListener('click',open);
  w.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});
});