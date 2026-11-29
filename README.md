# Free Moving Kit

A free, printable, fillable moving kit for people moving house. No account, no sign-up, no tracking. Credit Asdale Dynamics, LLC.

Moving is chaotic enough without hunting for a screwdriver or wondering whether you told the post office you're gone. This kit gives you one simple system for the whole move: pack room by room, label every box, change your address everywhere it matters, transfer your utilities, and pack an essentials box so your first night is calm.

Everything prints from your browser. Fill it in on screen, or print it blank and fill it in by hand.

## Who this is for

Anyone moving — renters, homebuyers, students, military families, first-time movers. If you've never coordinated a move yourself, this kit walks you through it one step at a time.

## What's inside

- **Room-by-Room Moving Checklist** — packing checklist for every room, plus a final walk-through
- **Box-Label System** — consistent box labels so nothing gets lost and fragile items stay safe
- **Address-Change List** — update your address everywhere it matters, from the post office to your bank
- **Utility-Transfer Tracker** — transfer or cancel utilities without a gap in service
- **Essentials-Box List** — what to pack so your first night in the new home is calm, not chaotic

Each item is a Markdown file and a printable HTML file.

## Usage

Open any kit file in your web browser and print (Ctrl+P or Cmd+P on most computers):

```
open kit/index.html
open kit/room-by-room-checklist.html
open kit/box-label-system.html
open kit/address-change-list.html
open kit/utility-transfer-tracker.html
open kit/essentials-box-list.html
```

On Linux, use:

```
xdg-open kit/index.html
```

Start with the kit index, then print the pages you need. Each page has print-ready styles that hide the navigation and keep each section together on the page.

**Suggested order:**

1. Print the Room-by-Room Checklist and walk through your home before you pack anything.
2. Print the Box-Label System and label every box as you close it.
3. Print the Address-Change List two to four weeks before you move.
4. Print the Utility-Transfer Tracker and contact your utilities two to four weeks before move-out.
5. Pack your Essentials Box last so it comes off the truck first.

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
