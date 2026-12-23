# Aura Beauty Studio — salon demo

A portfolio demo site for a **fictional** unisex beauty studio in Coimbatore.
It is not a real business: every name, price, timing and number on the page is
made up, and the footer says so.

Built on the same pattern as `hp-gym/` — vanilla HTML, CSS and JavaScript, no
build step, no dependencies, no external images. The palette is the light one of
the three demos: blush paper, rose accent, gold for the stars.

## Run it

```bash
cd "Portfolio Websites"
python3 -m http.server 4321
```

Then open <http://127.0.0.1:4321/salon-demo/>.

## Files

| Path | What it is |
|---|---|
| `index.html` | The whole site: hero, price list, gallery, team, reviews, booking |
| `404.html` | Not-found page, same header and footer |
| `css/style.css` | The design system — tokens, components, one responsive block |
| `js/main.js` | Nav, reveal, counters, service filter, service pre-fill, demo form |
| `favicon.svg` | Tab icon |
| `site.webmanifest`, `robots.txt`, `vercel.json` | Metadata and headers |

There is no `images/` folder. The mirror, the salon chair, the gallery motifs and
every icon are inline SVG over CSS gradients.

## Sections

1. **Hero** — tagline, two buttons, drawn mirror and counter, four fact chips
2. **Services** — 16 services across Hair, Skin, Bridal and Nails, each with a
   ₹ price, a duration and a *Book this* button
3. **Gallery** — six placeholder tiles, each labelled "Placeholder"
4. **Our team** — four invented stylists
5. **Reviews** — three invented reviews
6. **Book** — name, phone, service, date, free-text note, plus hours and address
7. **How we work** — the studio's rules
8. **Footer** — links, hours, and the demo disclaimer

## The price list

Every service is written into `index.html`; the filter only sets `hidden` on the
cards that do not match, so **the full list is readable with JavaScript switched
off**. The filter bar itself is hidden by `html:not(.js) .filters` in that case,
because the buttons would do nothing.

*Book this* on a card selects that service in the appointment form and scrolls
down to it. The `data-book` value matches the `<option value>` exactly, so adding
a service means adding it in both places.

## The gallery is deliberately fake

The brief ruled out external images, and a salon's gallery is the one place where
a borrowed photograph would be dishonest. So each tile is a gradient wash, one
drawn motif and a caption, with a "Placeholder" chip in the corner. Swapping in
real work later means replacing the body of `.tile` — the grid does not change.

## Nothing is ever sent

- The appointment form has **no `action`**, makes no network call and writes to
  no storage. `submit` is intercepted, the success line starts with
  *"Demo form: nothing is sent"*, and the form is reset immediately.
- "Call the studio" does not dial. It raises the same demo notice.
- There are no real phone numbers, email addresses or street addresses anywhere.
  The address is "No. 00, Demo Street, Coimbatore 641000" and the only email is
  at `example.com`, which is reserved for documentation.

## Accessibility notes

- Skip link is the first focusable thing on the page.
- The mobile menu closes on the burger, a link, a tap outside, Escape,
  back/forward, and on growing past the breakpoint.
- `prefers-reduced-motion` stops the ticker, the counters and every transition.
- Headings run h1 → h2 → h3 with no jumps; the footer column titles are h3.
- The service count under the filter is `aria-live`, so the change is announced
  and not only seen.

## Not indexed

Both pages carry `<meta name="robots" content="noindex">`. The `robots.txt` here
is for completeness only — a crawler reads only the one at the domain root.
