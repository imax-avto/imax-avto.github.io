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
    keepInView();
  }

  function keepInView() {
    const mobile = matchMedia('(max-width: 850px)').matches;
    const start = mobile ? block.querySelector('.compare-toolbar') : stage;
    const top = start.getBoundingClientRect().top;
    const header = document.querySelector('.header').getBoundingClientRect().bottom;
    const footer = document.querySelector('.mobile-contact');
    const bottom = footer?.offsetHeight ? footer.getBoundingClientRect().top : innerHeight;
    const overflow = block.querySelector('.compare-caption').getBoundingClientRect().bottom - bottom + 12;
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
  // The native range remains above every photo, so dragging always compares.
  slider.addEventListener('input', () => {
    if (requested !== -1 || current !== -1) compare(slider.value);
    else renderSplit();
  });
  slider.addEventListener('click', () => {
    if (current !== -1) compare();
  });
  renderSplit();
}
