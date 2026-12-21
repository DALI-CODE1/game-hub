# Game Hub

Game Hub is a React and TypeScript application for discovering games from the
[RAWG Video Games Database API](https://rawg.io/apidocs). Browse games, search by
name, filter by genre and platform, and change the sort order.

## Requirements

- Node.js 18 or newer
- npm
- A RAWG API key

## Run locally

1. Install dependencies:

   ```sh
   npm ci
   ```

2. Create a local environment file:

   ```sh
   cp .env.example .env.local
   ```

3. Set `VITE_RAWG_API_KEY` in `.env.local` to your RAWG API key.
4. Start the development server:

   ```sh
   npm run dev
   ```

## Production build

```sh
npm run build
npm run preview
```

The production build is written to `dist/`. The build checks TypeScript before
creating the Vite bundle.

## Deploy to Vercel

1. Import this repository into Vercel.
2. Add `VITE_RAWG_API_KEY` under **Project Settings → Environment Variables**.
   Set it for each environment you deploy (Production, Preview, and optionally
   Development).
3. Deploy. The included `vercel.json` configures the Vite build output and
   single-page-app fallback.

Vercel uses `npm run build` and serves the `dist/` directory.

## Environment variable security

Vite embeds variables prefixed with `VITE_` into the browser bundle. The RAWG
API key is therefore visible to visitors; it must not be treated as a private
server-side secret. Use an API key intended for browser use, and apply any
available usage or origin restrictions in your RAWG account. Do not commit
`.env.local` or other environment files.

If an API key was previously committed to a public repository or deployed
bundle, replace it in RAWG and update the environment variable.
