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
      <label for="${id}-msg"><span>Коментар <em>(необов’язково)</em></span><textarea id="${id}-msg" name="message" rows="2" placeholder="Кузов, кількість, бажані терміни"></textarea></label>
      <input type="text" name="_honey" class="rf-honey" tabindex="-1" autocomplete="off" aria-hidden="true">
      <button class="button dark" type="submit">Надіслати запит</button>
      <p class="rf-note">Відповімо в робочий час: Пн–Пт 09:00–20:00, Сб 09:00–18:00.</p>
      <p class="rf-status" role="status" aria-live="polite"></p>
    </form>`;
    const form=box.querySelector('form');
    const status=form.querySelector('.rf-status');
    form.addEventListener('submit',async e=>{
      e.preventDefault();
      const f=new FormData(form);
      const name=(f.get('name')||'').trim(), phone=(f.get('phone')||'').trim();
      if(f.get('_honey'))return;
      if(!name){status.className='rf-status error';status.textContent='Вкажіть, будь ласка, ім’я.';form.name.focus();return;}
      if(phone.replace(/\D/g,'').length<9){status.className='rf-status error';status.textContent='Перевірте номер телефону.';form.phone.focus();return;}
      const btn=form.querySelector('button');btn.disabled=true;btn.textContent='Надсилаємо…';status.className='rf-status';status.textContent='';
      const modelValue=(f.get('model')||'').trim();
      try{
        const r=await fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({
          'Ім’я':name,'Телефон':phone,'Модель / завдання':modelValue||'—','Коментар':(f.get('message')||'').trim()||'—','Сторінка':location.href,
          _subject:'Запит з сайту: '+(modelValue||'консультація'),_template:'table',_captcha:'false'})});
        const data=await r.json().catch(()=>({}));
        if(!r.ok||String(data.success)==='false')throw new Error('send');
        form.innerHTML=`<h3>Дякуємо, запит надіслано!</h3><p class="rf-lead">Менеджер зв’яжеться з вами найближчим часом. Якщо питання термінове — телефонуйте <a href="tel:+380674701595">${PHONE}</a>.</p>`;
      }catch(err){
        btn.disabled=false;btn.textContent='Надіслати запит';
        status.className='rf-status error';
        status.innerHTML=`Не вдалося надіслати. Зателефонуйте, будь ласка: <a href="tel:+380674701595">${PHONE}</a>.`;
      }
    });
  }
  document.querySelectorAll('[data-request-form]').forEach(build);
  window.buildRequestForm=build;
})();
