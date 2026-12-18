# SMOR website

Next.js (App Router) + Tailwind CSS, exported as a static site. Thai at `/`, English at `/en/`.

## Branches

- `main`: source code
- `plesk`: the built site, ready to serve. Point Plesk at this branch, not `main`

## Edit

- Text, projects, clients and contact details: `lib/content.ts`
- Photos: `assets/`, registered in `lib/images.ts`
- Colours and motion: `app/globals.css`

`npm install`, then `npm run dev` to preview.

## Deploy to Plesk

`npm run build` writes the site to `out/`. Upload everything inside `out/`, including the hidden `.htaccess`, to the domain's `httpdocs`. It must sit at the root of a domain or subdomain. Node.js is not needed on the server.
