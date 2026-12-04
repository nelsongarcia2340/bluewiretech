# Code guide: how the Bluewire website works

Plain-English explanations so anyone on the team can explain any part. Where we borrowed an idea or code, it says where it came from.

## 1. The files

| File | What it does |
|---|---|
| `index.html`, `about.html` | The two pages. Each one has the same navbar, cart panel and footer, plus its own sections. |
| `css/style.css` | All our styling, on top of Bootstrap. Split into numbered sections with comments. |
| `js/main.js` | The JavaScript: cart, pop-ups, finish filter, menu and links, count-up numbers, MacBook hero. Split into six commented sections. |
| `images/products/` | 25 product photos. |

### How the code comments are organized
Comments are short labels that name each part (for example "Hero", "Shop the collection button", "Card: Haze Minimal Case" in the HTML; "Hero title" in the CSS; "Add item to cart" in the JavaScript). Search for the label to find the code for a part of the page.

## 2. What Bootstrap gives us, and what we add

**Bootstrap (used for):**
- The grid: `container`, `row`, `col-*`, and `row-cols-*` put things in columns that stack on phones.
- Spacing and alignment helpers: `d-flex`, `gap-3`, `align-items-center`, `text-lg-end` and so on.
- The **navbar** (with the hamburger menu on phones), **Offcanvas** (the cart side panel), **Toast** (the "added to cart" message), **Modal** (the pop-ups), forms and the responsive table.
- Bootstrap Icons for the card icons.

