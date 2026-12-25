'use strict';
// Форма «Запит ціни». Заявки надходять на пошту менеджера через FormSubmit.
(function(){
  const ENDPOINT='https://formsubmit.co/ajax/imax1avto@gmail.com';
  const PHONE='+380 67 470 15 95';
  let counter=0;
  function build(box){
    const id='rf'+(++counter);
    const model=box.dataset.model||'';
    const title=box.dataset.title||'Запит ціни';
    const lead=box.dataset.lead||'Залиште номер — менеджер передзвонить і назве ціну та терміни.';
    const comment=box.dataset.comment||'Яка комплектація вас цікавить? Що хочете уточнити?';
    const modelLabel=box.dataset.modelLabel||'Модель або завдання';
    const ph=(box.dataset.placeholder||'Наприклад, ISUZU NQR90 з фургоном').replace(/"/g,'&quot;');
    box.classList.add('request-form');
    box.innerHTML=`<form novalidate>
      <h3>${title}</h3><p class="rf-lead">${lead}</p>
      <div class="rf-grid">
        <label for="${id}-name">Ім’я<input id="${id}-name" name="name" autocomplete="name" placeholder="Як до вас звертатися" required></label>
        <label for="${id}-phone">Телефон<input id="${id}-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="+380 __ ___ __ __" required></label>
      </div>
      <label for="${id}-model">${modelLabel}<input id="${id}-model" name="model" value="${model.replace(/"/g,'&quot;')}" placeholder="${ph}"></label>
      <label for="${id}-msg"><span>Коментар <em>(необов’язково)</em></span><textarea id="${id}-msg" name="message" rows="2" placeholder="${comment}"></textarea></label>
      <input type="text" name="_honey" class="rf-honey" tabindex="-1" autocomplete="off" aria-hidden="true">
      <button class="button dark" type="submit">Надіслати запит</button>
      <p class="rf-note">Відповімо в робочий час: Пн–Пт 09:00–20:00, Сб 09:00–18:00.</p>
      <p class="rf-note">Ім’я та телефон використовуємо лише для відповіді на ваш запит. Детальніше — у <a href="polityka-konfidentsiinosti.html">Політиці конфіденційності</a>.</p>
      <div class="rf-messengers"><span>Зручніше написати?</span><div data-messengers></div></div>
      <p id="${id}-status" class="rf-status" role="status" aria-live="polite"></p>
    </form>`;
    window.renderMessengers?.(box);
    const form=box.querySelector('form');
    const status=form.querySelector('.rf-status');
    const btn=form.querySelector('button');
    function invalid(field,message){
      status.className='rf-status error';
      status.textContent=message;
      const input=form.elements.namedItem(field);
      input.setAttribute('aria-invalid','true');
      input.setAttribute('aria-describedby',status.id);
      input.focus();
    }
    form.addEventListener('input',e=>{
      if(!e.target.hasAttribute('aria-invalid'))return;
      e.target.removeAttribute('aria-invalid');
      e.target.removeAttribute('aria-describedby');
      status.textContent='';
    });
    form.addEventListener('submit',async e=>{
      e.preventDefault();
      const f=new FormData(form);
      const name=(f.get('name')||'').trim(), phone=(f.get('phone')||'').trim();
      if(f.get('_honey')||btn.disabled)return;
      if(!name)return invalid('name','Вкажіть, будь ласка, ім’я.');
      const digits=phone.replace(/\D/g,'');
      if(digits.length<9 || digits.length>15 || !/^\+?[0-9\s().–-]+$/.test(phone))return invalid('phone','Перевірте номер телефону.');
      btn.disabled=true;btn.textContent='Надсилаємо…';status.className='rf-status';status.textContent='';
      const modelValue=(f.get('model')||'').trim();
      const controller=new AbortController();
      const timeout=setTimeout(()=>controller.abort(),15000);
      try{
        const r=await fetch(ENDPOINT,{signal:controller.signal,method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({
          'Ім’я':name,'Телефон':phone,'Модель / завдання':modelValue||'—','Коментар':(f.get('message')||'').trim()||'—','Сторінка':location.origin + location.pathname,
          _subject:'Запит з сайту: '+(modelValue||'консультація'),_template:'table',_captcha:'false'})});
        const data=await r.json();
        if(!r.ok || String(data?.success)!=='true')throw new Error('send');
        form.innerHTML=`<h3>Дякуємо, запит надіслано!</h3><p class="rf-lead">Менеджер зв’яжеться з вами найближчим часом. Якщо питання термінове — телефонуйте <a href="tel:+380674701595">${PHONE}</a>.</p>`;
      }catch(err){
        btn.disabled=false;btn.textContent='Надіслати запит';
        status.className='rf-status error';
        status.innerHTML=`Не вдалося підтвердити надсилання. Зателефонуйте нам <a href="tel:+380674701595">${PHONE}</a>.`;
      }finally{clearTimeout(timeout);}
    });
  }
  document.querySelectorAll('[data-request-form]').forEach(build);
  window.buildRequestForm=build;
})();
