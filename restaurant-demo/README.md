# Kovai Spice Table — restaurant demo

A portfolio demo site for a **fictional** Kongunadu restaurant in Coimbatore.
It is not a real business: every name, price, timing and number on the page is
made up, and the footer says so.

Built on the same pattern as `hp-gym/` — vanilla HTML, CSS and JavaScript, no
build step, no dependencies, no external images.

## Run it

```bash
cd "Portfolio Websites"
python3 -m http.server 4321
```

Then open <http://127.0.0.1:4321/restaurant-demo/>.

## Files

| Path | What it is |
|---|---|
| `index.html` | The whole site: hero, menu, kitchen, booking, reviews, hours |
| `404.html` | Not-found page, same header and footer |
| `css/style.css` | The design system — tokens, components, one responsive block |
| `js/main.js` | Nav, reveal, counters, menu filter, demo form |
| `favicon.svg` | Tab icon |
| `site.webmanifest`, `robots.txt`, `vercel.json` | Metadata and headers |

There is no `images/` folder. Every picture on the page — the banana leaf meal,
the stone grinder, the map, the icons — is inline SVG or a CSS gradient.

## Sections

1. **Hero** — tagline, two buttons, drawn leaf meal, four fact chips
2. **Menu** — 17 dishes across Starters, Mains, Desserts and Drinks, each with a
   ₹ price and a veg/non-veg square
3. **Our kitchen** — how the food is made
4. **Book a table** — name, phone, date, guests, free-text note
5. **Reviews** — three invented reviews
6. **Hours & visit** — a seven-day table and a drawn map
7. **Footer** — links, hours, and the demo disclaimer

## The menu filter

Every dish is written into `index.html`; the filter only sets `hidden` on the
rows that do not match. That means **the full menu is readable with JavaScript
switched off** — and because the buttons would then do nothing, the filter bar
is hidden by `html:not(.js) .filters { display: none }`.

The diet square follows the Indian packet convention: a green dot in a green box
for vegetarian, maroon for non-vegetarian. The square is `aria-hidden`, with the
word in a `.sr` span next to it, so a screen reader hears "Vegetarian." rather
than guessing at a colour.

## Nothing is ever sent

- The booking form has **no `action`**, makes no network call and writes to no
  storage. `submit` is intercepted, the success line starts with
  *"Demo form: nothing is sent"*, and the form is reset immediately.
- The WhatsApp button and the "Call the desk" button do not open WhatsApp or
  dial anything. They raise the same demo notice.
- There are no real phone numbers, email addresses or street addresses anywhere.
  The address is "No. 00, Demo Street, Coimbatore 641000" and the only email is
  at `example.com`, which is reserved for documentation.

## Accessibility notes

- Skip link is the first focusable thing on the page.
- The mobile menu closes on the burger, a link, a tap outside, Escape,
  back/forward, and on growing past the breakpoint — that last one tests the
  burger's own computed display, so it cannot drift from the stylesheet.
- `prefers-reduced-motion` stops the ticker, the counters and every transition.
- Headings run h1 → h2 → h3 with no jumps.
- Buttons and links are at least 42px tall.

## Not indexed

Both pages carry `<meta name="robots" content="noindex">`. The `robots.txt` here
is for completeness only — a crawler reads only the one at the domain root, so
the meta tag is what does the work.
