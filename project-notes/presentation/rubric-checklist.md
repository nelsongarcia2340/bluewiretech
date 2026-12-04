# Rubric checklist: where each requirement is met

Use this while preparing and presenting. "Evidence" says what to point at.

## Website checklist

| Requirement | Evidence |
|---|---|
| Navbar, header, footer, responsive, customized to the client | Bootstrap navbar with a hamburger menu on phones, cart button, brand colors and fonts. Header (hero) with the slogan. Footer with shop links, contact info and a giant wordmark. |
| Relevant sections addressing the client's needs | Products (25), Find your flair (personalization), why Bluewire (proof), reviews, FAQ, newsletter, about us. |
| Aim for three pages | Two pages: Home and About us. The rubric says to *aim for* three and sets no required number. Each page has many sections. We chose not to add a team page because the client did not need one. If asked: a third page could be Contact or a full product catalog. |
| Three features that matter to users and the client | Virtual cart, Find your flair filter, confirmation pop-ups, plus the MacBook scroll hero on the About page. Also count-up numbers, hover effects, FAQ and animations. |
| Optional chatbot | Not built (optional). |

## Rubric rows

### Client challenge understanding (4)
- **The problem:** a new brand in a market full of generic, mass-produced accessories. Customers (Gen Z and Millennials) want gear that works well and also looks like them.
- **Our role:** web consultants, not the client. We built what the client needs; we did not choose the business strategy.
- **The solution:** a site that makes personal style the main idea. Five finishes in every category, a filter to find them, and spec proof for the "function" side.
- **User benefit:** find something that feels personal in a few clicks, trust that it performs, buy without leaving the page.

### Layout and organization (4)
- Order of the home page follows a shopper's path: hook (hero) > reassure (promises) > browse (categories, products) > personalize (flair) > trust (specs, reviews, FAQ) > convert (newsletter).
- Each section's reason is in `code-guide.md`, section 3.
- Design choices: square corners and hard shadows so we do not look like generic rounded shops; color-coded cards so finish is readable at a glance.

### User experience and functionality (4)
- Three or more features: see above.
- User needs connected to features: see `code-guide.md`, section 4.
- Interactive areas to demo: hover on buttons, cards, category rows and strips; cart; filter; pop-ups; FAQ; hamburger menu.
- No major errors: tested at phone, tablet and desktop widths; no console errors; links go where they say.

### Visual delivery (4)
- Colors: blue and purple as the client asked, plus a cyan highlight and dark navy.
- Fonts: Bricolage Grotesque (headlines), Geist (text), Geist Mono (specs and prices). Same fonts everywhere.
- Consistent: same card, button, border and shadow style on every page.
- Images: product photos are free stock photos. Be ready to say they are placeholders for real product shots, and some are loose matches. The site shows no photo credits; the sources are recorded in `images.md`.

### Code cleanliness (4)
- Same two-space indenting everywhere, no tabs, section comments in HTML, CSS and JS.
- CSS variables for colors, named color classes (no inline colors), shared components reused.
- AI use: reviewed and tested; see `code-guide.md`, section 7.
- Borrowed ideas: the site carries no credits, so name the sources out loud (see `code-guide.md`, section 5).

### Spoken presentation (10)
See `presentation-script.md`.

## Demo walk-through (about 2 minutes)
1. **Home, desktop:** load the page, point at the headline, phones and scrolling band.
2. **Find your flair:** scroll to the color strips, hover one (it widens), click **Neon**. The shop filters to five Neon products. Click "Show all 25".
3. **Cart:** click "Add to cart" on two products (toast appears, number goes up). Click **Cart**: change a quantity, watch the subtotal and the free-shipping line. Click **Checkout** for the pop-up.
4. **Newsletter:** try an empty email (blocked), then a real one (pop-up with the code).
5. **Pages:** click **About us**. Scroll slowly: the laptop rises until it is centered, then the lid opens and the shop on the screen grows to fill the section. Keep scrolling: numbers count up, hover the three value blocks (they widen), the photo strip scrolls. Click back to **Home** and show the cart number stayed.
6. **Phone view:** shrink the window under 768px (or use the browser's device mode), open the hamburger menu, and look at the About header again: the MacBook is replaced by the plain headline header (a media query), which suits small screens better.

## Before presenting: quick check
- Open both pages and click every nav link.
- Add an item, reload, confirm the cart still has it.
- Make sure the `images/products` folder uploaded (all 25 photos show).
- Test in the same browser you will present with.
