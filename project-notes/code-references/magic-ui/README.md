# Magic UI: reference copies

Source: https://github.com/magicuidesign/magicui (commit 1278d87)
License: MIT, Copyright (c) Magic UI. The full license text is in `LICENSE.txt`.

These are the original React/Tailwind files we read for ideas. **None of this code runs in the website.** We rebuilt the effects in plain CSS (see the ANIMATION section at the end of `bluewire/css/style.css`, which carries the credit).

| Magic UI file | Effect | Our version |
|---|---|---|
| marquee.tsx | Endless scrolling loop | `.marquee-band` (band under the hero) |
| shimmer-button.tsx | Light sweeping across a button | `.shimmer` on buttons |
| shine-border.tsx | Moving glow around a border | `.product.is-hot` (Bestseller cards) |
| meteors.tsx | Streaks falling across a dark area | `.meteors` in the Find your flair header |
| pulsating-button.tsx | Ring that spreads and fades | `.pulse` on "Get my code" |
| animated-gradient-text.tsx | Colors sliding through text | `.wordmark` in the footer |
| keyframes-from-globals.css | The keyframes these components share | Rewritten for our colors and shapes |
