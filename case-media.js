'use strict';
const caseMedia=window.IMAX_CASE_MEDIA||{};
for(const slot of document.querySelectorAll('[data-case-photo]')){
  const entry=caseMedia[slot.dataset.casePhoto];
  if(!entry||typeof entry.src!=='string'||!/^assets\/[a-zA-Z0-9_./-]+$/.test(entry.src)||entry.src.includes('..'))continue;
  const picture=new Image();picture.alt=entry.alt||'Фото ремонту АЙМАКС-АВТО';picture.decoding='async';
  picture.addEventListener('load',()=>{slot.replaceChildren(picture);slot.classList.add('has-photo');},{once:true});
  picture.src=entry.src;
}


