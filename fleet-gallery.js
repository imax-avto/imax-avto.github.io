(() => {
  const viewer = document.createElement('dialog');
  viewer.className = 'fleet-view';
  viewer.setAttribute('aria-label', 'Фото проєкту');
  viewer.innerHTML = '<img alt=""><footer><span aria-live="polite"></span><button aria-label="Попереднє фото"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 5l-7 7 7 7"/></svg></button><button aria-label="Наступне фото"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5l7 7-7 7"/></svg></button><button aria-label="Закрити" autofocus><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg></button></footer>';
  document.body.append(viewer);
  const image = viewer.querySelector('img');
  const [prev, next, close] = viewer.querySelectorAll('button');
  let photos, index, start;
  function show(i) {
    index = (i + photos.length) % photos.length;
    image.src = photos[index].src;
    image.alt = photos[index].alt;
    viewer.querySelector('span').textContent = photos.length === 1 ? image.alt : (index + 1) + ' / ' + photos.length + ' · ' + image.alt;
  }
  document.querySelectorAll('.fleet-gallery').forEach(group => {
    group.querySelectorAll('button').forEach((button, i) => {
      button.onclick = () => {
        photos = group.querySelectorAll('img');
        show(i);
        viewer.showModal();
      };
    });
  });
  const zoom = document.querySelector('.vehicle-zoom');
  if (zoom) zoom.onclick = () => {
    photos = zoom.querySelectorAll('img');
    prev.hidden = next.hidden = true;
    show(0);
    viewer.showModal();
  };
  prev.onclick = () => show(index - 1);
  next.onclick = () => show(index + 1);
  close.onclick = () => viewer.close();
  viewer.onclick = e => { if (e.target === viewer) viewer.close(); };
  viewer.onkeydown = e => {
    if (e.key === 'ArrowLeft') prev.click();
    if (e.key === 'ArrowRight') next.click();
  };
  image.ontouchstart = e => { start = e.touches.length === 1 ? e.touches[0].clientX : null; };
  image.ontouchend = e => {
    const dx = e.changedTouches[0].clientX - start;
    if (start !== null && Math.abs(dx) > 45) show(index - Math.sign(dx));
    start = null;
  };
})();
