// Standalone enhancements for the pre-rendered navigation and contact controls.
'use strict';
(() => {
  const menu = document.querySelector('#mobile-navigation');
  const trigger = document.querySelector('.menu-button');
  if (menu && trigger && typeof menu.showModal === 'function') {
    let oldOverflow = '';
    const close = () => { if (menu.open) menu.close(); };
    menu.querySelector('.icon-button').addEventListener('click', close);
    for (const link of menu.querySelectorAll('a')) link.addEventListener('click', close);
    trigger.addEventListener('click', () => {
      oldOverflow = document.body.style.overflow;
      menu.showModal();
      trigger.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      menu.querySelector('button').focus();
    });
    menu.addEventListener('close', () => {
      trigger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = oldOverflow;
      trigger.focus({ preventScroll: true });
    });
    menu.addEventListener('click', event => {
      if (event.target !== menu) return;
      const b = menu.getBoundingClientRect();
      if (event.clientX < b.left || event.clientX > b.right || event.clientY < b.top || event.clientY > b.bottom) close();
    });
    menu.addEventListener('keydown', event => {
      if (event.key !== 'Tab') return;
      const items = menu.querySelectorAll('button:not([disabled]),a[href]');
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });
    matchMedia('(min-width: 900px)').addEventListener('change', event => { if (event.matches) close(); });
    trigger.style.visibility = 'visible';
  } else if (menu) {
    menu.hidden = true;
    const nav = document.querySelector('.desktop-nav').cloneNode(true);
    nav.className = 'nojs-nav';
    document.querySelector('header.site-header').after(nav);
  }
  const copy = document.querySelector('.copy-email button');
  if (copy) {
    copy.style.removeProperty('display');
    const message = document.querySelector('.copy-status');
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(document.querySelector('.email-address').textContent.trim());
        message.textContent = 'Email address copied.';
      } catch {
        message.textContent = 'Copy unavailable. Select the email address above to copy it.';
      }
    });
  }
})();
