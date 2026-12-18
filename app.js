'use strict';
const dialog = document.querySelector('#game-details');
let opener = null, closing = false;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
function openDetails(event) {
  if (dialog.open) return;
  opener = event.currentTarget;
  closing = false;
  dialog.classList.remove('closing');
  document.body.classList.add('modal-open');
  dialog.showModal();
  dialog.scrollTop = 0;
  dialog.querySelector('.close').focus({preventScroll:true});
}
function closeDetails() {
  if (!dialog.open || closing) return;
  closing = true;
  if (reduced.matches) { dialog.close(); return; }
  dialog.classList.add('closing');
  let done = false;
  const finish = () => { if(done) return; done = true; dialog.removeEventListener('animationend',onEnd); if(dialog.open) dialog.close(); };
  const onEnd = e => { if(e.target === dialog) finish(); };
  dialog.addEventListener('animationend',onEnd);
  setTimeout(finish,230);
}
document.querySelectorAll('.details').forEach(b=>b.addEventListener('click',openDetails));
dialog.querySelector('.close').addEventListener('click',closeDetails);
dialog.addEventListener('cancel',e=>{e.preventDefault();closeDetails();});
dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDetails();});
dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');dialog.classList.remove('closing');closing=false;opener?.focus({preventScroll:true});});
const sections=[...document.querySelectorAll('main>section[id]')];
const navLinks=[...document.querySelectorAll('nav a')];
let ticking=false;
function syncNav(){const top=document.querySelector('.top').offsetHeight+70;let active=sections[0];for(const s of sections)if(s.getBoundingClientRect().top<=top)active=s;if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4&&window.scrollY>0)active=sections.at(-1);for(const l of navLinks){if(l.hash==='#'+active.id)l.setAttribute('aria-current','location');else l.removeAttribute('aria-current');}ticking=false;}
window.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(syncNav);}}, {passive:true});window.addEventListener('resize',syncNav);syncNav();
