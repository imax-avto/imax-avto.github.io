'use strict';
(() => {
  const nav = document.querySelector('#main-nav');
  const menu = document.querySelector('.menu-toggle');
  if (!nav || !menu) return;
  function toggle(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
    if (open) nav.scrollTop = 0;
  }
  menu.addEventListener('click', event => {
    const open = !nav.classList.contains('open');
    toggle(open);
    if (open && event.detail === 0) nav.querySelector('a')?.focus({preventScroll: true});
  });
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) toggle(false);
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.header')) toggle(false);
  });
  document.addEventListener('focusin', event => {
    if (!event.target.closest('.header') && nav.classList.contains('open')) toggle(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      toggle(false);
      menu.focus({preventScroll: true});
    }
  });
  matchMedia('(min-width:701px)').addEventListener('change', () => toggle(false));

  const file = location.pathname.split('/').pop() || 'index.html';
  const page = file.endsWith('.html') ? file : file + '.html';
  const model = document.querySelector('.breadcrumbs a[href="tekhnika.html"]');
  const active = model ? 'tekhnika.html' : page === 'pereobladnannia.html' ? 'remont-avtobusiv.html' : page;
  nav.querySelectorAll('a').forEach(a => {
    if (a.getAttribute('href') === active) a.setAttribute('aria-current', 'page');
  });
})();
// Keep previously shared one-page bookmarks useful.
(()=>{const file=location.pathname.split('/').pop();if(file&&file!=='index.html')return;const target={'#catalog':'tekhnika.html','#production':'vyrobnytstvo-kuzoviv.html','#service':'remont-avtobusiv.html','#location':'index.html#contacts'}[location.hash];if(target)location.replace(target)})();

