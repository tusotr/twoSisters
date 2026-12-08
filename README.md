# Two Sisters Tampa — Landing Page

A static, no-build landing page (HTML/CSS/vanilla JS only). No server, database,
or framework required — which is what makes it free to host and fast to load.

```
two-sisters-site/
├── index.html      ← homepage: feature sections, each with a small swipeable
│                      image carousel + elegant caption overlay
├── menu.html       ← full menu with prices, incl. the new Mâm Cúng section
├── css/style.css   ← shared styles for both pages
├── js/script.js    ← EN/VI language switch, mini-carousel logic, quote form
├── images/         ← logo.png, hero.svg, and one folder per section (1.svg/2.svg/3.svg placeholders)
└── README.md
```

## 0. Swapping in your own photos

Every feature section on `index.html` shows a small 3-photo carousel with a
caption over each image, currently filled with dashed-border placeholders.
Images live one folder per section: `images/cakes/`, `images/sweet-table/`,
`images/mini-pastries/`, `images/bong-lan/`, `images/signature/`,
`images/matcha-bar/`, `images/coffee-bar/`, `images/mam-cung/`, `images/events/`
— each with `1.svg`, `2.svg`, `3.svg`.

To add a real photo: drop it into the matching folder (e.g.
`images/cakes/1.jpg`) and update that `<img src="...">` in `index.html`. Square
or 4:3 photos (~1200×900px) work best; compress first at
https://squoosh.app (free).

## 0.5 Vietnamese / English toggle

Both pages have an **EN / VI** switch in the header. It's plain JavaScript with
no dependency: translatable text carries `data-en="…" data-vi="…"` attributes,
and `js/script.js` swaps `textContent` on click, remembering the choice in the
visitor's browser (`localStorage`). To add or edit a translation, find the
element in the HTML and edit its `data-en` / `data-vi` values (and its visible
fallback text, which is the initial English shown before the script runs).

Menu item names, flavors, and ingredient tags are currently shown in
English/loanword form only (common on bilingual dessert menus) to keep the
file size and translation workload manageable — headings, descriptions, buttons,
the quote form, and the whole new Mâm Cúng section are fully bilingual. Extend
further sections the same way if you'd like full item-level translation.

## 0.15 Reviews (homepage)

A lime "What customers say" section under the gallery: cream review cards with 5-star rows
(no photos/avatars), the reviewer's name and what they ordered, a swipeable carousel on phones
and arrow buttons on desktop (3 cards at a time on wide screens). The text of each review is
kept in the language the customer wrote it in.

