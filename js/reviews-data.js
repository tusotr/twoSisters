// Customer reviews shown in the homepage "reviews" section.
//
// *** THESE ARE SAMPLE (DUMMY) REVIEWS FOR DESIGN ONLY. ***
// Replace them with real customer reviews (with permission) before the site goes live, and
// delete `dummy: true` from each one — reviews marked dummy show a small "sample review" tag.
// Publishing made-up reviews as if they were real can break consumer-protection rules.
//
// Each review:
//   rating – 1 to 5 stars
//   text   – what the customer said (write it in the language they used)
//   lang   – 'en' or 'vi' (the language of the text)
//   name   – shown under the review, e.g. "Linda T."
//   detail – what they ordered / where, e.g. "Wedding cake · Tampa"
window.REVIEWS = [
  { rating: 5, lang: 'en', dummy: true,
    text: 'The cake looked exactly like our inspiration photo and tasted even better. Our guests kept asking where it came from!',
    name: 'Linda T.', detail: 'Wedding cake · Tampa' },
  { rating: 5, lang: 'en', dummy: true,
    text: 'The matcha bar was the hit of the party. The baristas were so friendly and the whole setup was beautiful.',
    name: 'Michael & Anh', detail: 'Matcha bar · Clearwater' },
  { rating: 5, lang: 'vi', dummy: true,
    text: 'Bánh bông lan trứng muối ngon quá, mềm và đúng vị. Cả nhà ăn hết sạch luôn!',
    name: 'Chị Hương', detail: 'Bông lan trứng muối · Tampa' },
  { rating: 5, lang: 'en', dummy: true,
    text: 'I ordered a mâm cúng set for my baby full month celebration. Everything was fresh and arranged so nicely.',
    name: 'Kim N.', detail: 'Mâm cúng · Brandon' },
  { rating: 5, lang: 'en', dummy: true,
    text: 'The macarons and dessert table made our baby shower feel so special. Easy to work with from start to finish.',
    name: 'Priya S.', detail: 'Sweet table · Riverview' },
  { rating: 5, lang: 'vi', dummy: true,
    text: 'Mâm quả đám cưới đẹp và chu đáo, gia đình hai bên đều khen.',
    name: 'Anh Tuấn', detail: 'Mâm quả · Tampa' }
];
