// ---------- i18n (EN / VI) ----------
// Any element with data-en / data-vi gets its text swapped. Inputs/textareas
// use data-en-ph / data-vi-ph for placeholders. Preference is remembered
// per-browser via localStorage.
(function () {
  var STORAGE_KEY = 'ts_lang';

  function applyLang(lang) {
    document.documentElement.setAttribute('lang', lang === 'vi' ? 'vi' : 'en');
    document.querySelectorAll('[data-en]').forEach(function (el) {
      var val = el.getAttribute('data-' + lang);
      if (val !== null) el.textContent = val;
    });
    document.querySelectorAll('[data-en-ph]').forEach(function (el) {
      var val = el.getAttribute('data-' + lang + '-ph');
      if (val !== null) el.setAttribute('placeholder', val);
    });
    document.querySelectorAll('.langtoggle button').forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
  }

  function setLang(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    applyLang(lang);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var saved = 'en';
    try { saved = localStorage.getItem(STORAGE_KEY) || 'en'; } catch (e) {}
    applyLang(saved);
    document.querySelectorAll('.langtoggle button').forEach(function (btn) {
      btn.addEventListener('click', function () { setLang(btn.dataset.lang); });
    });
  });
})();

// ---------- Mini image carousels (used inside feature cards) ----------
// Each .mini-carousel holds a .mini-track of .mini-slide items and its own
// .mini-dots. Pure CSS scroll-snap does the swipe; this just syncs the dots.
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.mini-carousel').forEach(function (root) {
    var track = root.querySelector('.mini-track');
    var dotsWrap = root.querySelector('.mini-dots');
    var slides = Array.prototype.slice.call(track.children);
    if (!dotsWrap || slides.length < 2) return;

    slides.forEach(function (_, i) {
      var dot = document.createElement('button');
      dot.className = 'mini-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Photo ' + (i + 1));
      dot.addEventListener('click', function () {
        track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
      });
      dotsWrap.appendChild(dot);
    });
    var dots = Array.prototype.slice.call(dotsWrap.children);

    var timer;
    track.addEventListener('scroll', function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        var idx = Math.round(track.scrollLeft / track.clientWidth);
        dots.forEach(function (d, i) { d.classList.toggle('active', i === idx); });
      }, 60);
    });
  });
});

// ---------- Interactive cake-slice builder ----------
// Each .colorpill button carries data-target (sponge|cream|filling),
// data-color and data-shade. Clicking one sets the matching --<target> and
// --<target>-shade custom properties on the inline SVG, which its own
// <style> block already maps to fill colors — and marks that pill as the
// selected one within its own group.
document.addEventListener('DOMContentLoaded', function () {
  var svg = document.getElementById('cakeSlice');
  if (!svg) return;

  var pills = Array.prototype.slice.call(document.querySelectorAll('.pill.colorpill'));

  function applyPill(pill) {
    var target = pill.dataset.target;
    svg.style.setProperty('--' + target, pill.dataset.color);
    svg.style.setProperty('--' + target + '-shade', pill.dataset.shade);

    pills.filter(function (p) { return p.dataset.target === target; })
      .forEach(function (p) {
        var isThis = p === pill;
        p.classList.toggle('selected', isThis);
        p.setAttribute('aria-pressed', isThis ? 'true' : 'false');
      });
  }

  // Paint the SVG with whichever pill starts marked selected in each group.
  pills.filter(function (p) { return p.classList.contains('selected'); }).forEach(applyPill);

  pills.forEach(function (pill) {
    pill.addEventListener('click', function () { applyPill(pill); });
  });
});

