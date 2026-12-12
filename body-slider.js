'use strict';
(()=>{const root=document.querySelector('.body-showcase');if(!root)return;
const tabs=[...root.querySelectorAll('[data-body-tab]')],panels=[...root.querySelectorAll('[role=tabpanel]')],images=panels.map(p=>p.querySelector('img'));let requested=0,sequence=0;
function ready(img){
  img.loading='eager';
  if(img.complete && !img.naturalWidth)img.src=img.getAttribute('src');
  return img.decode().then(()=>true,()=>false);
}
const error=document.createElement('p');
error.className='body-photo-error';
error.setAttribute('role','status');
root.querySelector('.body-tabs').after(error);
const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){images.forEach(ready);observer.disconnect();}},{rootMargin:'900px'});observer.observe(root);
async function show(index,focus=false){requested=(index+tabs.length)%tabs.length;const target=requested,token=++sequence;root.setAttribute('aria-busy','true');
error.textContent='';
const loaded=await ready(images[target]);
if(token!==sequence)return;
if(!loaded){
  requested=panels.findIndex(panel=>!panel.hidden);
  root.setAttribute('aria-busy','false');
  error.textContent='Фото не завантажилося. Виберіть цей кузов ще раз.';
  return;
}
tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===target));tab.tabIndex=i===target?0:-1;panels[i].hidden=i!==target;});document.querySelector('#body-slide-status').textContent=(target+1)+' / '+tabs.length;root.setAttribute('aria-busy','false');
const bodyField = document.querySelector('.contact-request input[name="model"]');
if (bodyField && (!bodyField.value.trim() || bodyField.value === bodyField.dataset.selection)) {
  bodyField.value = panels[target].querySelector('h3').textContent.trim();
  bodyField.dataset.selection = bodyField.value;
}
if(focus)tabs[target].focus({preventScroll:true});}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>show(i));tab.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();show(e.key==='Home'?0:e.key==='End'?tabs.length-1:requested+(e.key==='ArrowRight'?1:-1),true);});});
root.querySelector('[data-body-prev]').addEventListener('click',()=>show(requested-1));root.querySelector('[data-body-next]').addEventListener('click',()=>show(requested+1));let touch=null;root.querySelector('.body-slides').addEventListener('touchstart',e=>{touch={x:e.changedTouches[0].clientX,y:e.changedTouches[0].clientY};},{passive:true});root.querySelector('.body-slides').addEventListener('touchend',e=>{if(!touch)return;const dx=e.changedTouches[0].clientX-touch.x,dy=e.changedTouches[0].clientY-touch.y;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.5)show(requested+(dx<0?1:-1));touch=null;},{passive:true});})();
