// Gallery page: builds the grid from window.GALLERY (js/gallery-data.js).
// Tag filter chips, a masonry layout that stays stable as more photos load,
// "Show more" paging, and a full-size photo viewer.
(function () {
  'use strict';
  const D = window.GALLERY || { tags: [], items: [] };
  const PAGE = 36;                 // photos shown per "page"
  const FULL = 'images/gallery/', THUMB = 'images/gallery/thumbs/';

  const $ = (s) => document.querySelector(s);
  const grid = $('#galleryGrid'), chipsEl = $('#chips'), emptyEl = $('#galleryEmpty'), moreWrap = $('#galleryMoreWrap'), moreBtn = $('#galleryMore'), countEl = $('#galleryCount');
  if (!grid) return;

  const lang = () => (document.documentElement.getAttribute('lang') === 'vi' ? 'vi' : 'en');
  const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const tagInfo = {};
  D.tags.forEach((t) => { tagInfo[t.key] = t; });
  const tagLabel = (key, l) => (tagInfo[key] ? tagInfo[key][l || lang()] : key);
  const items = D.items.filter((it) => it && it.file);
  items.forEach((it) => { it.tags = Array.isArray(it.tags) ? it.tags : []; });

  let currentTag = 'all', filtered = items, shown = 0, colCount = 0, cols = [], heights = [];

  // ---------- chips ----------
  const has = (it, tag) => tag === 'all' || it.tags.indexOf(tag) !== -1;
  function buildChips() {
    const chip = (key, en, vi) => {
      const n = items.filter((it) => has(it, key)).length;
      return '<button class="chip' + (key === 'all' ? ' active' : '') + '" type="button" data-filter="' + esc(key) + '" aria-pressed="' + (key === 'all') + '">' +
        '<span data-en="' + esc(en) + '" data-vi="' + esc(vi) + '">' + esc(lang() === 'vi' ? vi : en) + '</span><em class="count">' + n + '</em></button>';
    };
    chipsEl.innerHTML = chip('all', 'All', 'Tất Cả') + D.tags.map((t) => chip(t.key, t.en, t.vi)).join('');
    chipsEl.addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (b) applyFilter(b.dataset.filter, true); });
  }

  // ---------- masonry (shortest column first, so existing photos never move) ----------
  const mq = window.matchMedia('(min-width: 720px)');
  function itemEl(it, i) {
    const first = tagLabel(it.tags[0], 'en'), firstVi = tagLabel(it.tags[0], 'vi');
    const title = it.en || it.file, titleVi = it.vi || title;
    const fig = document.createElement('figure');
    fig.className = 'g-item';
    fig.dataset.i = i;
    fig.innerHTML =
      '<button class="g-open" type="button"><img src="' + THUMB + encodeURI(it.file) + '"' + (it.w && it.h ? ' width="' + it.w + '" height="' + it.h + '"' : '') +
      ' loading="' + (i < 6 ? 'eager' : 'lazy') + '" decoding="async" alt="' + esc(it.alt || title) + '"></button>' +
      '<figcaption class="g-cap">' + (it.tags.length ? '<p class="g-tag" data-en="' + esc(first) + '" data-vi="' + esc(firstVi) + '">' + esc(lang() === 'vi' ? firstVi : first) + '</p>' : '') +
      '<p class="g-title" data-en="' + esc(title) + '" data-vi="' + esc(titleVi) + '">' + esc(lang() === 'vi' ? titleVi : title) + '</p></figcaption>';
    return fig;
  }
  function place(it, i) {
    const k = heights.indexOf(Math.min.apply(null, heights));
    cols[k].appendChild(itemEl(it, i));
    heights[k] += (it.w && it.h ? it.h / it.w : 1.25) + 0.03;
  }
  function rebuild() {
    colCount = mq.matches ? 3 : 2;
    grid.innerHTML = '';
    cols = []; heights = [];
    for (let c = 0; c < colCount; c++) { const d = document.createElement('div'); d.className = 'g-col'; grid.appendChild(d); cols.push(d); heights.push(0); }
    for (let i = 0; i < shown; i++) place(filtered[i], i);
  }
  function showMore() {
    const next = Math.min(filtered.length, shown + PAGE);
    for (let i = shown; i < next; i++) place(filtered[i], i);
    shown = next;
    updateMore();
  }
  function updateMore() {
    const left = filtered.length - shown;
    moreWrap.hidden = left <= 0;
    const en = 'Showing ' + shown + ' of ' + filtered.length, vi = 'Đang hiển thị ' + shown + ' / ' + filtered.length;
    countEl.setAttribute('data-en', en); countEl.setAttribute('data-vi', vi);
    countEl.textContent = lang() === 'vi' ? vi : en;
  }

  // ---------- filter ----------
  function applyFilter(tag, updateUrl) {
    if (tag !== 'all' && !D.tags.some((t) => t.key === tag)) tag = 'all';
    currentTag = tag;
    filtered = items.filter((it) => has(it, tag));
    shown = Math.min(filtered.length, PAGE);
    rebuild();
    updateMore();
    chipsEl.querySelectorAll('.chip').forEach((c) => {
      const on = c.dataset.filter === tag;
      c.classList.toggle('active', on); c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    emptyEl.hidden = filtered.length !== 0;
    if (updateUrl && window.history && history.replaceState) history.replaceState(null, '', tag === 'all' ? location.pathname : '?tag=' + encodeURIComponent(tag));
  }
  moreBtn.addEventListener('click', showMore);
  const onBreakpoint = () => { if ((mq.matches ? 3 : 2) !== colCount) rebuild(); };
  if (mq.addEventListener) mq.addEventListener('change', onBreakpoint); else mq.addListener(onBreakpoint);

  buildChips();
  let initial = 'all';
  try { initial = new URLSearchParams(location.search).get('tag') || 'all'; } catch (e) {}
  applyFilter(initial, false);

  // ---------- full-size viewer (walks through every photo in the current filter) ----------
  const lb = $('#lightbox');
  if (!lb) return;
  const lbImg = $('#lbImg'), lbTag = $('#lbTag'), lbText = $('#lbText');
  const btnClose = lb.querySelector('.lb-close'), btnPrev = lb.querySelector('.lb-prev'), btnNext = lb.querySelector('.lb-next');
  let idx = 0, lastFocus = null;

  function show(i) {
    idx = (i + filtered.length) % filtered.length;
    const it = filtered[idx], l = lang();
    lbImg.src = FULL + encodeURI(it.file);
    lbImg.alt = it.alt || it.en || '';
    lbTag.textContent = it.tags.length ? tagLabel(it.tags[0], l) : '';
    lbText.textContent = (l === 'vi' ? it.vi : it.en) || it.en || '';
    [idx - 1, idx + 1].forEach((n) => { const o = filtered[(n + filtered.length) % filtered.length]; if (o) new Image().src = FULL + encodeURI(o.file); });
  }
  function open(i) {
    lastFocus = document.activeElement;
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    show(i);
    btnClose.focus();
  }
  function close() {
    lb.hidden = true;
    document.body.style.overflow = '';
    lbImg.removeAttribute('src');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  grid.addEventListener('click', (e) => {
    const fig = e.target.closest('.g-item');
    if (fig && e.target.closest('.g-open')) open(+fig.dataset.i);
  });
  btnClose.addEventListener('click', close);
  btnPrev.addEventListener('click', () => show(idx - 1));
  btnNext.addEventListener('click', () => show(idx + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(idx - 1);
    else if (e.key === 'ArrowRight') show(idx + 1);
    else if (e.key === 'Tab') {
      const f = [btnClose, btnPrev, btnNext], pos = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(pos + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
  let startX = null;
  lb.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX; startX = null;
    if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
  }, { passive: true });
})();
