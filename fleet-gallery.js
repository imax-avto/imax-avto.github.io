(() => {
  const viewer = document.createElement('dialog');
  viewer.className = 'fleet-view';
  viewer.setAttribute('aria-label', 'Фото проєкту');
  viewer.innerHTML = '<img alt="" tabindex="-1" autofocus style="outline:none"><footer><span aria-live="polite"></span><button aria-label="Попереднє фото"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 5l-7 7 7 7"/></svg></button><button aria-label="Наступне фото"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5l7 7-7 7"/></svg></button><button aria-label="Закрити"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg></button></footer>';
  document.body.append(viewer);
  const image = viewer.querySelector('img');
  const [prev, next, close] = viewer.querySelectorAll('button');
  let photos, index, start;
  let revision = 0;
  let warmup;
  const mobile = matchMedia('(max-width: 760px)');
  const source = p => (mobile.matches && p.dataset.mobile) || p.dataset.full || p.src;
  function show(i) {
    const ticket = ++revision;
    clearTimeout(warmup);
    index = (i + photos.length) % photos.length;
    const p = photos[index];
    const url = source(p);
    image.alt = p.alt;
    const caption = viewer.querySelector('span');
    caption.textContent = photos.length === 1 ? p.alt : (index + 1) + ' / ' + photos.length + ' · ' + p.alt;
    // Reuse the card while the larger image decodes. Ignore late responses.
    image.src = p.src;
    if (url === p.src) return;
    const full = new Image();
    full.fetchPriority = 'high';
    full.src = url;
    full.decode().then(() => {
      if (ticket !== revision) return;
      image.src = full.src;
      if (photos.length < 2 || navigator.connection?.saveData) return;
      warmup = setTimeout(() => {
        for (const step of new Set([1, photos.length - 1])) {
          const neighbor = new Image();
          neighbor.fetchPriority = 'low';
          neighbor.src = source(photos[(index + step) % photos.length]);
        }
      }, 180);
    }).catch(() => {
      if (ticket === revision && !image.naturalWidth) caption.textContent = 'Не вдалося завантажити фото. Спробуйте ще раз.';
    });
  }
  viewer.addEventListener('close', () => {
    revision++;
    clearTimeout(warmup);
    start = null;
  });
  document.querySelectorAll('.fleet-gallery').forEach(group => {
    group.querySelectorAll('button').forEach((button, i) => {
      if (i >= 3) button.hidden = true;
      if (i === 0 && group.querySelectorAll('img').length > 3) {
        button.setAttribute('aria-label', 'Відкрити галерею: ' + button.querySelector('img').alt + ', ' + group.querySelectorAll('img').length + ' фото');
        const count = document.createElement('span');
        count.textContent = group.querySelectorAll('img').length + ' фото';
        button.append(count);
      }
      button.onclick = () => {
        photos = group.querySelectorAll('img');
        // Only warm the small frames for this open collection.
        for (const thumb of photos) thumb.loading = 'eager';
        prev.hidden = next.hidden = photos.length < 2;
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

(() => {
  const section = document.querySelector('#projects');
  if (!section) return;
  const grid = section.querySelector('.fleet-grid');
  const more = section.querySelector('.fleet-more');
  const rest = more.querySelector('.fleet-grid');
  const cards = [...section.querySelectorAll('[data-kind]')];
  const controls = document.createElement('div');
  controls.className = 'project-options';
  controls.setAttribute('role','group');
  controls.setAttribute('aria-label','Тип кузова');
  const types = {all:'Добірка',box:'Фургони',cold:'Рефрижератори',tent:'Тенти',platform:'Платформи',tip:'Самоскиди',fuel:'Паливозаправники'};
  for (const [key,label] of Object.entries(types)) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.setAttribute('aria-pressed',String(key==='all'));
    button.onclick = () => {
      for (const b of controls.querySelectorAll('button')) b.setAttribute('aria-pressed',String(b===button));
      const all = key==='all';
      more.open = false;
      more.hidden = !all;
      const matches = cards.filter(c=>all || c.dataset.kind===key);
      grid.replaceChildren(...(all ? matches.slice(0,3) : matches));
      rest.replaceChildren(...(all ? matches.slice(3) : []));
    };
    controls.append(button);
  }
  grid.before(controls);
})();
