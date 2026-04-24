# New Year Countdown

A lightweight, animated countdown to the next New Year — built with plain HTML, CSS, and JavaScript. No build step, no dependencies.

![Preview](https://plus.unsplash.com/premium_photo-1661547823077-90faa6eaf4be?q=80&w=1170&auto=format&fit=crop)

## Features

- Live countdown to `January 1, 00:00:00` of next year (days / hours / minutes / seconds)
- Modern glassmorphism UI with animated gradient title and ambient background
- Fully responsive — 4 columns on desktop, 2×2 grid on mobile
- Fluid typography via `clamp()` — scales smoothly across screen sizes
- Respects `prefers-reduced-motion` for accessibility
- Zero dependencies, zero build tooling

## Project structure

```
New Year Countdown/
├── index.html    # Markup
├── style.css     # Styling + animations + responsive rules
└── script.js     # Countdown logic
```

## Getting started

Clone or download the project, then open [index.html](index.html) directly in a browser.

```bash
# Windows
start index.html

# macOS
open index.html

# Linux
xdg-open index.html
```

Or serve it locally with any static server:

```bash
npx serve .
# or
python -m http.server
```

## How it works

[script.js](script.js) computes the next New Year target from the current year and updates the DOM every second:

```js
const currentYear = new Date().getFullYear();
const newYearTime = new Date(`january 01 ${currentYear + 1} 00:00:00`);

setInterval(updateCountDown, 1000);
```

Each time unit is derived from the millisecond diff using modulo arithmetic, then zero-padded for display.

## Customization

- **Target date** — edit `newYearTime` in [script.js](script.js#L9) to count down to any date.
- **Background image** — swap the Unsplash URL in [style.css](style.css) (`body` background).
- **Accent colors** — tweak the `--accent-1/2/3` CSS variables at the top of [style.css](style.css).
- **Fonts** — the Google Fonts import at the top of [style.css:1](style.css#L1) loads Poppins + Roboto Slab.

## Browser support

Works in all modern browsers. Uses `backdrop-filter` (glass effect), `clamp()`, and `100dvh` — all widely supported in current Chrome, Edge, Firefox, and Safari.

## License

MIT — free to use, modify, and share.
