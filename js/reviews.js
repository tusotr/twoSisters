// Builds the review cards from window.REVIEWS (js/reviews-data.js).
// Loads before js/script.js so the carousel arrows see the cards.
(function () {
  'use strict';
  var track = document.getElementById('reviewTrack');
  var data = window.REVIEWS || [];
  if (!track || !data.length) return;

  var esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z"/></svg>';
  var STAR_OFF = STAR.replace('fill="currentColor"', 'fill="none" stroke="currentColor" stroke-width="1.6"');

  track.innerHTML = data.map(function (r) {
    var n = Math.max(0, Math.min(5, Math.round(r.rating || 5)));
    var stars = new Array(n + 1).join(STAR) + new Array(5 - n + 1).join(STAR_OFF);
    return '<figure class="rcard">' +
      '<div class="stars" role="img" aria-label="' + n + ' out of 5 stars">' + stars + '</div>' +
      '<blockquote lang="' + (r.lang === 'vi' ? 'vi' : 'en') + '">' + esc(r.text) + '</blockquote>' +
      '<figcaption class="who"><strong>' + esc(r.name) + '</strong>' + (r.detail ? '<span>' + esc(r.detail) + '</span>' : '') + '</figcaption>' +
      (r.dummy ? '<span class="sample" data-en="sample review" data-vi="đánh giá mẫu">sample review</span>' : '') +
      '</figure>';
  }).join('');
})();
