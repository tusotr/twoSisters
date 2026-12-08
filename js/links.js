// Payment page: "Copy number" button for the Zelle phone number, and the optional Venmo link.
(function () {
  'use strict';
  // Optional "Open in Venmo" button, shown only if a username is set on #venmoCard (data-venmo-user).
  const vc = document.getElementById('venmoCard');
  if (vc) {
    const user = (vc.getAttribute('data-venmo-user') || '').replace(/^@/, '').trim();
    const link = document.getElementById('venmoLink');
    if (user && link) {
      link.href = 'https://venmo.com/u/' + encodeURIComponent(user);
      document.getElementById('venmoHandle').textContent = '@' + user;
      link.hidden = false;
    }
  }

  const btn = document.getElementById('copyZelle');
  const num = document.getElementById('zelleNumber');
  if (!btn || !num) return;
  const lang = () => (document.documentElement.getAttribute('lang') === 'vi' ? 'vi' : 'en');
  let timer;

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise((resolve, reject) => {           // fallback for plain http / older browsers
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy') ? resolve() : reject(new Error('copy failed')); } catch (e) { reject(e); }
      ta.remove();
    });
  }

  btn.addEventListener('click', () => {
    copyText(num.dataset.copy).then(() => {
      btn.textContent = btn.getAttribute('data-' + lang() + '-done');
      clearTimeout(timer);
      timer = setTimeout(() => { btn.textContent = btn.getAttribute('data-' + lang()); }, 2000);
    }).catch(() => {
      // Couldn't copy automatically: select the number so it can be copied by hand.
      const r = document.createRange(); r.selectNodeContents(num);
      const s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
    });
  });
})();
