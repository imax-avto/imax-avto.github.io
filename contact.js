'use strict';
if(location.hostname.endsWith('.netlify.app'))document.documentElement.classList.add('netlify-demo');
(()=>{let modal,trigger;const mobile=()=>navigator.userAgentData?.mobile===true||/Android|iPhone|iPod|Mobile/i.test(navigator.userAgent);
document.addEventListener('click',event=>{const link=event.target.closest('a[href^="tel:"]');if(!link||link.hasAttribute('data-native-call')||mobile()||/^\+?[\d\s()–-]+$/.test(link.textContent.trim()))return;event.preventDefault();trigger=link;const phone=link.getAttribute('href').slice(4);if(!modal){modal=document.createElement('dialog');modal.className='contact-dialog';modal.setAttribute('aria-labelledby','manager-dialog-title');modal.innerHTML='<button type="button" class="contact-close" aria-label="Закрити">×</button><p class="eyebrow">АЙМАКС-АВТО</p><h2 id="manager-dialog-title" tabindex="-1" autofocus>Зв’язок із менеджером</h2><p>Допоможемо підібрати техніку, замовити кузов або обговорити ремонт.</p><a class="manager-number" data-native-call></a><a class="button manager-call" data-native-call>Зателефонувати менеджеру</a><button type="button" class="copy-manager">Скопіювати номер</button><p class="copy-status" role="status"></p>';document.body.append(modal);modal.querySelector('.contact-close').addEventListener('click',()=>modal.close());modal.addEventListener('close',()=>trigger?.focus());modal.addEventListener('click',e=>{if(e.target!==modal)return;const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();});modal.querySelector('.copy-manager').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(modal.dataset.phone);modal.querySelector('.copy-status').textContent='Номер скопійовано';}catch{modal.querySelector('.copy-status').textContent='Виділіть і скопіюйте номер вище.';}});}modal.dataset.phone=phone;modal.querySelector('.manager-number').textContent=phone==='+380930197637'?'+380 93 019 76 37':'+380 67 470 15 95';modal.querySelectorAll('[data-native-call]').forEach(a=>a.href='tel:'+phone);modal.querySelector('.copy-status').textContent='';if(!modal.open)modal.showModal();});})();

// Карта Google завантажується лише після натискання — до того сайт нічого не передає Google.
document.querySelectorAll('.map-placeholder').forEach(box=>{
  box.querySelector('button').addEventListener('click',()=>{
    const f=document.createElement('iframe');
    f.title=box.dataset.mapTitle;f.src=box.dataset.mapSrc;f.allowFullscreen=true;
    f.referrerPolicy='no-referrer-when-downgrade';
    box.replaceWith(f);f.focus?.();
  });
});
