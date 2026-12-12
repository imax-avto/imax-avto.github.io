'use strict';
(()=>{const nav=document.querySelector('#main-nav'),menu=document.querySelector('.menu-toggle');if(!nav||!menu)return;function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Закрити меню':'Відкрити меню');}menu.addEventListener('click',()=>toggle(!nav.classList.contains('open')));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>toggle(false)));document.addEventListener('click',e=>{if(!e.target.closest('.header'))toggle(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});matchMedia('(min-width:701px)').addEventListener('change',()=>toggle(false));const file=location.pathname.split('/').pop()||'index.html';
const page = file.endsWith('.html') ? file : file + '.html';
const model = document.querySelector('.breadcrumbs a[href="tekhnika.html"]');
const active = model ? 'tekhnika.html' : page === 'pereobladnannia.html' ? 'remont-avtobusiv.html' : page;
nav.querySelectorAll('a').forEach(a=>{if(a.getAttribute('href')===active)a.setAttribute('aria-current','page')});})();
// Keep previously shared one-page bookmarks useful.
(()=>{const file=location.pathname.split('/').pop();if(file&&file!=='index.html')return;const target={'#catalog':'tekhnika.html','#production':'vyrobnytstvo-kuzoviv.html','#service':'remont-avtobusiv.html','#location':'index.html#contacts'}[location.hash];if(target)location.replace(target)})();

// On touchscreens, reveal each result once without intercepting the link.
(() => {
  const previews = document.querySelectorAll('.work-preview');
  if (!previews.length || !('IntersectionObserver' in window) ||
      !matchMedia('(hover: none) and (prefers-reduced-motion: no-preference)').matches) return;
  const threshold = .5;
  const observer = new IntersectionObserver(entries => {
    for (const {target, intersectionRatio} of entries) {
      if (intersectionRatio < threshold) continue;
      observer.unobserve(target);
      Promise.all([...target.querySelectorAll('img')].map(img => img.decode()))
        .then(() => target.classList.replace('is-waiting', 'is-revealed'))
        .catch(() => target.classList.remove('is-waiting'));
    }
  }, {threshold});
  previews.forEach(preview => {
    preview.classList.add('is-waiting');
    observer.observe(preview);
  });
})();
