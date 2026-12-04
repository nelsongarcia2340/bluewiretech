BLUEWIRE TECH: PRESENTATION SCRIPT
Four speakers. Target: 4:30 of talking, which leaves about 30 seconds of slack inside the 5 minutes for clicking and breathing.
Stage directions are in [BRACKETS]. Words in quotes are what to say. Change anything so it sounds like you.

Who covers what:
  Taylor  (Project Manager / Presentation Planner)  Introduction, Home page, Closing
  Nelson  (Code Supervisor)                         Products and cart
  Josue   (Content / Asset Manager)                 Flair filter and About page
  Diego   (Design Lead)                             Proof, reviews, FAQ, newsletter


INTRODUCTION: 1:00

[TAYLOR] "Hi, I'm Taylor, the Project Manager and Presentation Planner."
[NELSON] "I'm Nelson, the Code Supervisor."
[JOSUE] "I'm Josue, the Content and Asset Manager."
[DIEGO] "And I'm Diego, the Design Lead."

[TAYLOR] "Our client is Bluewire Tech. They sell phone cases, headphone gear, laptop covers, screen protectors and chargers. Their slogan is 'Function, with flair.'

Here's their problem. Right now you have to pick one. The stylish brands look great, but the case cracks the first time you drop your phone. The tough brands protect it, but make your phone look like a brick.

Their customers are mostly Gen Z and Millennials, people who treat a phone case like part of their outfit.

So the job wasn't just 'make a shop.' It was: let people shop by their style without giving up protection. Everything you're about to see comes from that one idea."

