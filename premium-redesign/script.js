const revealables = document.querySelectorAll('.dish');
const io = new IntersectionObserver((entries)=>{
  entries.forEach((entry)=>{ if(entry.isIntersecting){ entry.target.classList.add('revealed'); io.unobserve(entry.target); }});
},{threshold:.18});
revealables.forEach((el,i)=>{ el.style.transitionDelay = `${i * 90}ms`; io.observe(el); });

const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav.style.transform = window.scrollY > 40 ? 'scale(.985)' : 'scale(1)';
});