**The reviews currently in `js/reviews-data.js` are SAMPLE reviews, made up for design only**,
and each shows a small "sample review" tag so they can't be mistaken for real ones. Before the
site goes live, replace them with real customer reviews (with the customer's permission) and
delete `dummy: true` from each. Publishing made-up reviews as if they were real can break
consumer-protection rules.

To change them, edit the list in `js/reviews-data.js` (`rating`, `text`, `lang` = `'en'` or
`'vi'`, `name`, `detail`); add or remove lines freely.

## 0.1 Stats band (homepage)

"Sweet milestones": four tilted, outlined cards on dark green — **1,000+ orders, 1,200+ cakes,
200+ catering, 100+ wedding cakes** — each with its own sticker poking out of the top, plus a few
floating hearts and sparkles behind. When the band scrolls into view (once per visit) the cards
pop in one after another while the numbers count up from 0; each number bounces and its sticker
waves when it reaches its total. Hovering a card straightens it and makes the sticker wave.
Visitors with "reduce motion" turned on, or JavaScript off, just see the finished cards.
Labels are bilingual (EN/VI).

To change a number or label, edit the `<section class="stats"` block in `index.html`: change
`data-to="1000"` (what it counts to), the same number written inside the span (what shows without
animation) and the `sr` text for screen readers. To change a sticker, swap the `src` of that card's
`<img class="stat-stk">` for another file in `images/stickers/`. Counting speed: `DURATION` in the
"Count-up numbers" block of `js/script.js`. Card colours and tilt: the `.stat` rules in
`css/style.css`.

## 0.2 Sticker marquee (homepage)

The band under the homepage hero slides your 13 stickers (`images/stickers/*.webp`) across
the screen in a continuous loop with no gap or jump. It pauses while the mouse is over it,
and for visitors who have "reduce motion" turned on it becomes a strip they can swipe instead.

The list lives once in `index.html` (the `<div class="marquee" data-marquee ...>` block);
`js/script.js` repeats it to fill the screen. To change it:
- **Add a sticker:** put a transparent PNG/WebP (about 300px tall) in `images/stickers/` and add
  one `<img>` line like the others, with `style="--h:<its pixel height>"` so sizes stay in
  proportion. Remove or reorder lines to change the set.
- **Speed:** change `data-speed` (pixels per second; higher = faster).
- **Size:** `--ms` at the top of the `.marquee` rules in `css/style.css`.

The stickers were cleaned (tiny leftover slivers from neighbouring stickers removed), trimmed
and converted to WebP, about 300 KB in total instead of 2.3 MB.

## 0.3 Theme and colour palette

The site uses your brand palette, set once at the top of `css/style.css` (`:root`):

| Colour | Hex | Used for |
|---|---|---|
| Signature Sage Green | `#91A67C` | navigation, card and section outlines, accents |
| Deep Olive Green | `#536747` | buttons, links, headings, dark sections |
| Butter Yellow | `#F4D477` | highlights, hover states, promotions, decorative details |
| Vanilla Cream | `#FFF9ED` | main page background |
| Warm Beige | `#EDE3D4` | secondary / product sections |
| Chocolate Brown | `#705449` | body text and the footer |
| Soft White | `#FFFDFA` | product and review cards, clean spaces |

Change a colour in `:root` (`--sage`, `--olive`, `--butter`, `--cream`, `--beige`, `--brown`,
`--paper`) and the whole site follows. (Older names like `--green`, `--lime` and `--plum` are
kept as aliases of these.) Sage on cream is only about 2.5:1 contrast, so it is used for outlines
and accents, never for text; text is brown or olive, and text on olive buttons is cream.

Shapes and details follow the Pistakio-style look: pill buttons with a circular arrow, outlined
rounded cards, scalloped edges on beige sections, lowercase menu/buttons, uppercase condensed
headings, a scrolling sticker band and an announcement bar on the homepage.

**Fonts:** headings use **Archivo** (heavy, condensed) and body text **Lora**. To change them, edit
`--serif` (headings) and `--sans` (body) in `:root` and the Google Fonts `<link>` in each page.

The announcement bar text is in the `.announce` block at the top of `index.html`, `menu.html`
and `gallery.html`. The order-confirmation email template keeps its own look (it has to work
inside email apps). The category colours on the customers calendar are separate and unchanged.

## 0.4 Link page (links.html) and payment page (pay.html)

**links.html** is the "link in bio" page: your logo and name, four big buttons — **Home**,
**Menu & prices**, **Gallery** and **Pay** — each with its own sticker, then Messenger,
Instagram and Facebook side by side, and your phone number. Bilingual EN/VI, built for phones.
Use `https://twosistertampa.com/links.html` as the link in your Instagram and Facebook bios.
To change a sticker, swap the `src` of that button's `<img class="l-stk">` for another file in
`images/stickers/`. Social links are the `href`s in the "Message & follow" block.

**pay.html** has two cards:
- **Zelle** — your phone number with a **Copy number** button and three short steps. To change
  the number, edit the number shown *and* its `data-copy` value (digits only) on the line marked
  `zelleNumber`. Use the phone number your Zelle account is registered with. Zelle can't be
  opened from a link, so customers pay inside their own bank app.
- **Venmo QR** — save your Venmo QR code image as **`images/pay/venmo-qr.png`** (in the Venmo
  app: your profile → QR code → My Code → save/share; a square image, at least 480×480px). The
  Venmo card stays hidden until that file exists, so visitors never see an empty box. Optional:
  type your Venmo username (no @) into `data-venmo-user=""` on the `venmoCard` section to also
  show an "Open in Venmo" button.

## 0.5b Interactive cake builder (menu.html, Custom Cakes section)

The Custom Cakes section now has a live cake-slice preview built from your
`cake-slice-cute.svg`, inlined directly into `menu.html` so JavaScript can
recolor it. The flavor, cream, and filling pills are now clickable buttons —
each one carries `data-target` (`sponge` / `cream` / `filling`),
`data-color`, and `data-shade`. Clicking a pill sets that layer's
`--sponge`/`--cream`/`--filling` CSS variables on the SVG (the same variables
the file's own `<style>` block already declares) and marks that pill as
selected within its group. "Custom Details" pills (Fondant, Floral, Vintage,
etc.) are left as plain, non-interactive tags since they're techniques, not
colors.

To change a color: edit that pill's `data-color`/`data-shade` in `menu.html`.
To add a flavor/cream/filling: copy an existing `<button class="pill
colorpill" ...>` line with a new name and two hex colors — no JS changes
needed. Logic lives in `js/script.js` under "Interactive cake-slice builder".

## 0.55 Product card photos (menu.html)

Each priced item card shows its photo on the right side of the card, fading into the card
colour towards the text. The photo for an item is `images/menu-items/<item-name>.jpg`.
There are no generated placeholder pictures: a card whose file doesn't exist yet simply shows
as a plain text card, and **the photo appears automatically as soon as you add a file with the
right name** to `images/menu-items/` (no code changes).

**Photos in place now (cropped from your own pictures):** `macarons`, `cupcakes`,
`dessert-shooters`, `decorated-cream-puffs`, `craquelin-choux`, `butter-croissant`.
Please check them — and replace any with a better close-up (same file name) whenever you like.

**Still needing a photo (add a JPG with exactly this name):**
- `tiramisu-cups.jpg`
- `jelly-cups.jpg`
- `cookies.jpg`
- `custom-icing-cookies.jpg`
- `fruit-tarts.jpg`
- `cheesecake-bites.jpg`
- `mini-basque-cheesecakes.jpg`
- `fresh-pineapple-cookies.jpg`
- `mini-shio-pan.jpg`
- `mini-butter-croissants.jpg`
- `mini-pain-au-chocolat.jpg`
- `mini-filled-croissants.jpg`
- `mini-dubai-chocolate-croissants.jpg`
- `pain-au-chocolat.jpg`
- `filled-specialty-croissant.jpg`
- `dubai-chocolate-croissant.jpg`
- `osaka-ham-gruyere.jpg`
- `pistachio-new-york-roll.jpg`
- `fruit-shaped-entremets.jpg`
- `tiramisu-douyin.jpg`

Use a landscape or square photo with the subject near the centre or right (about 600×500px,
compressed at https://squoosh.app) — the left third of the picture fades away. To change the
fade, edit the `mask-image` gradient and `width` in `.card.has-bg .card-bg` in `css/style.css`.

## 0.10 Shared cloud database (Supabase)

By default `customers.html` saves in the browser (see 0.9). To share one live
list between both of you on any device, connect a free Supabase project. The
site stays a static site; there is no server for you to run.

**One-time setup (~15 minutes)**
1. Create a free project at https://supabase.com (remember the database password).
2. **SQL Editor → New query**: open `supabase/schema.sql` from this folder, change
   the emails in section 1 to the real login emails, paste it all in and press
   **Run**. This creates the customers table, a private pictures bucket, and the
   rules that let only those emails in.
3. **Authentication → Sign In / Providers**: turn **off** "Allow new users to
   sign up". This matters: otherwise anyone could create an account.
4. **Authentication → Users → Add user → Create new user**: add an email and
   password for each person, with **Auto Confirm User** ticked.
5. **Project Settings → API** (or "API Keys"): copy the **Project URL** and the
   **anon / public** key into `js/config.js`. The anon key is meant to be public;
   the login plus the rules in step 2 are what protect the data.
6. Upload the site. Opening `customers.html` now shows a sign-in screen.

On the first sign-in, if you had customers saved in that browser, a yellow
banner offers to upload them to the cloud. Pictures go to the private
`customer-pictures` bucket (5 MB limit per picture).

**Already set up an earlier version?** Run the line near the top of
`supabase/schema.sql` that begins `alter table public.customers add column if
not exists items` once in the SQL Editor so orders can save their price
breakdown.

**Troubleshooting: "new row violates row-level security policy for table customers"**
The database only lets the emails listed in its `staff` table save or read customers. This error
(or a customer list that stays empty) means the email you signed in with isn't on that list —
usually because the email in `supabase/schema.sql` wasn't changed before running it, or a
second person was added under Authentication → Users but not to the staff list. The page now
shows a red banner with the exact fix. In Supabase → SQL Editor you can check and repair it:

```sql
select email from auth.users;     -- the logins that exist
select email from public.staff;   -- the logins allowed to use the app
insert into public.staff (email) values ('the-email-you-sign-in-with') on conflict do nothing;
```

It takes effect immediately; just try saving again (no need to sign out). If the email is
already listed, also check you ran the whole `schema.sql` (the policies at the end are what
make the rule work).

**Things to know**
- Do step 3 and 4 before sharing the link, and keep the staff list in step 2 to
  people you trust: they can read and change every customer.
- The free Supabase plan pauses a project after about a week with no activity;
  opening the page after a pause may need a restore click in the Supabase
  dashboard. Check Supabase's current pricing/limits before relying on the free
  plan for real orders, and keep making **Export backup** files.
- Sign out with the button in the header. Compose email uses the same sign-in.
- "Send email" on the compose page still uses its own EmailJS setup (0.8); the
  EmailJS public key remains visible in the page code, so keep the admin pages
  behind a login or Cloudflare Access.
- This code was tested against a simulated Supabase server, not a live project.
  Do a quick check after setup: sign in, add a customer with a picture, reload,
  and open it again on a second device.

## 0.9 Customers (customers.html — internal page)

Open `customers.html` (not linked from the public site, marked `noindex`).

- **+ New customer** opens a form: name, Facebook chat link, phone, email,
  delivery date, order category (pick several; type a new one to add it),
  detail, reference pictures, note, total. Only the name is required; the other
  fields are checked for a sensible format if filled in.
- The **table** shows name, Facebook chat (clickable), order category,
  delivery date and total. Search looks through every field. Filters: category
  and delivery date (upcoming / next 7 days / this month / past / none), plus
  sort. The line above the table shows the count and the total of what's
  currently shown. Each row has a delete button.
- The form's **Price breakdown** works like the compose page's price lines, but
  each line starts from the menu: pick an item (grouped by menu section, with its
  price shown), set the quantity, and adjust the price each if needed. "Custom
  item…" lets you type anything (delivery fee, discount as a negative price,
  and so on). Items sold by the dozen start at 12 and show a reminder if you go
  lower. The **Total** is added up for you; if there are no items you can still
  type a total by hand. When you press **Compose email →**, these lines are
  copied into the email's price breakdown. The list of items and prices lives in
  `js/menu-data.js` — **keep it in step with `menu.html` when you change a price.**
- A **calendar** sits above the table and shows every order on its delivery
  date. Each order takes the color of its first category (extra categories show
  as small dots; orders with no category are grey). The same colors are used on
  the category tags in the table and the form. On a phone, days show colored dots
  and tapping a day lists its orders underneath. Click an order to open it, use
  "+ Add an order on this day" to start a new one with that date filled in, and
  use the legend to filter by category (it changes the same Category filter as
  the table). Search also applies to the calendar. Orders without a delivery date
  aren't on it; a note under the calendar links to them. **Hide** collapses it.
  Built-in category colors are in `CAT_COLORS` in `js/customers.js`; any category
  you add yourself gets its own color automatically.
- **Double-click a row** (tap on a phone) to open the details. Edit anything
  and press Save, **Delete** the customer, or press **Compose email →**, which
  opens `compose.html` with the name and email filled in (unsaved edits are
  saved first). Pictures are shrunk to about 1400px when added.

**Where the data lives:** in this browser's built-in database (IndexedDB) on
this device only. Nothing is uploaded, and the public site can't see it. That
means: (1) each device and each browser has its own separate list, (2) data
entered while testing on your computer won't appear on the live site's address,
and (3) clearing browser data can erase it. Use **Export backup** regularly
(downloads one `.json` file with all customers and pictures) and **Import
backup** to load it on another device. Importing adds new customers and only
replaces ones whose backup copy is newer.

When you want both sisters to see the same list on any device, the data layer
is isolated in `js/store.js`; swapping it for a cloud database (e.g. Supabase)
doesn't change the pages.

## 0.8 Compose order email (compose.html — internal page)

Open `compose.html` (not linked from the public site, and marked `noindex`).
Fill in customer name, email, style, dimensions, design, delivery, setup and the
price lines (add as many as you like; the total is calculated for you). The
right side shows the confirmation email live, built from your template, and the
draft is remembered in your browser until you press **Clear form**.

Three ways to get it to the customer:
1. **Send email** — sends the composed email straight from the page. Needs the
   one-time EmailJS setup below.
2. **Copy for Gmail** — no setup. Copies the formatted email and opens a Gmail
   compose window addressed to the customer; paste (Ctrl/⌘+V) and press Send.
3. **Download .html** — saves the email as a file.

### One-time setup for "Send email" (EmailJS, free plan)
1. Sign up at https://www.emailjs.com → **Email Services → Add New Service →
   Gmail**, connect cuccu771@gmail.com, copy the **Service ID**.
2. **Email Templates → Create New Template**: Subject `{{subject}}`, To Email
   `{{to_email}}`, Reply To `cuccu771@gmail.com`, Bcc `cuccu771@gmail.com` (so you
   keep a copy). In the content editor switch to code view and paste only
   `{{{html_body}}}` (three braces). Copy the **Template ID**.
3. **Account → General**: copy the **Public Key**.
4. Paste the three values into the `EMAILJS` block at the top of `js/compose.js`.

Good to know:
- The EmailJS free plan allows 200 sends/month and adds a small EmailJS footer to
  emails; the 1-request-per-second limit applies.
- **Keep this page private.** The public key is visible to anyone who opens
  `js/compose.js`, and the template accepts raw HTML (`{{{ }}}`), so a stranger who
  finds it could send emails from your Gmail. Safest options: protect
  `/compose.html` and `/js/compose.js` with Cloudflare Access (free, up to 50
  users), or don't upload the compose files to the public site at all and open
  them locally from the project folder.
- The email's wording (e.g. "congratulations on your wedding") is fixed to your
  template; only the fields on the form change. Edit `buildEmail()` in
  `js/compose.js` to change the wording.
- The footer links in the email now wrap onto separate lines on phones instead of
  forcing the card wider than the screen.

## 0.7 Gallery (gallery.html + homepage carousel)

- **gallery.html** is built from one list, `js/gallery-data.js`: a masonry grid with
  tag filter chips (with counts), "Show more photos" paging (36 at a time, so 200+
  photos stay fast), a full-size viewer (arrows, swipe, Esc) that walks through the
  current filter, and deep links such as `gallery.html?tag=cakes`. Bilingual EN/VI.
- The grid loads small thumbnails (`images/gallery/thumbs/`, 640px wide); the viewer
  loads the full copy (`images/gallery/`, max 1400px).
- **Homepage** has a "Cakes we've made" carousel (swipe on mobile, arrows on desktop),
  written directly in `index.html`; its slides link to the matching gallery filter.

**Add photos (easiest):**
1. Put them in `tools/new-photos/`.
2. Run `python3 tools/add-photos.py` from the website folder (needs `pip install pillow`).
   It makes the full-size and thumbnail copies and adds a line per photo to
   `js/gallery-data.js` (originals move to `tools/new-photos/done/`).
3. Open `js/gallery-data.js` and fill in each new photo's `tags` and captions
   (`en`, `vi`). A photo with no tags still shows under **All**.

**By hand:** make a 1400px copy in `images/gallery/` and a 640px-wide copy with the
same name in `images/gallery/thumbs/`, then add a line to `js/gallery-data.js`.

**Tags:** a photo can have several; the first is the label shown on it. To add a new
filter button, add it to `tags` at the top of the data file, then use its key in photos.
**Order:** photos appear in the order of the list — move lines to reorder.
You don't need to upload the `tools/` folder to your website.

Tip: your original photos in `images/cakes`, `images/promo`, `images/matcha-bar` and
`images/banner` are 3–40 MB each, and three are over Cloudflare Pages' 25 MiB per-file
limit. Use web-sized copies before deploying.

## 0.6 Floating contact button

Both pages have a floating button (bottom-right) that expands into call /
Messenger / Instagram / Facebook options. It's in `index.html` and `menu.html`
just before `</body>`, wired up in `js/script.js`.

**Update these placeholder links before launch** — they currently point to
`twosisterstampa` usernames that likely don't exist:

```html
<a class="fab-item" href="https://m.me/twosisterstampa" ...>        <!-- Messenger -->
<a class="fab-item" href="https://instagram.com/twosisterstampa" ...> <!-- Instagram -->
<a class="fab-item" href="https://facebook.com/twosisterstampa" ...>  <!-- Facebook -->
```

The phone button (`tel:+17347371382`) is already set to +1 734 737 1382 and
works as-is on mobile devices.

## 1. Try it locally

Just open `index.html` in a browser, or serve it:

```bash
cd two-sisters-site
python3 -m http.server 8000
# visit http://localhost:8000
```

## 2. The quote form — already wired up (free, no account needed)

The quote form on `menu.html` emails every submission straight to
**cuccu771@gmail.com** using [FormSubmit.co](https://formsubmit.co) — a free
service that needs no account, dashboard, or server. It's already configured:

```html
<form ... action="https://formsubmit.co/cuccu771@gmail.com"
          data-ajax-action="https://formsubmit.co/ajax/cuccu771@gmail.com">
```

**One-time step required:** the very first time the form is submitted (once
the site is live), FormSubmit sends a confirmation email to
cuccu771@gmail.com. Someone must open that email and click **"Confirm my
email"** — until that happens, no submissions (including that first test one)
will arrive. After the one-time confirmation, every future request is
delivered automatically with no further setup.

To send quotes to a different or additional address later, change the email
in both the `action` and `data-ajax-action` attributes in `menu.html` (and
repeat the one-time confirmation for the new address). Each submission
arrives as a formatted table with the sender's name, email, event date, guest
count, and message, subject-lined "New Quote Request — Two Sisters Tampa".

### Validation and error handling

Before anything is sent, `js/script.js` checks the form client-side and shows
an inline message (in the active language) under any field that needs
attention, then focuses the first one:

- **Name** — required, at least 2 characters
- **Email** — required, must look like a real email address
- **Event date** — optional, but can't be in the past
- **Guest count** — optional, but must be 1 or more if filled in
- **Message** — required, at least 10 characters

A hidden "honeypot" field silently blocks simple spam bots without showing
them a visible captcha. While a request is sending, the submit button is
disabled and reads "Sending…" to prevent double submits. If the request fails
or times out (15 seconds), the status message explains what happened and
links to `mailto:cuccu771@gmail.com` as a fallback.

## 3. Deploy for the lowest cost

This site is 100% static, so any of these work and all have a **$0/month** free tier
that's plenty for a small business landing page. Ranked by how little setup they need:

### Option A — Cloudflare Pages (recommended)
Free, unlimited bandwidth, fast global CDN, easy custom domain.
1. Push this folder to a GitHub repo.
2. https://dash.cloudflare.com → **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repo. Build command: *(leave blank)*. Build output directory: `/`.
4. Deploy. You get a `*.pages.dev` URL immediately; add your own domain free under
   **Custom domains**.

### Option B — GitHub Pages
Free forever, simplest if the site already lives in a GitHub repo.
1. Push this folder to a GitHub repo (root of the repo, or a `/docs` folder).
2. Repo → **Settings → Pages → Deploy from a branch** → pick `main` and `/ (root)`.
3. Your site is live at `https://<username>.github.io/<repo>` in a minute or two.
4. Optional: add a `CNAME` file with your domain for a free custom domain.

### Option C — Netlify
Free tier, drag-and-drop deploy, good if you want deploy previews per change.
1. https://app.netlify.com/drop → drag the `two-sisters-site` folder in.
2. Or connect the GitHub repo for auto-deploys on every push.

**No build step is needed for any of the three** — this keeps deploys instant and
avoids any paid CI minutes.

## 4. Add a custom domain (optional, ~$10–15/year)

The only real cost in this whole stack is the domain name itself (hosting, CDN,
and SSL are free with any option above). Buy the domain from any registrar
(Cloudflare Registrar has no markup) and point it at your host following that
host's "Custom domains" docs.

## 5. Why this stays fast and cheap

- No framework/build tooling — nothing to compile, nothing to break between
  Node versions.
- Only one external dependency: Google Fonts (loaded with `preconnect` for
  speed); everything else is inline CSS/JS in this repo.
- No images yet — if you add photos, compress them (e.g. https://squoosh.app,
  free) and use `.webp` to keep the page fast on mobile data.
- Static hosts on the CDNs above cache and serve the page from edge locations
  worldwide, so it stays fast without any server to maintain or scale.

## 6. Customizing content

All menu content lives directly in `index.html` — update prices, flavors, or
add sections by copying an existing `<section>` block. Styling and the color
tokens (`--matcha`, `--sakura`, `--plum`, etc.) are all in `css/style.css`.
