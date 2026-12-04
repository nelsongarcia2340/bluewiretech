# Libraries and fonts

All are loaded from the internet (CDN or Google Fonts) in `index.html`. Nothing is installed locally.

## Libraries
| Name | Version | What we use it for | License | Link |
|---|---|---|---|---|
| Bootstrap (CSS only) | 5.3.8 | Grid, spacing, utilities, form fields, table | MIT | https://getbootstrap.com |
| Bootstrap Icons | 1.11.3 | Icons on product cards (phone, headphones, laptop, shield, lightning) | MIT | https://icons.getbootstrap.com |

Loaded from:
- https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css
- https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css

Bootstrap's JavaScript bundle is used for the navbar's hamburger menu, the cart panel (Offcanvas), the toast and the pop-ups (Modal), loaded from https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js.

Our own JavaScript is one file, `js/main.js` (cart, finish filter, confirmations, links). No other JavaScript library is used.

## Fonts (Google Fonts)
| Font | Used for | License | Link |
|---|---|---|---|
| Bricolage Grotesque (600 to 800) | Big headlines, logo, numbers | SIL Open Font License 1.1 | https://fonts.google.com/specimen/Bricolage+Grotesque |
| Geist (400 to 700) | Body text | SIL Open Font License 1.1 | https://fonts.google.com/specimen/Geist |
| Geist Mono (400 to 600) | Specs, prices, labels, nav links | SIL Open Font License 1.1 | https://fonts.google.com/specimen/Geist+Mono |

Fonts URL used in the page:
https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600..800&family=Geist:wght@400..700&family=Geist+Mono:wght@400;500;600&display=swap

## Animation
No animation library is installed. All animation is plain CSS (see the end of `css/style.css`). Scroll effects use the modern CSS `animation-timeline` feature.

## Ideas worth trying later (not added yet)
- Real product photography (see `images.md`).
- A JavaScript animation library (GSAP or AOS), now that JavaScript is allowed.
