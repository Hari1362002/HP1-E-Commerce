# Lavanyagowri — Portfolio

A single-page animated portfolio built from Lavanyagowri's creative deck
(brand strategy, creative production and integrated campaigns).

## Stack
Plain HTML, CSS and vanilla JS — no build step, no dependencies.

| File | What's in it |
| --- | --- |
| `index.html` | All content: hero, intro, five case studies, the problem/opportunity section, capabilities, contact |
| `styles.css` | Design tokens, layout, and every animation's resting/active state |
| `main.js` | Loader, split-text, scroll reveals, parallax, marquee, custom cursor, magnetic buttons, case-study overlay |
| `assets/` | Artwork cropped from the source deck, plus favicon and share image |

## Work included
1. **Yamayoga** — Instagram audit (brand audit & identity)
2. **Coca-Cola** — the brief (Double Diamond, Gen Z Asia)
3. **Ambuja Cement** — Jai Hind Independence Day post
4. **Moment Pakkad** — Coca-Cola print & OOH
5. **Coke Slop** — four-week integrated digital campaign

## Run locally
```
node .claude/serve.js     # http://localhost:4321
```

## Deploy
Static site, zero config:
```
vercel --prod
```

## Editing content
Every case study lives inside a `<template class="proj__case">` in `index.html`,
right under the card that opens it. Edit the template and the overlay updates —
no JS changes needed.
