'use strict';
(()=>{const nav=document.querySelector('#main-nav'),menu=document.querySelector('.menu-toggle');if(!nav||!menu)return;function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Закрити меню':'Відкрити меню');}menu.addEventListener('click',()=>toggle(!nav.classList.contains('open')));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>toggle(false)));document.addEventListener('click',e=>{if(!e.target.closest('.header'))toggle(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});matchMedia('(min-width:701px)').addEventListener('change',()=>toggle(false));const file=location.pathname.split('/').pop()||'index.html';
const page = file.endsWith('.html') ? file : file + '.html';
const model = document.querySelector('.breadcrumbs a[href="tekhnika.html"]');
const active = model ? 'tekhnika.html' : page === 'pereobladnannia.html' ? 'remont-avtobusiv.html' : page;
nav.querySelectorAll('a').forEach(a=>{if(a.getAttribute('href')===active)a.setAttribute('aria-current','page')});})();
// Keep previously shared one-page bookmarks useful.
(()=>{const file=location.pathname.split('/').pop();if(file&&file!=='index.html')return;const target={'#catalog':'tekhnika.html','#production':'vyrobnytstvo-kuzoviv.html','#service':'remont-avtobusiv.html','#location':'index.html#contacts'}[location.hash];if(target)location.replace(target)})();
