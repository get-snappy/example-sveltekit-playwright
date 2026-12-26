# SvelteKit + Playwright + Get Snappy Example

Demonstrates visual regression testing of a SvelteKit 2 + Svelte 5 + Tailwind CSS v4 application using `@playwright/test` and `@get-snappy/playwright`.

## Highlights

- Static adapter (`@sveltejs/adapter-static`) with `local_dist_dir: "build"`
- Responsive desktop (`1280x720`) and mobile (`375x812`) captures
- Interactive search & select filter state preserved in dark mode

## Run Locally (No API Key Required)

```bash
npm install
npx get-snappy install-browsers
npm run snappy:dry-run
```