(Only if it is true: add one line about any survey or research you really did. Do not add one if you didn't.)


WEBSITE TOUR: 3:00

HOME PAGE: Taylor (about 0:40)
[SHOW the top of the Home page]
"This is the first thing you see. In one screen, you know what Bluewire is about.

The patterned background is drawn only with CSS, so there's no image to load, and it drifts slowly. The headline slides in line by line, and the three phones wear three of the five finishes: Pastel, Minimal and Neon.

Below, their promises as hard numbers: free shipping over fifty dollars, thirty days to return, a one-year warranty, drop-tested to ten feet.

Why: people judge a page in seconds, so we show the style system and prove the protection right away."

PRODUCTS AND CART: Nelson (about 1:00)
[SCROLL to the shop]
"The shop has twenty-five products: five categories, five each. Every card is coloured by its finish, so you can read the range by colour before reading a word. Each card shows a sticker, colour dots, a spec line, the price and Add to cart.

[HOVER over a card]
On hover the card lifts with a hard shadow.

[CLICK Add to cart on two products]
Adding an item pops up a message, and the number in the menu goes up.

[CLICK the Cart button]
The cart slides in from the right: change quantities, remove items, see the total. A free-shipping bar fills toward fifty dollars, to nudge people to add a little more.

In the code, the JavaScript doesn't know our products. It reads the card you clicked: name, price and id. The cart is saved in the browser, so it survives page changes. To add a product, we copy one block of HTML."

FLAIR FILTER AND ABOUT PAGE: Josue (about 0:40)
[SCROLL to Find your flair, CLICK the "Minimal" strip]
"This answers the client's problem. Five strips, one per finish. Click Minimal and the whole shop, across all five categories, shrinks to just minimal products, with a 'Show all 25' button to undo it. It crosses categories on purpose: we designed it so people pick a vibe first and a category second.

[CLICK About us, scroll slowly through the laptop]
On the About page the laptop opens as you scroll, and its screen grows into a Bluewire shop. Then come counting numbers, three values, and a table comparing Bluewire to style-first and tough brands. Only Bluewire gets both."

PROOF, REVIEWS, FAQ AND SIGN-UP: Diego (about 0:40)
[GO back to Home, SCROLL to 'Looks first. Specs too.']
"I'm covering what turns looking into buying. The spec sheet proves the function half: drop-tested six to ten feet, nine-H glass, thirty-watt charging.

[SCROLL to Reviews]
Reviews scroll past in two rows, and each names the product, so it reads like somebody really bought it.

[OPEN one FAQ item]
The FAQ answers the reasons people close a tab.

[TYPE an email and submit]
And the sign-up delivers the 15% off the top bar promised: the pop-up hands over the code FLAIR15."


CLOSING: 0:30

[TAYLOR] "We built Bluewire Tech a shop that refuses to make you choose between protection and style.

My favourite part is the flair filter. Not because the code is fancy, but because it turns the client's own sentence into a button: pick your look, and the whole store rearranges around it.

Twenty-five products, five finishes, one idea, 'Function, with flair,' and every choice on that screen goes back to it.

Thank you."


BEFORE YOU PRESENT (30 seconds)
- Open both pages in the same browser you will present with, on the big screen if you can.
- Empty the cart (Checkout once, or clear it) so the demo starts at zero.
- Do the Home to About to Home route once so you know where each click is.
- Keep the window wide (laptop-size or bigger). On a narrow window the About laptop is replaced by a plain headline on purpose.
- Decide who clicks: whoever is speaking, or one person on the keyboard. Practice it.


Q&A: 3 MINUTES

The audience will ask about features, design decisions, code, and teamwork. Let the owner answer, and keep answers to 20 seconds. Say "because the client needs..." as often as you can.

DESIGN (Diego)
Why square corners and hard shadows?
  "So Bluewire doesn't look like every other rounded, soft online shop. It feels like objects: bold and a little playful, which matches 'flair'."
Why blue and purple?
  "The client asked for it. Cobalt blue is the brand, violet and cyan are accents, and dark navy keeps text readable."
Why five finishes?
  "Style is the client's whole problem. Five finishes (Minimal, Bold, Neon, Pastel, Earthy) cover different tastes, and the same five in every category make the shop easy to read and filter."
Who is the user?
  "Gen Z and Millennials who carry their phone and headphones everywhere and treat them as part of their outfit."

CONTENT (Josue)
Where do the photos, reviews and numbers come from?
  "The photos are free stock photos standing in for real product shots. The reviews, prices and numbers are made up for this mock client. A real launch would swap in real ones."
Why only two pages?
  "The assignment says aim for three. We made two full pages instead of three thin ones: Home does the shopping, About makes the argument. A third could be Contact or a product detail page."
Why did you put the comparison table on the About page?
  "It shows the problem and our answer side by side: style-first brands, tough brands, and Bluewire doing both."

CODE (Nelson)
How does the cart remember items?
  "It saves the list in the browser's localStorage, so it stays when you change pages or reload."
How does the filter work?
  "Every product card has a finish written on it, like data-finish='neon'. Clicking a strip hides every card that doesn't match, and hides any category with nothing left."
Why Bootstrap?
  "It gives us a responsive grid and ready-made parts (navbar, cart panel, message, pop-ups) so we could spend our time on the brand and the features. Our own CSS sets the look on top of it."
Is it responsive?
  "Yes. Layouts rearrange at phone, tablet and desktop widths, the menu becomes a hamburger on small screens, and the About laptop is replaced by a plain headline on phones. We tested the buttons and links at five screen sizes."
Is it accessible?
  "Text contrast is checked, buttons are at least 44 pixels tall, keyboard focus is visible, there's a skip link, and people who turn on 'reduce motion' get no animation."
How does the laptop on the About page work?
  "The page scrolls through a tall box with a screen-sized box stuck inside it. A small script turns the scroll position into a number from 0 to 1, and the CSS uses that number to rise and centre the laptop, open the lid, and grow the screen to fill the section."
Is the checkout real?
  "No, it's a demo. It shows the flow with a confirmation pop-up. A real shop would connect to a payment service."
What did the AI do, and what did you do?
  "We chose the direction, the features, the content and the sources, and we tested everything. An AI assistant helped write and edit the code, and we can walk through any part of it."
Where did the effects come from?
  "From open-source sites: Uiverse for the background patterns, Magic UI for effects like the scrolling band and shimmer buttons, and Aceternity for the idea of the laptop that opens on scroll. We rebuilt and adapted them in our own style."

TEAMWORK (Taylor, with everyone chipping in)
How did you split the work?
  "By role: Taylor planned the timeline and the presentation, Nelson supervised the code, Josue managed the content and photos, and Diego led the design. (Add one true example of how you handed work to each other.)"
What was hardest?
  Pick one that is true for you. Real ones from this project: making the About laptop work on every screen size, finding product photos that matched each product, and making the finish filter work across all five categories.
How did you handle disagreements or changes?
  (Fill in with something that really happened, for example a design you changed after feedback, and what you chose and why.)
What would you do with more time?
  "Real product photos, individual product pages, a real checkout, a search box, and maybe a chatbot that recommends products by style."


TIMING NOTES
- Spoken words per part: Introduction 140, Home 96, Products and cart 138, Flair filter and About 91, Proof and reviews 69, Closing 72. Total 606 words, about 4:20 at a normal pace, so the clicks and pauses still fit inside the 5 minutes.
- If you are running long: Diego drops the spec-sheet line, and Nelson drops the hover line.
- If you are running short: Josue adds the three values (Function first, Flair always, Made for how you live).
- Look at the audience for the main points, not the screen. If something breaks, say what it should do and keep going.
