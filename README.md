# DIAMOND Football Academy public website

This is the existing Next.js public website for the DIAMOND Football Academy. It connects to the WordPress WPGraphQL API and supports Arabic RTL and English LTR routes.

## Local development

Copy `.env.example` to `.env.local` and set local/production endpoints for standard Next.js:

```dotenv
WORDPRESS_GRAPHQL_URL=https://positive-lightgoldenrodyellow-peafowl-05.hostingersite.com/graphql
PUBLIC_SITE_URL=http://127.0.0.1:4173
```

Run:

```sh
npm install
npm run dev
```

## Routes

- `/` and `/ar`
- `/about` and `/ar/about`
- `/programs` and `/ar/programs`
- `/coaches` and `/ar/coaches`
- `/gallery` and `/ar/gallery`
- `/news` and `/ar/news`
- `/contact` and `/ar/contact`
- `/player-registration` and `/ar/player-registration`

`/en` and `/en/*` compatibility routes redirect to the equivalent English route.

English and Arabic content is read from the matching bilingual WordPress ACF fields. Static interface labels are centralized in `src/lib/translations.ts`. Extracted PDF visuals are organized in `public/images/`; see [`../diamond-wp/project-docs/PDF-DESIGN-MAPPING.md`](../diamond-wp/project-docs/PDF-DESIGN-MAPPING.md) for page/source mappings and content caveats.

## Validation

```sh
npm run lint
npx tsc --noEmit
npm run build
npm run build:vinext
npm run start:vinext
```

Do not run `npm run deploy:vinext` until Cloudflare deployment is explicitly approved.

## Cloudflare environment

Set `WORDPRESS_GRAPHQL_URL` to the hosted WordPress GraphQL endpoint and `PUBLIC_SITE_URL` to the public frontend URL. The deployed production values are the Hostinger GraphQL endpoint and `https://diamond-fa.mahmoudeid.workers.dev`. See `project-docs/FRONTEND-IMPLEMENTATION.md` and `project-docs/DEPLOYMENT.md` in the WordPress project for architecture and deployment details.
