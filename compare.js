for (const block of document.querySelectorAll('.vehicle-comparison')) {
  const view = block.querySelector('.compare-view');
  const stage = view.querySelector('.compare-stage');
  const slider = stage.querySelector('input');
  const buttons = view.querySelectorAll('[data-split]');
  const steps = [...block.querySelectorAll('.work-steps details')];
  const frame = document.createElement('div');
  frame.className = 'process-frame';
  frame.setAttribute('aria-live', 'polite');
  frame.hidden = true;
  stage.after(frame);

  let activeStep = null;

  function render() {
    const value = Number(slider.value);
    stage.style.setProperty('--split', value + '%');
    slider.setAttribute('aria-valuetext', 'До робіт ' + value + '%, після ' + (100 - value) + '%');
    for (const button of buttons) {
      const selected = Number(button.dataset.split);
      const pressed = selected === 50 ? value > 0 && value < 100 : value === selected;
      button.setAttribute('aria-pressed', String(!activeStep && pressed));
    }
  }

  function compare(value) {
    activeStep = null;
    for (const step of steps) step.open = false;
    frame.hidden = true;
    stage.hidden = false;
    slider.value = value;
    render();
  }

  async function showStep(step) {
    activeStep = step;
    for (const other of steps) {
      if (other !== step) other.open = false;
    }
    render();
    const thumbnail = step.querySelector('img');
    const photo = new Image();
    photo.alt = thumbnail.dataset.description || thumbnail.alt;
    photo.src = thumbnail.src;
    try {
      await photo.decode();
    } catch {
      if (activeStep === step) compare(50);
      return;
    }
    // Ignore late loads after a different step or the slider was selected.
    if (activeStep !== step || !step.open) return;
    frame.replaceChildren(photo);
    stage.hidden = true;
    frame.hidden = false;
    const headerBottom = document.querySelector('.header').getBoundingClientRect().bottom;
    if (view.getBoundingClientRect().top < headerBottom && matchMedia('(max-width: 850px)').matches) {
      view.scrollIntoView({block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
    }
  }

  for (const step of steps) {
    step.addEventListener('toggle', () => {
      if (step.open) showStep(step);
      else if (step === activeStep && !steps.some(other => other.open)) compare(50);
    });
  }
  for (const button of buttons) {
    button.addEventListener('click', () => compare(button.dataset.split));
  }
  slider.addEventListener('input', render);
  render();
}
