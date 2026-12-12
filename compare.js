for (const stage of document.querySelectorAll('.compare-stage')) {
  const slider = stage.querySelector('input');
  function render() {
    stage.style.setProperty('--split', slider.value + '%');
    slider.setAttribute('aria-valuetext', 'До робіт — ' + slider.value + '%, після — ' + (100 - slider.value) + '%');
  }
  slider.addEventListener('input', render);
  render();
}
