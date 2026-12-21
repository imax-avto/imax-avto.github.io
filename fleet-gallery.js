(() => {
  const viewer = document.createElement('dialog');
  viewer.className = 'fleet-view';
  viewer.setAttribute('aria-label', 'Р¤РѕС‚Рѕ РїСЂРѕС”РєС‚Сѓ');
  viewer.innerHTML = '<img alt=""><footer><span aria-live="polite"></span><button aria-label="РџРѕРїРµСЂРµРґРЅС” С„РѕС‚Рѕ">в†ђ</button><button aria-label="РќР°СЃС‚СѓРїРЅРµ С„РѕС‚Рѕ">в†’</button><button aria-label="Р—Р°РєСЂРёС‚Рё" autofocus>Г—</button></footer>';
  document.body.append(viewer);
  const image = viewer.querySelector('img');
  const [prev, next, close] = viewer.querySelectorAll('button');
  let photos, index, start;
  function show(i) {
    index = (i + photos.length) % photos.length;
    image.src = photos[index].src;
    image.alt = photos[index].alt;
    viewer.querySelector('span').textContent = (index + 1) + ' / ' + photos.length + ' В· ' + image.alt;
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
