for (const section of document.querySelectorAll('.sequence')) {
  const main = section.querySelector('.frame-main');
  const frames = [...section.querySelectorAll('.frame-row button')];
  const [prev, next] = section.querySelectorAll('.frame-nav button');
  let current = 0;
  function show(i) {
    current = (i + frames.length) % frames.length;
    const chosen = frames[current];
    frames.forEach(b => b.setAttribute('aria-pressed', String(b === chosen)));
    main.src = chosen.querySelector('img').src;
    main.alt = chosen.dataset.alt;
    section.querySelector('h3').textContent = chosen.dataset.title;
    section.querySelector('p').textContent = chosen.dataset.caption;
    section.querySelector('.frame-count').textContent =
      [current + 1, frames.length].map(n => String(n).padStart(2,'0')).join(' / ');
  }
  frames.forEach((b,i) => b.addEventListener('click', () => show(i)));
  prev.onclick = () => show(current - 1);
  next.onclick = () => show(current + 1);
  section.addEventListener('keydown', e => {
    if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    show(current + (e.key === 'ArrowLeft' ? -1 : 1));
    if (frames.includes(e.target)) frames[current].focus({preventScroll:true});
  });
  let start;
  main.onpointerdown = e => {
    if (!e.isPrimary) return;
    main.setPointerCapture(e.pointerId);
    start = e.clientX;
  };
  main.onpointercancel = () => { start = undefined; };
  main.onpointerup = e => {
    if (start === undefined || !e.isPrimary) return;
    const dx = e.clientX - start;
    if (Math.abs(dx) > 36) show(current + (dx < 0 ? 1 : -1));
    start = undefined;
  };
  main.draggable = false;
}
