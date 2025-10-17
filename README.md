# Itinerary Builder – PDF Generator (Vigovia Task)

Frontend-only itinerary builder that captures trip details and generates a downloadable PDF closely matching the provided Figma design.

## Tech Stack

- Vite
- React (no TypeScript)
- Tailwind CSS (with @tailwindcss/forms)
- html2canvas + jsPDF (client-side PDF export)

## Features

- Add/remove itinerary days with Morning/Afternoon/Evening activities and an optional image per day.
- Capture flights, hotel stays, inclusions/exclusions, notes, scope of service, and a payment plan.
- A live A4 preview that mirrors the final PDF; click “Get Itinerary (PDF)” to download.
- Color, layout, and structure aligned with the Figma reference (gradient header, left rail day badges, tables, lavender section cards).

## Getting Started

1. Install dependencies:
   - npm: `npm install`
2. Start dev server: `npm run dev`
3. Open `http://localhost:5173`
4. Fill the form on the left, review the live preview, then press “Get Itinerary (PDF)”.

## Build

- `npm run build` then `npm run preview` to serve the production build locally.

## Notes

- No backend or external APIs used.
- The generated PDF is created from the preview DOM node with multi-page support.
- The design image is included under `public/design-reference.png` for visual parity.

## Deliverables (as requested)

- Push this project to a GitHub repository and share the link.
- Record a Loom walkthrough demonstrating:
  - Entering data in the form.
  - Generating and downloading the PDF.
- Provide a live link if deployed (e.g., Netlify, Vercel static, GitHub Pages).

## GitHub Link

**Clone the git**

```bash
https://github.com/vishnuu5/Itinerary-Builder-PDF-Generator.git
```

## Demo video

[View Demo project](https://www.loom.com/share/6c0029447f384de79a215fb2b5260d14?sid=084ea3ab-4359-4c39-bf91-92c8132121b4)
