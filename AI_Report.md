# AI Report

## Tools Used
- ChatGPT (gpt-5 Thinking mini) — used to generate the project scaffold, helper functions, and component templates.
- GitHub Copilot (optional) — used locally for quick completions while refining UI.

## Where AI helped most
1. Tailwind component layouts (Header, HeroBanner, MovieRow) — layout and class selection.
2. Server-side data-fetch helpers in `lib/tmdb.ts` — fetch wrappers, error handling, and revalidation hints.
3. App Router page structure and dynamic route patterns.

## Deployment
- Vercel live URL: (add your deployed Vercel URL here after deployment)
- GitHub repository: (add your GitHub repo URL here)

## Notes
- TMDB API key is stored only server-side (`process.env.TMDB_API_KEY`).
- Replace local `.env.local` with Vercel Environment Variable `TMDB_API_KEY` for production.