// Home page previews. Each card remains a direct link to its section.
(() => {
  const home = document.querySelector('.home-routes');
  if (!home) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const touch = matchMedia('(hover: none)');

  const header = document.querySelector('.header');
  const callBar = document.querySelector('.mobile-contact');

  // Count only the part of a photo visible between the fixed bars.
  function visibleShare(element) {
    const {top, bottom, height} = element.getBoundingClientRect();
    const start = Math.max(0, header.getBoundingClientRect().bottom);
    const end = innerHeight - (callBar?.offsetHeight || 0);
    const available = Math.min(height, end - start);
    return available > 0 ? Math.max(0, Math.min(bottom, end) - Math.max(top, start)) / available : 0;
  }

  function decodePhotos(element) {
    return Promise.all([...element.querySelectorAll('img')].map(img => {
      img.loading = 'eager';
      return img.decode();
    }));
  }

  function desktopPreview(element, play, stop) {
    const card = element.closest('.route-card');
    let ready;
    let token = 0;
    const start = async () => {
      if (reduce.matches) return;
      const request = ++token;
      ready ??= decodePhotos(element);
      try { await ready; } catch { ready = null; return; }
      if (request === token && !reduce.matches) play();
    };
    const cancel = () => { token++; stop(); };
    card.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') start();
    });
    card.addEventListener('pointerleave', event => {
      if (event.pointerType === 'mouse') cancel();
    });
    const link = card.querySelector('a') || card;
    link.addEventListener('focus', () => { if (link.matches(':focus-visible')) start(); });
    link.addEventListener('blur', cancel);
    reduce.addEventListener('change', cancel);
  }

  function mobileComparison(photo, play, reset) {
    const listeners = new AbortController();
    const options = {signal: listeners.signal, passive: true};
    let timer;
    let ready;
    let shown = false;
    let revision = 0;
    function cancel() {
      clearTimeout(timer);
      revision++;
    }
    async function settle() {
      cancel();
      const visible = visibleShare(photo);
      if (reduce.matches || document.hidden || visible === 0) {
        if (shown) reset();
        shown = false;
        return;
      }
      if (visible < .9 || shown) return;
      const request = revision;
      ready ??= decodePhotos(photo);
      try { await ready; } catch { ready = null; return; }
      if (revision !== request) return;
      timer = setTimeout(() => {
        if (visibleShare(photo) < .9) return;
        shown = true;
        play();
      }, 2200);
    }
    window.addEventListener('scroll', () => {
      cancel();
      timer = setTimeout(settle, 150);
    }, options);
    window.addEventListener('resize', settle, options);
    document.addEventListener('visibilitychange', settle, options);
    reduce.addEventListener('change', settle, options);
    settle();
    return () => {
      cancel();
      listeners.abort();
    };
  }

  const track = home.querySelector('.model-track');
  const previewFrame = track.parentElement;
  const total = track.childElementCount;
  // Return to the initial picture without sliding backwards through the set.
  track.append(track.firstElementChild.cloneNode(true));
  if (touch.matches) {
    mobileShowcase();
  } else {
    let reel;
    desktopPreview(previewFrame, () => {
      if (reel?.playState === 'running') return;
      const holds = [[0, .07], [.19, .40], [.52, .76], [.88, 1]];
      const frames = holds.flatMap((times, index) => {
        const transform = 'translateX(-' + index * 100 + '%)';
        return times.map(offset => ({transform, offset, easing: 'cubic-bezier(.4,0,.2,1)'}));
      });
      reel = track.animate(frames, {duration: 4700});
    }, () => reel?.cancel());
  }

  function mobileShowcase() {
    const hold = 4000;
    const card = previewFrame.closest('.sales-route');
    let index = 0;
    let manual = false;
    let drag;
    let swiped = false;
    let timer;
    let sliding;
    let loading = false;
    let loaded = false;

    const pages = document.createElement('span');
    pages.className = 'model-pages';
    pages.setAttribute('role', 'group');
    pages.setAttribute('aria-label', 'Фото техніки');
    for (let i = 0; i < total; i++) {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', 'Показати ' + track.children[i].textContent.trim());
      button.setAttribute('aria-pressed', String(i === 0));
      button.addEventListener('click', () => {
        manual = true;
        show(i);
      });
      pages.append(button);
    }
    card.querySelector('.eyebrow').append(pages);

    const translate = n => 'translateX(' + (-100 * n) + '%)';
    // Read the actual frame so a swipe can take over a transition mid-flight.
    function position() {
      const box = track.getBoundingClientRect();
      return (previewFrame.getBoundingClientRect().left - box.left) / box.width;
    }

    function show(next, instant = false) {
      clearTimeout(timer);
      let from = position();
      sliding?.cancel();
      index = next;
      const selected = index % total;
      [...pages.children].forEach((button, i) => button.setAttribute('aria-pressed', String(i === selected)));
      // The copy of the first photo at the end lets us wrap in either direction.
      let to = selected;
      if (selected === 0 && from > total / 2) to = total;
      if (selected === total - 1 && from < .001) from = total;
      track.style.transform = translate(selected);
      if (instant || reduce.matches || Math.abs(from - to) < .001) return;
      sliding = track.animate([{transform: translate(from)}, {transform: translate(to)}], {
        duration: manual ? 280 : 800, easing: 'cubic-bezier(.32,0,.2,1)'
      });
      sliding.onfinish = schedule;
    }

    function schedule() {
      clearTimeout(timer);
      if (manual || drag || document.hidden) return;
      if (reduce.matches) return show(0, true);
      const visible = visibleShare(previewFrame);
      if (!visible) {
        if (index) show(0, true);
        return;
      }
      if (!loaded && !loading) {
        loading = true;
        decodePhotos(track).then(() => { loaded = true; schedule(); }).catch(() => { loading = false; });
      }
      if (!loaded || index === total || sliding?.playState === 'running') return;
      // Give each model a full hold after scrolling stops. Run only one pass.
      if (visible < .9) return;
      timer = setTimeout(() => show(index + 1), hold);
    }

    // The catalog link covers the whole card. Only claim horizontal photo drags.
    card.addEventListener('pointerdown', e => {
      if (!e.isPrimary || e.button !== 0) return;
      swiped = false;
      const rect = previewFrame.getBoundingClientRect();
      if (e.clientY < rect.top || e.clientY > rect.bottom) return;
      clearTimeout(timer);
      drag = {id: e.pointerId, x: e.clientX, y: e.clientY, width: rect.width};
    });
    card.addEventListener('pointermove', e => {
      if (drag?.id !== e.pointerId) return;
      const dx = drag.x - e.clientX;
      if (!drag.active) {
        const dy = Math.abs(e.clientY - drag.y);
        if (Math.max(Math.abs(dx), dy) < 8) return;
        if (Math.abs(dx) < dy * 1.25) {
          drag = null;
          schedule();
          return;
        }
        drag.active = true;
        swiped = true;
        drag.start = position();
        drag.auto = !manual && sliding?.playState === 'running';
        manual = true;
        sliding?.cancel();
        card.setPointerCapture(e.pointerId);
      }
      const offset = Math.max(-1, Math.min(1, dx / drag.width));
      let value = drag.start + offset;
      // If the user catches an automatic change, stay between those two photos.
      if (drag.auto) value = Math.max(index - 1, Math.min(index, value));
      track.style.transform = translate((value + total) % total);
    });
    function release(e) {
      if (drag?.id !== e.pointerId) return;
      const gesture = drag;
      drag = null;
      if (!gesture.active) return schedule();
      const dx = gesture.x - e.clientX;
      const commit = e.type === 'pointerup' && Math.abs(dx) > Math.min(44, gesture.width * .14);
      let target = Math.round(gesture.start);
      if (commit) {
        if (gesture.auto) target = dx > 0 ? index : index - 1;
        else target += Math.sign(dx);
      }
      show((target + total) % total);
    }
    card.addEventListener('pointerup', release);
    card.addEventListener('pointercancel', release);
    // Some touch browsers still synthesize a click after a short swipe.
    card.querySelector('.route-link').addEventListener('click', e => {
      if (swiped && e.detail) e.preventDefault();
    });
    card.addEventListener('dragstart', e => e.preventDefault());
    window.addEventListener('scroll', () => {
      clearTimeout(timer);
      timer = setTimeout(schedule, 150);
    }, {passive: true});
    window.addEventListener('resize', schedule);
    document.addEventListener('visibilitychange', schedule);
    reduce.addEventListener('change', schedule);
    schedule();
  }

  for (const photo of home.querySelectorAll('.work-preview')) {
    const card = photo.closest('.work-route');
    const grip = document.createElement('span');
    grip.className = 'preview-handle';
    grip.tabIndex = 0;
    grip.setAttribute('role', 'slider');
    grip.setAttribute('aria-label', card.querySelector('h3').textContent + ' — порівняти до і після');
    photo.append(grip);
    let position = 50;
    let animation;
    let manual = false;
    function set(value) {
      position = Math.min(100, Math.max(0, value));
      photo.style.setProperty('--cut', position + '%');
      photo.classList.toggle('hide-before', position < 19);
      photo.classList.toggle('hide-after', position > 76);
      grip.setAttribute('aria-valuenow', Math.round(position));
      grip.setAttribute('aria-valuetext', 'До ' + Math.round(position) + '%, після ' + Math.round(100 - position) + '%');
    }
    set(50);

    // Pause at each end, then leave both images visible. Manual input always wins.
    function move(points) {
      cancelAnimationFrame(animation);
      if (manual) return;
      if (reduce.matches) return set(50);
      const start = performance.now();
      const next = now => {
        const elapsed = Math.max(0, now - start);
        while (points.length > 1 && elapsed >= points[1][0]) points.shift();
        const [[t, from], end] = points;
        if (!end) return set(from);
        if (from !== end[1]) {
          const progress = (elapsed - t) / (end[0] - t);
          set(from + (end[1] - from) * (1 - Math.cos(Math.PI * progress)) / 2);
        } else if (position !== from) set(from);
        animation = requestAnimationFrame(next);
      };
      animation = requestAnimationFrame(next);
    }
    let stopWatching;
    if (touch.matches) {
      // Show the original and the result once, then leave the divider in the middle.
      stopWatching = mobileComparison(photo,
        () => move([[0, position], [1050, 100], [2350, 100], [4450, 0], [6150, 0], [7200, 50]]),
        () => { cancelAnimationFrame(animation); set(50); });
    } else {
      // A short dwell avoids triggering the full reveal while crossing the row.
      desktopPreview(photo, () => move([
        [0, position], [180, position], [1030, 100], [1930, 100],
        [3650, 0], [4900, 0], [5750, 50]
      ]), () => move([[0, position], [450, 50]]));
    }

    const takeControl = () => {
      if (manual) return;
      manual = true;
      stopWatching?.();
      cancelAnimationFrame(animation);
    };
    grip.addEventListener('focus', takeControl);
    grip.addEventListener('keydown', event => {
      const values = {ArrowLeft: position - 5, ArrowDown: position - 5, ArrowRight: position + 5,
        ArrowUp: position + 5, Home: 0, End: 100, Escape: 50};
      if (!Object.hasOwn(values, event.key)) return;
      event.preventDefault();
      takeControl();
      set(values[event.key]);
    });

    // The handle owns the gesture. Elsewhere pan-y lets the browser
    // take vertical scrolls via pointercancel, even after a diagonal start.
    let drag;
    let swiped = false;
    card.addEventListener('pointerdown', e => {
      if (!e.isPrimary || e.button !== 0) return;
      swiped = false;
      const rect = photo.getBoundingClientRect();
      if (e.clientY < rect.top || e.clientY > rect.bottom ||
          e.clientX < rect.left || e.clientX > rect.right) return;
      const handle = grip.contains(e.target);
      drag = {id: e.pointerId, x: e.clientX, rect, handle};
      if (handle) {
        takeControl();
        grip.setPointerCapture(e.pointerId);
      }
    });
    function scrub(e) {
      if (drag?.id !== e.pointerId) return;
      const dx = e.clientX - drag.x;
      const {rect, handle} = drag;
      if (!swiped) {
        if (Math.abs(dx) < (handle ? 1 : 4)) return;
        takeControl();
        swiped = true;
        if (!handle) card.setPointerCapture(e.pointerId);
      }
      // Clamp each movement independently so reversing at an edge is immediate.
      set(handle ? position + dx * 100 / rect.width : (e.clientX - rect.left) * 100 / rect.width);
      drag.x = e.clientX;
    }
    card.addEventListener('pointermove', scrub);
    const finish = e => { if (drag?.id === e.pointerId) drag = null; };
    card.addEventListener('pointerup', e => {
      if (swiped) scrub(e);
      finish(e);
    });
    card.addEventListener('pointercancel', finish);
    card.addEventListener('lostpointercapture', e => {
      if (!card.hasPointerCapture(e.pointerId) && !grip.hasPointerCapture(e.pointerId)) finish(e);
    });
    card.querySelector('.route-link').addEventListener('click', e => {
      if (swiped && e.detail) e.preventDefault();
    });
    card.addEventListener('dragstart', e => e.preventDefault());
  }
})();

// Keep a single call action while the main banner is in view.
(() => {
  const action = document.querySelector('.feature .button');
  const bar = document.querySelector('.mobile-contact');
  if (!action || !bar || !window.IntersectionObserver) return;
  new IntersectionObserver(([entry]) => {
    bar.classList.toggle('banner-visible', entry.intersectionRatio >= 0.5);
  }, {rootMargin: '-65px 0px -70px', threshold: [0, 0.5]}).observe(action);
})();

// Keep navigation legible as the cover moves under the header.
if (document.querySelector('.feature')) {
  const mast = document.querySelector('.header');
  const syncMast = () => mast.classList.toggle('past-cover', scrollY > 12);
  syncMast();
  window.addEventListener('scroll', syncMast, {passive:true});
}
