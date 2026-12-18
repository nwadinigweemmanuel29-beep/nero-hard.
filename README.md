# NERO HARD — Cloudflare Workers

A responsive, multi-section brand website with a Cloudflare Worker API for motivational and faith-based quotes.

## What's included
- Premium black-and-gold responsive design
- Home, Our Code, Motivation, Faith, Journal and Connect sections
- X and TikTok links
- Worker API: `/api/quotes` and `/api/health`
- Static assets served by Cloudflare Workers Static Assets

## Run locally
1. Install Node.js (LTS).
2. Open this project folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL Wrangler prints.

## Deploy to Cloudflare Workers
1. Sign in to Cloudflare and open **Workers & Pages**.
2. Create a Worker project or connect this GitHub repository using Workers Builds.
3. If deploying from a local terminal, run `npx wrangler login`, then `npm run deploy`.
4. The first deployment will provide a `*.workers.dev` address.

For a Git-connected deployment, use `npm install` as the install command and `npx wrangler deploy` as the deploy command. The repository root contains `wrangler.jsonc`.

## Customize
- Update the social links in `public/index.html`.
- Add or edit quote entries in `src/index.js`.
- Update brand copy and sections in `public/index.html`.
- Change colors and typography in `public/styles.css`.

No paid API or secret key is required for this first release.
