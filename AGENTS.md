# AGENTS.md

Rules for coding agents. See [README.md](README.md) to run, build, and deploy the site.

## Structure

| Path                              | Content                                            |
|-----------------------------------|----------------------------------------------------|
| `src/pages/`                      | Routes: home, products, docs hub, doc pages        |
| `src/pages/<slug>/privacy/`       | Second route for each product privacy policy       |
| `src/layouts/BaseLayout.astro`    | `<head>`, header navigation, footer                |
| `src/layouts/DocLayout.astro`     | Document sidebar, `updated` date, Markdown content |
| `src/content/docs/`               | Markdown documents                                 |
| `src/content.config.ts`           | Frontmatter schema                                 |
| `src/data/products.ts`            | Product card data                                  |
| `src/utils/docs.ts`               | Groups documents by `category`, then `order`       |
| `src/utils/url.ts`                | `withBase(path)`                                   |
| `src/styles/global.css`           | All styles and CSS tokens                          |
| `public/images/`                  | Product icons                                      |

- The site is `https://rationalendeavors.github.io`. The base path is `/rational-endeavors/`.
- `astro.config.mjs` sets `trailingSlash: 'always'`.
- `withBase` only adds the base path. Pass a path that starts with `/`. End route paths with `/`.
- Use `withBase` for each internal link and asset in `.astro` files.
- Use relative links between pages in Markdown. Example: `[Support](../support/)`. Do not use them in a document that two routes serve.

## Design

- Follow the Industrial Monochrome style: static, minimalist, high contrast.
- Ship zero client JavaScript. Do not add `<script>` or `client:` directives.
- Support the system light and dark themes.
- Define colors as CSS tokens in `src/styles/global.css`. Set each theme value there.
- Use `--accent` for interactive states.
- Use `--spectrum-*` only in the home page hero.
- Keep reduced-motion and forced-colors support for each visual change.

## Add a product

1. Add an entry to `src/data/products.ts`. The home and products pages read it.
2. Set `slug`. It is the anchor id of the product on `/products/`.
3. Set `links.overview`, `links.privacy`, and `links.support`.
4. Put the icon in `public/images/`. Set `icon` to `/images/<file>`.
5. Set `network`. The home page prints it after the platform. Use `Offline` only if it is true for the product.
6. Add the product to the `description` metadata in `src/pages/index.astro`.

## Add a document

Follow [Add a document](README.md#add-a-document).

## Add a support page

- The general support page is `src/content/docs/support.md`, at `/docs/support/`.
- The footer links to it. If you rename it, update the footer, `links.support`, and each Markdown link to `../support/`.
- For a product-specific page, add a document and set `links.support` to its route.

## Add a privacy policy

1. Add a document to `src/content/docs/`. Put an Effective Date in the body.
2. To use `/docs/<id>/` only, set `links.privacy` to that route. Stop here.
3. To add a `/<slug>/privacy/` route, create `src/pages/<slug>/privacy/index.astro`. Copy the ARC route file and change the document id.
4. Set `links.privacy` to the new route.
5. Update `docsCurrent` in `BaseLayout.astro`. It matches only `/docs/`, `/arc/`, `/slate/`, and `/metered/`.

Each product policy has two live routes. Keep both:

| Product | Product route       | Document route                  |
|---------|---------------------|---------------------------------|
| ARC     | `/arc/privacy/`     | `/docs/arc-privacy-policy/`     |
| Slate   | `/slate/privacy/`   | `/docs/slate-privacy-policy/`   |
| METERED | `/metered/privacy/` | `/docs/metered-privacy-policy/` |

`src/pages/<slug>/privacy/index.astro` reads the id `<slug>-privacy-policy`. If you rename the file, the build fails. Do not use relative links in a document that two routes serve, such as these. They resolve differently on each route.

## Develop and deploy

- To run and build the site, see [README.md](README.md#develop-the-site-locally).
- A push to `main` deploys to GitHub Pages. `.github/workflows/deploy.yml` also accepts `workflow_dispatch`.
- No check runs on pull requests. Build on your machine.

## Before you open a pull request

1. Run `npm ci` and `npm run build`.
2. Make sure that `dist/` has a page for each route:
   - `/`
   - `/products/`
   - `/docs/`
   - `/docs/arc-overview/`
   - `/docs/arc-privacy-policy/`
   - `/docs/slate-overview/`
   - `/docs/slate-privacy-policy/`
   - `/docs/metered-overview/`
   - `/docs/metered-privacy-policy/`
   - `/docs/support/`
   - `/arc/privacy/`
   - `/slate/privacy/`
   - `/metered/privacy/`
   - each route that you added
3. Run `grep -rl '<script' dist --include='*.html'`. Expect no output.
4. Make sure that internal links resolve.
5. Check the light theme, the dark theme, and a narrow window.
6. If you changed a document, update its `updated` date.
7. If you changed a privacy policy, also update its Effective Date.
