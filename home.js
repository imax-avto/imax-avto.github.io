'use strict';
const vehicles = [
  {id:'isuzu', name:'ISUZU NQR90', brand:'ISUZU', type:'cargo', label:'ШАСІ ТА НАДБУДОВИ', image:'isuzu-daylight.webp', text:'Шасі для фургонів, бортових і тентованих кузовів.', description:'Підберемо виконання NQR90 під ваш вантаж і потрібний тип кузова.', options:['Шасі NQR90','Кузов-фургон','Бортова або тентована платформа']},
  {id:'ataman', name:'ATAMAN A092H6', brand:'ATAMAN', type:'bus', label:'МІСЬКИЙ АВТОБУС', image:'ataman-daylight.webp', text:'Міський автобус для пасажирських перевезень.', description:'Обговоримо маршрут, вимоги до салону та потрібне виконання автобуса.', options:['Міський автобус A092H6','Виконання для міських маршрутів','Комплектація та умови постачання за запитом']},
  {id:'hyundai', name:'Hyundai EX8', brand:'HYUNDAI', type:'cargo', label:'ВАНТАЖНИЙ АВТОМОБІЛЬ', image:'hyundai-daylight.webp', text:'Фургон або бортова платформа під ваші перевезення.', description:'Комерційний EX8 із кузовом під задачу вашого підприємства. На фото — промтоварний фургон.', options:['Промтоварний фургон','Бортове виконання','Ізотермічний або рефрижераторний кузов']},
  {id:'daewoo', name:'DAEWOO Maximus HC3AA', brand:'DAEWOO', type:'cargo', label:'ВАНТАЖНА ТЕХНІКА', image:'daewoo-daylight.webp', text:'Техніка для транспортних і виробничих завдань.', description:'DAEWOO Maximus HC3AA: шасі для комерційних перевезень. Показано бортове виконання з тентом.', options:['Модель Maximus HC3AA','Бортове виконання з тентом','Уточнення комплектації з менеджером']},
  {id:'h350', name:'Hyundai H350', brand:'HYUNDAI', type:'bus', label:'МІКРОАВТОБУС', image:'h350-daylight.webp', text:'Пасажирське та вантажопасажирське виконання.', description:'Підберемо H350 відповідно до задач перевезення. На фото — пасажирське виконання моделі.', options:['Пасажирське виконання','Вантажопасажирське виконання','Також обговорюємо вантажний H350']},
  {id:'avant', name:'Мінінавантажувачі AVANT', brand:'AVANT', type:'special', label:'КОМПАКТНА СПЕЦТЕХНІКА', image:'avant-daylight.webp', text:'Компактна техніка для щоденних робочих завдань.', description:'Допоможемо визначитися з серією навантажувача та потрібним навісним обладнанням.', options:['Підбір серії під завдання','Обговорення навісного обладнання','Уточнення комплектації та постачання']}
];
vehicles.push(...[{"id":"a09216","name":"ATAMAN A09216","brand":"ATAMAN","type":"bus","label":"ПРИМІСЬКИЙ АВТОБУС","image":"a09216-daylight.webp","text":"Для приміських і міжміських пасажирських маршрутів.","description":"Автобус A09216 для пасажирських перевезень. Виконання салону й комплектацію підберемо під маршрут.","options":["Приміське або міжміське виконання","Комплектація під ваш маршрут","Ціна та постачання за запитом"],"extended":true},{"id":"d093s2","name":"ATAMAN D093S2","brand":"ATAMAN","type":"bus","label":"ШКІЛЬНИЙ АВТОБУС","image":"d093s2-daylight.webp","text":"Шкільний автобус на базі агрегатів ISUZU.","description":"Спеціалізований автобус D093S2 для перевезення школярів. Обговоримо потрібне оснащення та умови постачання.","options":["Шкільне виконання","Агрегати ISUZU","Оснащення й кількість місць уточнюються"],"extended":true},{"id":"d093s4","name":"ATAMAN D093S4","brand":"ATAMAN","type":"bus","label":"ДОСТУПНИЙ ШКІЛЬНИЙ АВТОБУС","image":"d093s4-daylight.webp","text":"Шкільне виконання з підйомником для крісла колісного.","description":"D093S4 для шкільних перевезень із доступною посадкою. На фото — виконання з підйомником; планування салону узгодимо окремо.","options":["Підйомник для крісла колісного","Варіанти з одним або двома місцями для крісел колісних","Потрібне виконання узгоджується з менеджером"],"extended":true},{"id":"hd78","name":"Hyundai HD78","brand":"HYUNDAI","type":"cargo","label":"РЕФРИЖЕРАТОРНИЙ ФУРГОН","image":"hd78-daylight.webp","text":"Вантажний автомобіль із рефрижераторним кузовом.","description":"Hyundai HD78 з рефрижераторним фургоном. Температурний режим, габарити й обладнання підбираємо під вантаж.","options":["Шасі Hyundai HD78","Рефрижераторний кузов","Можливість постачання уточнюється"],"extended":true},{"id":"npr75","name":"ISUZU NPR 75L-M","brand":"ISUZU","type":"cargo","label":"ВАНТАЖІВКА З ФУРГОНОМ","image":"npr75-daylight.webp","text":"Комерційний автомобіль із сендвіч-панельним кузовом.","description":"ISUZU NPR 75L-M для вантажних перевезень. Обговоримо потрібний кузов, оснащення та умови придбання.","options":["Шасі NPR 75L-M","Сендвіч-панельний фургон","Комплектація під завдання перевезення"],"extended":true}]);
const featuredIds=['isuzu','ataman','hyundai','avant'];
let showAll=false;
const grid=document.querySelector('#products');
const search=document.querySelector('.search input');
const count=document.querySelector('#result-count');
const empty=document.querySelector('#empty');
const dialog=document.querySelector('#vehicle-dialog');
const nav=document.querySelector('#main-nav');
const menu=document.querySelector('.menu-toggle');
let activeFilter='all';
let opener=null;
const lookalikes={'а':'a','в':'b','е':'e','є':'e','ё':'e','к':'k','м':'m','н':'h','о':'o','р':'p','с':'c','т':'t','у':'y','х':'x','і':'i','ї':'i','й':'i','и':'i'};
const normalize=value=>value.toLocaleLowerCase('uk').normalize('NFKC').replace(/[’'ʼ]/g,'').replace(/[авеєёкмнорстухіїйи]/g,c=>lookalikes[c]).replace(/[\s\-–—·.,]+/g,' ').trim();
const compact=value=>normalize(value).replace(/ /g,'');
const brandAliases={ISUZU:'ісузу исузу исудзу',ATAMAN:'атаман богдан',HYUNDAI:'хюндай хюндэ хендай хундай хьюндай',DAEWOO:'деу дэу дайву',AVANT:'авант'};
const typeAliases={cargo:'вантажівка вантажівки вантажний грузовик грузовой фургон шасі',bus:'автобус автобуси пасажирський мікроавтобус маршрутка',special:'спецтехніка навантажувач мінінавантажувач погрузчик'};
const haystack=v=>[v.name,v.brand,v.label,v.text,...v.options,brandAliases[v.brand]||'',typeAliases[v.type]||''].join(' ');
const matchesQuery=(v,query)=>{if(!query)return true;const text=normalize(haystack(v)),flat=compact(haystack(v));return query.split(' ').every(word=>text.includes(word)||flat.includes(word));};
const allButton=document.createElement('button');allButton.type='button';allButton.className='catalog-all-button';grid.after(allButton);allButton.addEventListener('click',()=>{showAll=!showAll;renderVehicles();if(!showAll)document.querySelector('#catalog').scrollIntoView({behavior:'instant'});});
function renderVehicles(){
  const query=normalize(search.value);
  const matches=vehicles.filter(v=>(activeFilter==='all'||v.type===activeFilter)&&matchesQuery(v,query));
  const overview=activeFilter==='all'&&!query&&!showAll;
  const shown=overview?matches.filter(v=>featuredIds.includes(v.id)):matches;
  allButton.hidden=activeFilter!=='all'||!!query;allButton.textContent=showAll?'Повернутися до огляду':'Весь каталог · '+vehicles.length+' моделей';allButton.setAttribute('aria-expanded',String(showAll));
  grid.innerHTML=shown.map(v=>`<article class="product" data-vehicle="${v.id}"><button type="button" class="product-photo ${v.contain?'contain':''} ${v.small?'small-source':''}" data-detail="${v.id}" aria-label="Переглянути ${v.name}"><img src="assets/${v.image.replace('.webp','-card.webp')}" alt="${v.name}" loading="lazy" decoding="async" width="1000" height="650"><span class="image-label">${v.label}</span></button><div class="product-content"><div class="product-title-row"><h3>${v.name}</h3><span class="product-brand">${v.brand}</span></div><p>${v.text}</p><div class="product-actions"><a class="product-call" href="tel:+380674701595" aria-label="Обговорити купівлю ${v.name} у менеджера">Обговорити купівлю</a>${v.extended?`<button type="button" class="product-details" data-detail="${v.id}">Про модель <span aria-hidden="true">↗</span></button>`:`<a class="product-details" href="${v.id}.html" aria-label="Детальніше про ${v.name}">Про модель <span aria-hidden="true">↗</span></a>`}</div></div></article>`).join('');
  count.textContent=overview?`Популярні моделі · ще ${vehicles.length-shown.length} — у повному каталозі`:`Знайдено: ${shown.length}`;
  empty.hidden=shown.length!==0;
}
function setFilter(filter){
  activeFilter=filter;showAll=false;
  document.querySelectorAll('[data-filter]').forEach(button=>{const active=button.dataset.filter===filter;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});
  renderVehicles();
}
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>setFilter(button.dataset.filter)));
search.addEventListener('input',renderVehicles);
document.querySelector('#reset-search').addEventListener('click',()=>{search.value='';setFilter('all');search.focus();});
grid.addEventListener('click',event=>{
  const button=event.target.closest('[data-detail]');
  if(!button)return;
  const vehicle=vehicles.find(item=>item.id===button.dataset.detail);
  if(!vehicle)return;
  opener=button;
  document.querySelector('#vehicle-title').textContent=vehicle.name;
  document.querySelector('#vehicle-brand').textContent=vehicle.label;
  document.querySelector('#vehicle-description').textContent=vehicle.description;
  document.querySelector('#vehicle-options').replaceChildren(...vehicle.options.map(text=>{const li=document.createElement('li');li.textContent=text;return li;}));
  const photo=document.querySelector('#vehicle-image');photo.src=`assets/${vehicle.image}`;photo.alt=vehicle.name;
  document.querySelector('#vehicle-email').href='mailto:imax1avto@gmail.com?subject='+encodeURIComponent('Запит щодо '+vehicle.name)+'&body='+encodeURIComponent('Добрий день!\nЦікавить '+vehicle.name+'. Прошу уточнити комплектацію, вартість і можливість постачання.\n\nМій контактний номер: ');
  dialog.showModal();dialog.scrollTop=0;document.body.classList.add('modal-open');
});
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();});
dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');opener?.focus({preventScroll:true});});
renderVehicles();
