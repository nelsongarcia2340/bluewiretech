# Bluewire Tech: website

Two pages built with HTML, CSS, Bootstrap 5 and a small JavaScript file. Open `index.html` in a browser.

Client: Bluewire Tech, a tech accessories brand for Gen Z and Millennials. Slogan: "Function, with flair."

## Run it
No build step. Open `index.html` in a browser (or use a simple local server such as `python3 -m http.server`). Bootstrap and the fonts load from a CDN, so you need an internet connection.

## Project notes
The `project-notes/` folder holds the brand brief, image sources, the project log, the code guide, the rubric checklist and the presentation script. Start with `project-notes/index.md`.

## Pages and files
| File | What it is |
|---|---|
| `index.html` | **Home:** hero, category list, 25 products with a finish filter, "Find your flair", why Bluewire, reviews, FAQ, newsletter |
| `about.html` | **About us:** MacBook scroll hero, mission, key numbers, what we stand for, photo strip, how we compare to other brands |
| `css/style.css` | Our styles on top of Bootstrap (colors, fonts, cards, animation). Commented by section. |
| `js/main.js` | The JavaScript: cart, pop-ups, finish filter, menu and links, count-up numbers, MacBook hero. Commented by section. |
| `images/products/` | The 25 product photos (see `images/README.md`) |

Every page shares the same navbar (Bootstrap navbar with a hamburger menu on phones), cart panel and footer.

## The features
1. **Virtual cart.** "Add to cart" puts the product in a cart that is saved in the browser, shows a toast message, updates the number in the menu, and opens in a side panel (Bootstrap Offcanvas) with quantity buttons, a subtotal and a free-shipping meter. "Checkout" shows a confirmation pop-up (Bootstrap Modal). Demo only: no payment is taken.
2. **Find your flair filter.** Every product has a finish (Minimal, Bold, Neon, Pastel or Earthy). Click a color strip in "Find your flair" and the shop shows only that finish, one from each category. A "Show all 25" link under the shop heading clears it.
3. **Confirmation pop-ups.** The newsletter form checks the email and shows a pop-up with the discount code.
4. **Moving reviews (home page).** Twelve customer reviews scroll sideways in two rows going opposite ways; hovering pauses them. With "reduce motion" on they stop and can be scrolled by hand.
5. **MacBook scroll hero (About page).** A laptop drawn in CSS at real proportions (16:10 screen, full-size keyboard and trackpad). It starts partly below the fold, rises until it is centered on screen, then stays pinned while the lid opens and the shop on its screen grows to fill the whole section. On phones (under 768px wide, or under 520px tall) the laptop is left out and the page shows the plain header with the big headline instead. With "reduce motion" on, or without JavaScript, you get a still picture of the open laptop.
6. Also: sticky "Looks first. Specs too." text, count-up numbers, value blocks that widen on hover, a scrolling strip of product photos, hover effects on buttons, cards and rows, an FAQ that opens and closes, and animations (see below).

## Reading the code
Comments are short labels that name each part, for example `<!-- Hero -->`, `<!-- Shop the collection button -->`, `<!-- Card: Haze Minimal Case -->` in the HTML, `/* ===== Hero ===== */` and `/* Hero title */` in the CSS, and `// Add item to cart` in the JavaScript. Search for the label to find a part.

## Sections of the home page (top to bottom)
1. Top bar + navbar
2. Hero + strip of promises
3. Category index (5 rows that jump to each category)
4. Products: 5 categories x 5 products = 25 cards
5. Find your flair (5 color strips)
6. Why Bluewire (spec sheet) + call to action
7. Reviews (12 cards in two rows that scroll sideways)
8. FAQ
9. Newsletter
10. Footer

## Sections of the About page (top to bottom)
1. MacBook scroll hero
2. Scrolling band
3. Mission
4. Numbers (count up when they scroll into view)
5. What we stand for (3 blocks that widen on hover)
6. Meet the range (scrolling strip of product photos)
7. Comparison table
8. Call to action + footer

## Common edits
- **Change a color:** edit the variables at the top of `css/style.css` (`--blue`, `--cyan`, `--violet`, `--ink`).
- **Add a product:** copy one whole `<div class="col"> ... </div>` card inside its category block in `index.html`. Change the name, text, price, `data-id` and `data-finish`, and the photo file name.
- **Card color:** the class on `product-panel` sets the finish color: `finish-minimal`, `finish-bold`, `finish-neon`, `finish-pastel` or `finish-earthy`. Keep `data-finish` on the card the same, since the filter uses it.
- **Color dots on a product:** `<span class="dot c-haze">`. The color names (`c-haze`, `c-blue`...) are defined in `css/style.css` under "COLOR NAMES".
- **Product photos:** save a new file with the same name in `images/products/`.
- **Hero phones:** each phone is a `<div class="phone finish-...">`. Change the finish class to recolor one.
- **MacBook keyboard:** the keys are the `<i>` elements inside the `.krow` rows in `about.html`; widths come from classes such as `w16`, and `data-top` holds a key's shifted symbol.
- **MacBook screen:** the tiles on the laptop screen are the `<div class="ui-tile">` blocks in `about.html`. Change the photo and the label to swap one.

## Design notes
- **Look:** square corners, 2px ink borders and flat offset shadows. Round shapes are only used for the color dots.
- **Type:** Bricolage Grotesque for big headlines, Geist for text, Geist Mono for specs, prices and labels.
- **Colors:** blue and purple, as the client asked: cobalt blue, violet, cyan highlight and a dark navy.
- **Checks applied (ui-ux-pro-max skill):** text at 4.5:1 contrast or better, tap targets at least 44px tall, visible keyboard focus, skip link, reduced-motion support.

## Built with
- **Bootstrap 5.3.8** and **Bootstrap Icons**: layout, navbar, cart panel (Offcanvas), toast and pop-ups (Modal).
- **CSS patterns and animations:** zebra and stripe backgrounds, scrolling band, shimmer buttons, shine border on Bestseller cards, meteors, pulsing button, gradient footer wordmark.
- **Photos:** free stock photos. Notes are in `project-notes/images.md`.

## Animation
All of it is in the ANIMATION section at the end of `css/style.css`.
- Scroll effects use modern CSS (`animation-timeline`). Browsers without it simply show everything normally.
- Visitors who turn on "reduce motion" in their system settings see no animation at all.
- To turn something off: delete its class from the HTML, or delete its block in the ANIMATION section.

## Notes
- The cart is saved in the browser (localStorage). Clearing site data empties it.
- Reviews, prices and numbers are made up for the mock client.
