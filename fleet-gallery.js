(() => {
  const viewer = document.createElement('dialog');
  viewer.className = 'fleet-view';
  viewer.setAttribute('aria-label', 'Фото проєкту');
  viewer.innerHTML = '<img alt=""><footer><span aria-live="polite"></span><button aria-label="Попереднє фото">←</button><button aria-label="Наступне фото">→</button><button aria-label="Закрити" autofocus>×</button></footer>';
  document.body.append(viewer);
  const image = viewer.querySelector('img');
  const [prev, next, close] = viewer.querySelectorAll('button');
  let photos, index, start;
  function show(i) {
    index = (i + photos.length) % photos.length;
    image.src = photos[index].src;
    image.alt = photos[index].alt;
    viewer.querySelector('span').textContent = (index + 1) + ' / ' + photos.length + ' · ' + image.alt;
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
