# subbyte

## Development

Use Bun and Node.js 22.23.4 or newer. Install the locked dependencies with
`bun install --frozen-lockfile`.

- `bun run dev` starts the local development server.
- `bun run build` generates the static site in `dist/`.
- `bun run preview` serves the last static build.

Installing dependencies in a Git checkout registers a pre-commit hook.
It checks formatting with Oxfmt, lints with Oxlint and runs Astro’s type checker.

## Deployment

Vercel serves the static build at https://www.subbyte.dev/. The blog and RSS
feed are generated at build time. No routes need on-demand rendering, so the
Astro Vercel adapter is unnecessary. `vercel.json` sets the UTF-8 header for
`llms.txt` and proxies PostHog requests after visitors opt in.

Before deploying, enable [cookieless tracking](https://posthog.com/tutorials/cookieless-tracking)
in PostHog under Settings → Project → Web analytics. After deploying, opt in
and confirm a page view appears in the project.

Existing posts keep their original RSS identifiers in `rssGuid`. New posts
can omit it to use their canonical URL.
