const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
menu?.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}})
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

const counter=document.querySelector('[data-count]');let counted=false;
const counterObserver=new IntersectionObserver(entries=>{
 if(!entries[0].isIntersecting||counted||!counter)return;
 counted=true;const target=Number(counter.dataset.count),start=performance.now(),duration=1500;
 const tick=now=>{const p=Math.min((now-start)/duration,1),e=1-Math.pow(1-p,4);counter.textContent=Math.floor(target*e);if(p<1)requestAnimationFrame(tick);else counter.textContent=target};
 requestAnimationFrame(tick);
},{threshold:.5});
if(counter)counterObserver.observe(counter);

const cursor=document.querySelector('.gold-cursor');
window.addEventListener('pointermove',e=>{if(!cursor)return;cursor.style.left=e.clientX+'px';cursor.style.top=e.clientY+'px';cursor.style.opacity='.8'});
window.addEventListener('pointerleave',()=>cursor&&(cursor.style.opacity='0'));

document.querySelector('#contactForm')?.addEventListener('submit',e=>{
  e.preventDefault();
  const form=e.currentTarget;
  const name=form.elements.name?.value.trim()||'';
  const company=form.elements.company?.value.trim()||'Not provided';
  const email=form.elements.email?.value.trim()||'';
  const requirement=form.elements.message?.value.trim()||'';
  const message=`Hi there, I am interested in your product.

Name: ${name}
Company: ${company}
Email: ${email}
Requirement: ${requirement}`;
  window.open(`https://wa.me/919837233939?text=${encodeURIComponent(message)}`,'_blank','noopener');
});
