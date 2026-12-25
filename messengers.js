'use strict';
// Месенджери АЙМАКС-АВТО. Номери й посилання змінюються тільки тут.
(() => {
  const PHONE = '+380674701595';
  const LINKS = [
    {id: 'viber', label: 'Viber', href: 'viber://chat?number=' + encodeURIComponent(PHONE)},
    {id: 'telegram', label: 'Telegram', href: 'https://t.me/' + PHONE}
  ];
  const ICONS = {
    viber: '<path d="M12 3c4.9 0 8 2.6 8 7.4 0 4.7-3.1 7.3-8 7.3-.8 0-1.5 0-2.2-.2L6 20v-3.3c-1.3-1.2-2-3-2-5.3C4 5.6 7.1 3 12 3Z"/><path d="M9.4 8.2c.3-.3.8-.3 1 .1l.6 1c.2.3.1.7-.2.9l-.4.3c.4.9 1.1 1.7 2.1 2.2l.3-.4c.2-.3.6-.4.9-.2l1 .6c.4.2.4.7.1 1-.6.7-1.5.9-2.4.5-1.6-.7-2.9-2-3.6-3.6-.3-.9-.1-1.8.6-2.4Z"/>',
    telegram: '<path d="m21 4-3 16-6-5-3 3v-4l9-8-11 6-4-2Z"/>'
  };
  const icon = id => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[id]}</svg>`;
  function render(root) {
    (root || document).querySelectorAll('[data-messengers]').forEach(box => {
      if (box.dataset.ready) return;
      box.dataset.ready = '1';
      box.classList.add('messengers');
      box.innerHTML = LINKS.map(m => `<a class="msg-link msg-${m.id}" href="${box.dataset.messengers === "secondary" ? m.href.replace("380674701595","380930197637") : m.href}" target="_blank" rel="noopener" aria-label="Написати в ${m.label}">${icon(m.id)}<span>${m.label}</span></a>`).join('');
    });
  }
  window.renderMessengers = render;
  // Кнопки поруч із «Зателефонувати» на телефоні.
  const bar = document.querySelector('.mobile-contact');
  if (bar && !bar.querySelector('[data-messengers]')) {
    const box = document.createElement('div');
    box.setAttribute('data-messengers', '');
    box.className = 'mobile-messengers';
    bar.append(box);
  }
  render();
})();
