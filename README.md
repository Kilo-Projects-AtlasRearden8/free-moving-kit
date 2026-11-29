# Free Moving Kit

A free, printable, fillable moving kit for people moving house. No account needed. Credit Asdale Dynamics, LLC.

## What's inside

- Room-by-Room Moving Checklist — packing checklist by room
- Box-Label System — consistent box labels so nothing gets lost
- Address-Change List — update your address everywhere it matters
- Utility-Transfer Tracker — transfer or cancel utilities when you move
- Essentials-Box List — what to pack for your first night

Every file is Markdown plus a printable HTML version. Open an HTML file in your browser and print (Ctrl+P or Cmd+P).

## Usage

Open any kit file in your browser and print:

```
open kit/room-by-room-checklist.html
open kit/box-label-system.html
open kit/address-change-list.html
open kit/utility-transfer-tracker.html
open kit/essentials-box-list.html
```

Or open the kit index and print from there:

```
open kit/index.html
```

If you prefer the command line on Linux:

```
xdg-open kit/index.html
```

Each HTML page has print-ready CSS that hides navigation and keeps each section together on the page. Fill the form in on screen, or print it blank and fill it in by hand.

## Files

- `kit/index.html` — kit index
- `kit/kit-styles.css` — shared print styles
- `kit/room-by-room-checklist.{md,html}`
- `kit/box-label-system.{md,html}`
- `kit/address-change-list.{md,html}`
- `kit/utility-transfer-tracker.{md,html}`
- `kit/essentials-box-list.{md,html}`

## Tests

Run the offline test suite:

```
npm test
```

Or run Node's test runner directly:

```
node --test test/kit.test.js
```

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. Credit Asdale Dynamics, LLC.
