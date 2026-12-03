# Alto

The Alto website. Built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4 and shadcn.

## Run it locally

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open http://localhost:3000.

## Scripts

| Command          | What it does                    |
| ---------------- | ------------------------------- |
| `pnpm dev`       | Start the dev server            |
| `pnpm build`     | Build for production            |
| `pnpm start`     | Serve the production build      |
| `pnpm lint`      | Run ESLint                      |
| `pnpm typecheck` | Type check with TypeScript      |
| `pnpm test`      | Run the Vitest unit tests       |
| `pnpm format`    | Format everything with Prettier |

## How data flows

component → `_action.ts` (server action, never throws) → `src/services/<feature>.services.ts` → `src/lib/httpClient.ts`.
The browser never sees the API address. Leave `API_URL` empty to run the site as a design concept.

## Deploy on Vercel

Import the repo, keep the default Next.js settings, and set `API_URL` to the Alto backend address.
