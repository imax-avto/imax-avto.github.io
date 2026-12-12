for (const view of document.querySelectorAll('.compare-view')) {
  const stage = view.querySelector('.compare-stage');
  const slider = stage.querySelector('input');
  const buttons = view.querySelectorAll('[data-split]');

  function render() {
    const value = Number(slider.value);
    stage.style.setProperty('--split', value + '%');
    slider.setAttribute('aria-valuetext', 'До робіт ' + value + '%, після ' + (100 - value) + '%');
    for (const button of buttons) {
      const selected = Number(button.dataset.split);
      button.setAttribute('aria-pressed', String(selected === 50 ? value > 0 && value < 100 : value === selected));
    }
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      slider.value = button.dataset.split;
      render();
    });
  }
  slider.addEventListener('input', render);
  render();
}
