# Oriel — Courtyard residences

[Explore Oriel](https://oriel-residences-two.vercel.app/) · Nordhavn, Copenhagen

[![Oriel’s Copenhagen apartment façade and links to the residences and waterfront](./preview.webp)](https://oriel-residences-two.vercel.app/)

A small residential collection organized around light, privacy and access to the harbor. Switch the façade between **Day** and **Evening**, then open **Follow the light** to move from the kitchen at 07:30 to the bedroom at 18:20.

## Three ways to live here

| Home | Layout | Detail to look for |
| --- | --- | --- |
| The Garden Flat | 1 bedroom · 74 m² | A planted patio opening to the courtyard |
| The Corner Flat | 2 bedrooms · 112 m² | Windows facing two directions |
| The Roof House | 3 bedrooms · 164 m² | A sheltered rooftop dining area |

Explore the harbor view, save the homes you prefer and download a viewing request. Saved homes stay in this browser. The fictional development uses AI-generated imagery and illustrative measurements. Requests are drafts and never reach a sales office.

## Local preview

Open `index.html` or run `python -m http.server 8000` from the repository root and visit [localhost](http://localhost:8000/). No build or environment variables are needed.

## Implementation

The site uses HTML, CSS and browser JavaScript. Keep the daylight and evening assets aligned when changing the façade. Edit the interior cards in `index.html` alongside the apartment records in `app.js`.

Touch scrolling stays native. Keyboard controls and the system’s reduced-motion preference provide alternatives to animated navigation. Desktop wheel smoothing uses the bundled [Lenis library](./assets/lenis-license.txt) under MIT. [Manrope](./assets/manrope.txt) and [Playfair Display](./assets/playfair-display.txt) are served from local font files.