**Our own CSS (used for):**
- Brand colors and fonts, set once as variables at the top of the file.
- The look: square corners, thick borders and flat shadows (we switched Bootstrap's rounded corners off).
- Custom pieces Bootstrap doesn't have: the colored product panels, the color strips, the category list.

## 3. The page sections and why they are there

| Section | Why (the client's need) |
|---|---|
| Hero | Says what Bluewire is in one line ("Function, with flair.") and shows the product type (phones in three finishes). |
| Scrolling band + promise numbers | Free shipping, returns, warranty and drop height: removes buying doubts early. |
| Category list | Customers can jump straight to the kind of product they want. |
| Products (25 cards) | Five categories with five products each, grouped so the page is easy to scan. Card color = finish. |
| Find your flair | **The client's main problem:** help customers find gear that feels personal to them. Pick a finish, see only that finish. |
| Why Bluewire (spec sheet) | The brand promise is "function and flair", so we prove the function with hard numbers. |
| Reviews | Social proof: twelve customer quotes in two sideways-scrolling rows, so the section feels alive and shows variety. |
| FAQ | Answers the usual shopping questions without leaving the page. |
| Newsletter | 15% off to bring first-time buyers in. |
| About us | The mission, what we stand for, and how we compare to other brands. Opens with the MacBook hero, then numbers, three value blocks, a photo strip and the comparison table. |

## 4. The features (what, why, how)

### Feature 1: Virtual cart (`js/main.js`, section 1)
- **User need:** see what you picked and what it costs before buying.
- **How it works:** the headline sits at the top and scrolls away normally. Below it is a very tall box with a viewport-sized box inside that sticks to the top of the screen (`position: sticky`); the laptop is centered in that sticky box. So on load the laptop is partly below the fold, then it rises until it is centered and pins. While pinned, the script turns your scroll position into one number from 0 to 1 and gives it to the CSS (`--p`). For the first 40% the lid opens (`rotateX`), then the screen grows (`scale`) and slides (`translate`) until it is exactly the size of the sticky box.
- **Bootstrap parts:** the side panel is an Offcanvas, the message is a Toast.

### Feature 2: Find your flair filter (`js/main.js`, section 3)
- **User need:** the brief says customers want gear that "looks like them".
- **How it works:** every product card has `data-finish="neon"` (or minimal, bold, pastel, earthy). Clicking a color strip in "Find your flair" calls `applyFilter(finish)`, which adds Bootstrap's `d-none` class (display: none) to every card that does not match, and hides any category with nothing left.

### Feature 3: Confirmation pop-ups (`js/main.js`, section 2)
- **User need:** clear feedback that something worked.
- **How it works:** the newsletter form checks the email, then opens a Bootstrap Modal with the discount code. Checkout opens a Modal with an order summary and empties the cart. It is a demo: no payment happens.

### Feature 4: MacBook scroll hero, About page (`js/main.js` section 6, `css/style.css` "ABOUT PAGE HERO")
- **User need:** make the first thing on the About page feel like the brand: tech, but with style.
- **How it works:** the header is a very tall box with a smaller box inside it that sticks to the top of the screen while you scroll past (`position: sticky`). The script turns your scroll position into one number from 0 to 1 and gives it to the CSS (`--p`). The CSS does the maths: for the first 40% the laptop lid opens (`rotateX`), then the screen grows (`scale`) and slides up (`translate`) until it is exactly the size of the sticky box, so it looks like the content came out of the laptop.
- **Details worth mentioning:** the laptop, keyboard and mini shop are all drawn with CSS and HTML (no images except the product photos). Sizes use container units (`cqw`) so everything scales with the laptop. On phones (a media query: under 768px wide or under 520px tall) the laptop is hidden and the page shows the plain header with the big headline, which looks more natural on a small screen. With "reduce motion" on, or no JavaScript, it shows a still picture of the open laptop instead.
- **Keyboard:** a black key well with six rows of keys. Rows share the height and keys share the width (flexbox); wider keys use `flex-grow`. Speaker grilles are a grid of tiny dots made with a `radial-gradient`. It is rebuilt by hand in HTML and CSS from the look of the Aceternity original.
- **Where the idea came from:** Aceternity UI's "MacBook Scroll" (we rebuilt it ourselves).

### Also on Home: moving reviews and sticky text
- **Reviews:** two rows of cards move in opposite directions and pause on hover. Each row holds two identical copies of its cards and moves left (or right) by exactly one copy, so the loop never jumps (the same trick as the scrolling band). The second copy is hidden from screen readers.
- **Sticky text:** the "Looks first. Specs too." heading and paragraph use `position: sticky`, so they stay in view while the spec list scrolls past (large screens only).
- **Idea from:** Aceternity UI's "Infinite Moving Cards", rebuilt in our own style.

### Also on About: count-up numbers, widening value blocks, photo strip
- **Numbers (`js/main.js` section 5):** the numbers start at 0 and count up when they scroll into view, using `IntersectionObserver`. The final number is already in the HTML, so it still reads correctly without JavaScript.
- **Value blocks:** the three values reuse the widening color strips from "Find your flair" (CSS only).
- **Photo strip:** a row of product photos that scrolls by itself and pauses on hover. It is the same loop trick as the scrolling band (two identical groups, moved by an animation).

### Also: hover effects, FAQ, animations
- Hover: buttons "press", cards lift, category rows change color, strips widen. All CSS.
- FAQ: the HTML `<details>` element opens and closes by itself.
- Animations: see section 6.

## 5. Where the borrowed pieces came from

We used open-source code websites with ready-made pieces and adapted them to our brand. The site itself does not show credits (the project is only shown to the instructor), so **say where each idea came from out loud when you present**. The full list with licenses is in `credits-and-licenses.md`; if the site is ever published, add credits back first.

| Piece | Source | License | Where in our site |
|---|---|---|---|
| Layout, navbar, cart panel, toast, pop-ups | Bootstrap, https://getbootstrap.com | MIT | Everywhere |
| Icons | Bootstrap Icons, https://icons.getbootstrap.com | MIT | Product cards |
| Zebra block pattern | Uiverse.io by csemszepp, https://uiverse.io/csemszepp/modern-zebra-66 | MIT | Hero and About header (`pattern-zebra`) |
| Stripe pattern | Uiverse.io by chase2k25, https://uiverse.io/chase2k25/rare-bear-68 | MIT | Footer (`pattern-stripes`) |
| Scrolling band, shimmer button, shine border, meteors, pulsing button, gradient text | Magic UI, https://github.com/magicuidesign/magicui | MIT | Marquee band, buttons, Bestseller cards, "Find your flair" header, footer wordmark |
| Phone mockup idea | Magic UI iPhone component (idea only, we drew our own in CSS) | MIT | Hero |
| MacBook scroll idea | Aceternity UI "MacBook Scroll" (idea only, we drew and coded our own) | n/a (idea only) | About page hero |
| Count-up numbers, widening blocks, photo strip | Ideas from Aceternity UI and Magic UI (rebuilt in our own code) | n/a (ideas only) | About page |
| Design checklist | ui-ux-pro-max skill, https://github.com/nextlevelbuilder/ui-ux-pro-max-skill | MIT | Contrast, tap size, focus, reduced motion |
| Photos | Unsplash, Wikimedia Commons, Openverse sources | Free licenses (sources recorded in `images.md`) | Product cards |

Full details and license text are in the `credits-and-licenses.md` file.

## 6. The "advanced" CSS in one line each

| Technique | In plain English |
|---|---|
| CSS variables (`--blue`, `--ink`) | Colors stored in one place so changing one changes the whole site. |
| `repeating-conic-gradient` (zebra pattern) | Draws the repeating block shapes with only a gradient, no images. |
| `repeating-linear-gradient` (stripes) | Draws diagonal stripes with only a gradient. |
| `@keyframes` + `animation` | Describes a movement over time (like the scrolling band) and plays it on a loop. |
| `mask` + `mask-composite` (shine border) | Cuts out the middle of a gradient so only a thin glowing edge shows. |
| `animation-timeline: view()` | Ties an animation to scrolling, so sections fade in as you reach them. Browsers without it just show the content. |
| `isolation: isolate` + `z-index: -1` | Puts the moving pattern behind the page content. |
| `:has()` / `aspect-ratio` | Small modern CSS helpers (layout rules, no scripts). |
| `@media (prefers-reduced-motion)` | Turns all animation off for people who ask their device for less motion. |
| `position: sticky` + one scroll number (`--p`) | Keeps the laptop on screen while the page scrolls past it; the script passes the scroll position to the CSS, which does the animation maths. |
| `container-type` + `cqw` units | Sizes inside the laptop screen are a percentage of the screen's own width, so it all scales together. |
| `@container (max-aspect-ratio)` | Changes the tile layout when the screen becomes tall (phones held upright). |
| `IntersectionObserver` | The script is told when something scrolls into view (used for the count-up numbers). |

## 7. How to talk about AI use honestly
We used an AI assistant to help write and edit code. We reviewed what it produced, tested it in the browser at phone, tablet and desktop widths, and chose the design direction, features and sources ourselves. We can explain what each file and feature does (this guide), and for borrowed effects we can say where they came from and what they do.