// ---------- Floating contact button ----------
document.addEventListener('DOMContentLoaded', function () {
  var wrap = document.getElementById('fabWrap');
  var toggle = document.getElementById('fabToggle');
  if (!wrap || !toggle) return;

  function setOpen(open) {
    wrap.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  toggle.addEventListener('click', function () {
    setOpen(!wrap.classList.contains('open'));
  });

  document.addEventListener('click', function (e) {
    if (!wrap.contains(e.target)) setOpen(false);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setOpen(false);
  });
});

// ---------- Quote form: validation + submit ----------
// Submits via fetch so the page never leaves. Posts to the form's
// data-ajax-action (FormSubmit's /ajax/ endpoint) when present, which emails
// the submission straight to the owner's inbox with no backend to run.
// Validates client-side first (required fields, email shape, no past event
// dates, positive guest counts) and reports both per-field and overall errors.
document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('quote-form');
  var status = document.getElementById('form-status');
  var submitBtn = document.getElementById('quote-submit');
  if (!form) return;

  function lang() {
    return document.documentElement.getAttribute('lang') === 'vi' ? 'vi' : 'en';
  }

  var MESSAGES = {
    required: { en: 'This field is required.', vi: 'Vui lòng điền thông tin này.' },
    name: { en: 'Please enter your full name (at least 2 characters).', vi: 'Vui lòng nhập họ tên đầy đủ (ít nhất 2 ký tự).' },
    email: { en: 'Please enter a valid email address.', vi: 'Vui lòng nhập địa chỉ email hợp lệ.' },
    phone: { en: 'Please enter a valid phone number (at least 7 digits).', vi: 'Vui lòng nhập số điện thoại hợp lệ (ít nhất 7 chữ số).' },
    pastDate: { en: "That date has already passed — pick an upcoming date.", vi: 'Ngày này đã qua — vui lòng chọn ngày sắp tới.' },
    guests: { en: 'Enter a guest count of 1 or more.', vi: 'Nhập số lượng khách từ 1 trở lên.' },
    message: { en: 'Let us know a bit about what you need (at least 10 characters).', vi: 'Vui lòng cho biết bạn cần gì (ít nhất 10 ký tự).' },
    sendingFail: { en: 'Something went wrong sending your request.', vi: 'Có lỗi xảy ra khi gửi yêu cầu.' },
    timeout: { en: 'This is taking too long — your connection may be slow or down.', vi: 'Quá trình gửi mất quá nhiều thời gian — có thể do kết nối mạng.' },
    emailDirectly: { en: 'try again, or email us directly at', vi: 'thử lại, hoặc email trực tiếp cho chúng tôi tại' },
    sending: { en: 'Sending…', vi: 'Đang gửi…' },
    success: { en: "Thanks! We'll follow up by email soon.", vi: 'Cảm ơn bạn! Chúng tôi sẽ phản hồi qua email sớm.' }
  };
  function t(key) { return MESSAGES[key][lang()]; }

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var PHONE_RE = /^[0-9+()\-.\s]{7,}$/;

  function fieldWrap(input) { return input.closest('.field'); }
  function errorEl(input) {
    var wrap = fieldWrap(input);
    return wrap ? wrap.querySelector('.field-error') : null;
  }
  function setError(input, msg) {
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    var el = errorEl(input);
    if (el) el.textContent = msg || '';
  }
  function clearAllErrors() {
    form.querySelectorAll('.field-error').forEach(function (el) { el.textContent = ''; });
    form.querySelectorAll('[aria-invalid]').forEach(function (el) { el.setAttribute('aria-invalid', 'false'); });
  }

  function validate() {
    clearAllErrors();
    var firstInvalid = null;
    function invalid(input, msg) {
      setError(input, msg);
      if (!firstInvalid) firstInvalid = input;
    }

    var name = form.elements['name'];
    if (!name.value.trim()) invalid(name, t('required'));
    else if (name.value.trim().length < 2) invalid(name, t('name'));

    var email = form.elements['email'];
    if (!email.value.trim()) invalid(email, t('required'));
    else if (!EMAIL_RE.test(email.value.trim())) invalid(email, t('email'));

    var phone = form.elements['phone'];
    var phoneDigits = phone.value.replace(/\D/g, '');
    if (!phone.value.trim()) invalid(phone, t('required'));
    else if (!PHONE_RE.test(phone.value.trim()) || phoneDigits.length < 7) invalid(phone, t('phone'));

    var eventDate = form.elements['event_date'];
    if (eventDate.value) {
      var picked = new Date(eventDate.value + 'T00:00:00');
      var today = new Date(); today.setHours(0, 0, 0, 0);
      if (picked < today) invalid(eventDate, t('pastDate'));
    }

    var guests = form.elements['guest_count'];
    if (guests.value && (isNaN(guests.value) || parseInt(guests.value, 10) < 1)) {
      invalid(guests, t('guests'));
    }

    var message = form.elements['message'];
    if (!message.value.trim()) invalid(message, t('required'));
    else if (message.value.trim().length < 10) invalid(message, t('message'));

    // Honeypot: if filled, silently treat as invalid without revealing why (bot trap).
    var honey = form.elements['_honey'];
    if (honey && honey.value) firstInvalid = firstInvalid || honey;

    return firstInvalid;
  }

  // Clear a field's error as soon as the person fixes it.
  ['name', 'email', 'phone', 'event_date', 'guest_count', 'message'].forEach(function (name) {
    var input = form.elements[name];
    if (input) input.addEventListener('input', function () { setError(input, ''); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var firstInvalid = validate();
    if (firstInvalid) {
      if (status) { status.textContent = ''; status.classList.remove('error'); }
      if (firstInvalid !== form.elements['_honey']) {
        firstInvalid.focus();
        firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    var action = form.dataset.ajaxAction || form.getAttribute('action') || '';
    var controller = ('AbortController' in window) ? new AbortController() : null;
    var timeoutId = controller ? setTimeout(function () { controller.abort(); }, 15000) : null;

    if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = t('sending'); }
    if (status) { status.textContent = ''; status.classList.remove('error'); }

    fetch(action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
      signal: controller ? controller.signal : undefined
    })
      .then(function (res) {
        if (timeoutId) clearTimeout(timeoutId);
        if (!res.ok) throw new Error('bad-status');
        if (status) status.textContent = t('success');
        form.reset();
      })
      .catch(function (err) {
        console.log('test', err);
        if (timeoutId) clearTimeout(timeoutId);
        if (!status) return;
        status.classList.add('error');
        var reason = (err && err.name === 'AbortError') ? t('timeout') : t('sendingFail');
        status.innerHTML = reason + ' ' + t('emailDirectly') + ' <a href="mailto:lien.nguyen5486@gmail.com">lien.nguyen5486@gmail.com</a>.';
      })
      .finally(function () {
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = submitBtn.getAttribute('data-' + lang()) || 'Send Quote Request'; }
      });
  });
});

