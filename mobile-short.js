'use strict';
(()=>{
const mobile=matchMedia('(max-width:700px)');
function disclosure(elements,label,id){
 if(!elements.length)return;
 const wrapper=document.createElement('div');wrapper.className='mobile-disclosure';
 const button=document.createElement('button');button.type='button';button.className='mobile-disclosure-toggle';button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls',id);button.innerHTML='<span>'+label+'</span><span class="disclosure-symbol" aria-hidden="true">+</span>';
 const content=document.createElement('div');content.id=id;content.className='mobile-disclosure-content';elements[0].before(wrapper);wrapper.append(button,content);elements.forEach(el=>content.append(el));
 const sync=()=>{content.inert=mobile.matches&&button.getAttribute('aria-expanded')!=='true';};
 button.addEventListener('click',()=>{const open=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(open));wrapper.classList.toggle('is-open',open);button.querySelector('.disclosure-symbol').textContent=open?'−':'+';sync();});mobile.addEventListener('change',sync);sync();
}
disclosure([...document.querySelectorAll('.build-process,.production-example')],'Як виготовляємо кузови · приклад роботи','production-more');
disclosure([...document.querySelectorAll('.service-list')],'Що входить у ремонт і переобладнання','service-more');
disclosure([...document.querySelectorAll('.restoration-case')],'Ремонт у деталях · до та після','repair-more');
disclosure([...document.querySelectorAll('#location>.wrap')],'Показати на мапі','location-more');
const grid=document.querySelector('#products');if(!grid)return;
const more=document.createElement('button');more.type='button';more.className='mobile-catalog-more';more.setAttribute('aria-controls','products');more.setAttribute('aria-expanded','false');grid.after(more);let expanded=false;
function sync(){const all=document.querySelector('[data-filter="all"]').getAttribute('aria-pressed')==='true'&&!document.querySelector('.search input').value.trim();const total=grid.children.length;const limited=mobile.matches&&all&&!expanded&&total>2;grid.classList.toggle('mobile-limited',limited);more.hidden=!mobile.matches||!all||total<=2;more.setAttribute('aria-expanded',String(expanded));more.textContent=expanded?'Згорнути каталог':'Показати всю техніку · '+total+' моделей';document.querySelector('#result-count').textContent='Показано: '+(limited?2:total)+' із 6';}
more.addEventListener('click',()=>{expanded=!expanded;sync();if(!expanded)document.querySelector('#catalog').scrollIntoView({behavior:'instant',block:'start'});});
new MutationObserver(()=>{expanded=false;sync();}).observe(grid,{childList:true});mobile.addEventListener('change',sync);sync();
})();
