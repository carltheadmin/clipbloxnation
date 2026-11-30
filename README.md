# CLIPBLOX — Official Creator Network

A responsive React, Vite, and Tailwind CSS website using the same Syne, Plus Jakarta Sans, and JetBrains Mono typography and matte-black/red visual language as the ClipBlox Business Portfolio.

## Run

- `npm install`
- `npm run dev`
- `npm run build` creates the production site in `dist/`.

The production build self-hosts its fonts and JavaScript. The only brand image is the unchanged official logo at `public/clipblox-logo.png`, also used as the favicon.

## Update content

- `src/data/content.ts`: official links, navigation, the editable published community-size figure, social channels, public portfolio records, and FAQs.
- `src/data/tutorials.ts`: all four chapters and all 20 complete tutorials.
- `src/components/`: page sections, navigation, accessible native dialogs, and the learning dashboard.
- `src/index.css`: shared design tokens, editorial layouts, responsive styling, and reduced-motion support.

The 2,700+ figure is the community size stated in the official business portfolio, not an active-campaign creator count. Update it when a newer verified figure is available.

Portfolio entries link to publicly documented Nilo.io and Revix case studies. Their covers are explicitly editorial artwork, not fabricated video thumbnails. To feature an approved video, supply its real `thumbnail` and `videoUrl` in the corresponding project record. Do not publish private campaign information or unverified claims.

## Working interactions

- Sticky section navigation and a keyboard-accessible mobile drawer.
- Tutorial chapter navigation, full-text search, complete lesson dialogs, previous/next navigation, and completion tracking.
- Progress is stored locally in this browser under `clipblox-learning-progress-v1`; no account or backend is required.
- Portfolio category filters and a transparent empty state for unavailable creator clips.
- Expandable FAQ answers.
- Official Discord, Whop, social, email, and business-portfolio destinations.

## Optional browser checks

The QA scripts use Playwright and axe-core without adding them to the production dependencies:

1. `npm install --no-save playwright axe-core`
2. `npx playwright install --with-deps chromium`
3. Serve the production build with `npm run preview -- --port 4173`.
4. In another terminal, run `node scripts/qa.mjs` and `node scripts/accessibility.mjs`.

Reports and screenshots are written to `artifacts/`. The interaction suite checks nine viewport widths, all 20 lessons, persistence, dialogs, navigation, filters, FAQ state, official destinations, and mobile behavior. The accessibility suite checks desktop/mobile pages and open dialogs.