// ---------- Gallery carousel (homepage) ----------
// .gcarousel > .gtrack of .gslide items; prev/next buttons scroll one slide
// and disable themselves at either end. Swipe/drag works natively (scroll-snap).
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.gcarousel').forEach(function (root) {
    var track = root.querySelector('.gtrack');
    var prev = root.querySelector('[data-gc-prev]');
    var next = root.querySelector('[data-gc-next]');
    if (!track) return;

    function stepSize() {
      var slide = track.firstElementChild;
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return slide ? slide.getBoundingClientRect().width + gap : track.clientWidth;
    }
    function update() {
      if (prev) prev.disabled = track.scrollLeft <= 2;
      if (next) next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    }
    if (prev) prev.addEventListener('click', function () { track.scrollBy({ left: -stepSize(), behavior: 'smooth' }); });
    if (next) next.addEventListener('click', function () { track.scrollBy({ left: stepSize(), behavior: 'smooth' }); });

    var timer;
    track.addEventListener('scroll', function () { clearTimeout(timer); timer = setTimeout(update, 50); });
    window.addEventListener('resize', update);
    update();
  });
});

// ---------- Marquee (continuous loop) ----------
// <div data-marquee data-speed="45"> holds one .marquee-set. We repeat that set enough
// times to fill the screen plus one extra, then slide the track left by exactly one set's
// width and start over, so the loop never shows a gap or a jump.
document.addEventListener('DOMContentLoaded', function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-marquee]').forEach(function (root) {
    var track = root.querySelector('.marquee-track');
    var first = track && track.querySelector('.marquee-set');
    if (!first || reduce) return;                       // reduced motion: stays a swipeable strip
    var speed = parseFloat(root.getAttribute('data-speed')) || 45;   // pixels per second
    function build() {
      Array.prototype.forEach.call(track.querySelectorAll('.marquee-set.is-clone'), function (n) { n.remove(); });
      var w = first.getBoundingClientRect().width;
      if (!w) return;
      var sets = Math.ceil(root.clientWidth / w) + 1;
      for (var i = 1; i < Math.max(sets, 2); i++) {
        var clone = first.cloneNode(true);
        clone.classList.add('is-clone');
        clone.setAttribute('aria-hidden', 'true');
        track.appendChild(clone);
      }
      track.style.setProperty('--set-w', w + 'px');
      track.style.animationDuration = (w / speed) + 's';
      root.classList.add('is-live');
    }
    build();
    window.addEventListener('load', build);
    var t;
    window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(build, 150); });
  });
});

// ---------- Count-up numbers ----------
// Each <span class="count" data-to="1000"> counts from 0 to its target the first time its
// [data-countup] group scrolls into view. The final numbers are already in the HTML, so
// without JavaScript (or with "reduce motion") they simply show their final value.
document.addEventListener('DOMContentLoaded', function () {
  var groups = document.querySelectorAll('[data-countup]');
  if (!groups.length || !('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var DURATION = 1800;   // milliseconds
  function fmt(n) { return Math.round(n).toLocaleString('en-US'); }
  function ease(t) { return 1 - Math.pow(1 - t, 3); }   // fast start, gentle finish

  // wait for the web fonts, so the reserved width matches the final digits
  var ready = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
  ready.then(function () { Array.prototype.forEach.call(groups, setup); });

  function setup(group) {
    var counters = Array.prototype.slice.call(group.querySelectorAll('.count[data-to]'));
    group.classList.add('is-armed');
    counters.forEach(function (el) {
      el.style.display = 'inline-block';
      el.style.minWidth = el.offsetWidth + 'px';   // keep the width steady while the digits change
      el.style.textAlign = 'right';
      el.textContent = '0';
    });

    function run() {
      group.classList.add('is-in');
      var start = null, marked = [];
      function frame(ts) {
        if (start === null) start = ts;
        var done = true;
        counters.forEach(function (el, i) {
          var t = Math.min(Math.max((ts - start - i * 140) / DURATION, 0), 1);   // small stagger
          el.textContent = fmt(parseFloat(el.getAttribute('data-to')) * ease(t));
          if (t < 1) done = false;
          else if (marked.indexOf(i) === -1) { marked.push(i); var card = el.closest('.stat'); if (card) card.classList.add('done'); }
        });
        if (!done) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }

    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) { io.disconnect(); run(); }
    }, { threshold: 0.4 });
    io.observe(group);
  }
});
