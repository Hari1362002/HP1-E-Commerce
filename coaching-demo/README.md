# BrightPath Academy — coaching demo

A portfolio demo site for a **fictional** tuition and entrance-coaching centre in
Coimbatore. It is not a real business: every name, fee, timing, seat count and
result on the page is made up, and the footer says so.

Built on the same pattern as `hp-gym/` — vanilla HTML, CSS and JavaScript, no
build step, no dependencies, no external images.

## Run it

```bash
cd "Portfolio Websites"
python3 -m http.server 4321
```

Then open <http://127.0.0.1:4321/coaching-demo/>.

## Files

| Path | What it is |
|---|---|
| `index.html` | The whole site: hero, courses, batches, faculty, results, admission |
| `404.html` | Not-found page, same header and footer |
| `css/style.css` | The design system — tokens, components, one responsive block |
| `js/main.js` | Nav, reveal, counters, course filter, course pre-fill, demo form |
| `favicon.svg` | Tab icon |
| `site.webmanifest`, `robots.txt`, `vercel.json` | Metadata and headers |

There is no `images/` folder. The blackboard, the bar chart and every icon are
inline SVG over CSS gradients.

## Sections

1. **Hero** — tagline, two buttons, drawn blackboard, four fact chips
2. **Courses & fees** — 12 courses across School, Exams and Skills, each with a
   fee, a weekly load and an *Enquire about this* button
3. **Batch timings** — an eight-row table with a colour-coded seats-left pill
4. **Faculty** — four invented teachers
5. **Results** — three result cards plus a "how we teach" split
6. **Admission** — student name, parent's phone, course, batch, free-text note
7. **Footer** — links, office hours, and the demo disclaimer

## The batch table

The table has a `min-width` of 720px inside a `.tablewrap` that scrolls
sideways, so a narrow screen scrolls the table rather than the page. Two details
matter there:

- the wrapper has `tabindex="0"` and a label, so the scroll is reachable from the
  keyboard and announced as a group;
- a `.swipe-hint` line appears below 900px telling people the table scrolls,
  because a cut-off column is otherwise easy to miss.

Seat pills are green by default, amber under five seats (`.seats--low`) and red
when full (`.seats--full`) — colour plus the word, never colour alone.

## Courses and the enquiry form

Every course is written into `index.html`; the filter only sets `hidden` on the
cards that do not match, so **the full list is readable with JavaScript switched
off**. The filter bar is hidden by `html:not(.js) .filters` in that case.

*Enquire about this* selects that course in the admission form and scrolls to it.
The `data-book` value matches the `<option value>` exactly.

## Nothing is ever sent

This page asks for a **parent's phone number**, so it matters more here than
anywhere else that the form is inert:

- no `action`, no `fetch`, no `XMLHttpRequest`, no `localStorage`, no cookies;
- `submit` is intercepted, the success line starts with *"Demo form: nothing is
  sent"*, and the form is reset in the same handler;
- the phone field carries a visible hint saying the number never leaves the
  browser.

"Call the office" does not dial. There are no real phone numbers, email addresses
or street addresses anywhere: the address is "No. 00, Demo Street, Coimbatore
641000" and the only email is at `example.com`, which is reserved for
documentation.

## Accessibility notes

- Skip link is the first focusable thing on the page.
- The mobile menu closes on the burger, a link, a tap outside, Escape,
  back/forward, and on growing past the breakpoint.
- `prefers-reduced-motion` stops the ticker, the counters and every transition.
- Headings run h1 → h2 → h3 with no jumps.
- The table uses `<caption>` and `scope="col"` headers.

## Not indexed

Both pages carry `<meta name="robots" content="noindex">`. The `robots.txt` here
is for completeness only — a crawler reads only the one at the domain root.
