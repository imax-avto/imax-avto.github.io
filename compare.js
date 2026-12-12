'use strict';

for (const block of document.querySelectorAll('.vehicle-comparison')) {
  const stage = block.querySelector('.compare-stage');
  const slider = stage.querySelector('input');
  const frame = stage.querySelector('.process-frame');
  const back = block.querySelector('.compare-return');
  const steps = [...block.querySelectorAll('.work-step')];
  const caption = block.querySelector('.compare-caption p');
  const title = block.querySelector('.compare-caption strong');
  const overview = caption.textContent;
  let current = -1; // -1 is the live comparison, followed by the five frames.
  let selection = 0;
  let requested = -1;

  function renderSplit() {
    const value = Number(slider.value);
    stage.style.setProperty('--split', value + '%');
    slider.setAttribute('aria-valuetext', 'До робіт ' + value + '%, після ' + (100 - value) + '%');
  }

  function select(index) {
    current = requested = index;
    const step = steps[index];
    frame.hidden = !step;
    slider.hidden = !!step;
    back.setAttribute('aria-pressed', String(!step));
    stage.classList.toggle('is-process', !!step);
    steps.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    title.textContent = step ? step.getAttribute('aria-label') : '';
    caption.textContent = step ? step.dataset.caption : overview;
    renderSplit();
  }

  function compare(value = 50) {
    selection++;
    slider.value = value;
    select(-1);
  }

  async function show(index) {
    if (!steps[index]) return compare();
    requested = index;
    const token = ++selection;
    const initialScroll = window.scrollY;
    const thumb = steps[index].querySelector('img');
    const photo = new Image();
    photo.alt = thumb.dataset.description || thumb.alt;
    photo.src = thumb.src;
    try {
      await photo.decode();
    } catch {
      if (token === selection) compare();
      return;
    }
    // Update the image and its description together, even after rapid taps.
    if (token !== selection) return;
    frame.replaceChildren(photo);
    select(index);
    if (Math.abs(window.scrollY - initialScroll) < 2) keepInView();
  }

  function keepInView() {
    const mobile = matchMedia('(max-width: 850px)').matches;
    const header = Math.max(0, document.querySelector('.header').getBoundingClientRect().bottom);
    const footer = document.querySelector('.mobile-contact');
    const bottom = footer?.offsetHeight ? footer.getBoundingClientRect().top : innerHeight;
    const captionBottom = block.querySelector('.compare-caption').getBoundingClientRect().bottom;
    const titleTop = block.querySelector('.compare-copy').getBoundingClientRect().top;
    const fits = captionBottom - titleTop <= bottom - header - 24;
    // Keep the title visible when there is room, otherwise favour the photo and controls.
    const top = mobile && fits ? titleTop :
      (mobile ? block.querySelector('.compare-toolbar') : stage).getBoundingClientRect().top;
    const overflow = captionBottom - bottom + 12;
    const available = top - header - 10;
    const shift = Math.min(available, Math.max(0, overflow));
    if (Math.abs(shift) > 1) {
      window.scrollBy({top: shift, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
    }
  }

  steps.forEach((step, index) => step.addEventListener('click', () => show(index)));
  for (const arrow of block.querySelectorAll('[data-move]')) {
    arrow.addEventListener('click', () => {
      const delta = Number(arrow.dataset.move);
      show(requested === -1 && delta < 0 ? steps.length - 1 : requested + delta);
    });
  }
  function reset() {
    compare();
    slider.focus({preventScroll: true});
  }
  back.addEventListener('click', reset);
  block.addEventListener('keydown', event => {
    if (event.key === 'Escape' && current !== -1) reset();
  });
  // An ordinary tap on a process photo should leave the selected step in view.
  let drag;
  stage.addEventListener('pointerdown', event => {
    if (current === -1 || !event.isPrimary || event.button !== 0) return;
    drag = {id: event.pointerId, x: event.clientX, y: event.clientY};
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    const dx = Math.abs(event.clientX - drag.x);
    const dy = Math.abs(event.clientY - drag.y);
    if (current !== -1) {
      if (Math.max(dx, dy) < 10) return;
      if (dx < dy * 1.25) { drag = null; return; }
      compare();
    }
    const rect = stage.getBoundingClientRect();
    slider.value = 100 * (event.clientX - rect.left) / rect.width;
    renderSplit();
  });
  stage.addEventListener('lostpointercapture', () => { drag = null; });
  slider.addEventListener('input', () => {
    if (requested !== -1 || current !== -1) compare(slider.value);
    else renderSplit();
  });
  renderSplit();
}
