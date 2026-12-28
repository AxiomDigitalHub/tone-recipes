# Fader & Knob

The code for [faderandknob.com](https://faderandknob.com): guitar tone recipes, guides and tools. Built with Next.js.

## Run it

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

- `npm test` runs the tests
- `npm run lint` checks the code
- `npm run build` makes a production build

## Hosting

Every push to `main` goes live. GitHub Actions (`.github/workflows/build-image.yml`) runs the tests, builds a Docker image, and restarts the site on our DigitalOcean server with it. Cloudflare sits in front.

The site left Vercel in July 2026. `docs/MIGRATION.md` has the history and server setup.
