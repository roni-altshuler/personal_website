# Roni Altshuler

[Personal website](https://www.ronialtshuler.com) for my work in experimental immunology and computational biology. I’m a second-year PhD student in the Ron-Harel Lab at the Technion.

- [Research & Experience](https://www.ronialtshuler.com/research) covers my current methods and earlier roles in genomics, imaging and gene editing.
- [Software Projects](https://www.ronialtshuler.com/projects) links to nine public GitHub repositories and summarizes their methods and limitations. [Diamond](https://github.com/roni-altshuler/mlb_predictor) and [Blue Line](https://github.com/roni-altshuler/nhl_predictor) cover historical baseball and hockey games. [Tennis Predictor](https://github.com/roni-altshuler/tennis_predictor) uses fictional players and ratings. It has no real-world accuracy record.
- [About](https://www.ronialtshuler.com/about) covers my education, research skills and interests outside of research.
- [Contact](https://www.ronialtshuler.com/contact) includes email, LinkedIn and GitHub.

## Running locally

Use Node.js 22 or newer. Run `npm ci` and `npm run dev`. The site uses Next.js App Router, React and locally hosted Inter for headings and body text. The light palette combines cream, slate and indigo with violet hover and keyboard focus cues. Cards remain still. Links, buttons and focus outlines provide feedback without pointer tracking.

## Content and privacy

Edit the public content in `src/data/`. Update `repositories.js` at an intentional release after checking each repository and its public documentation. The cards and `/api/github` share static public metadata. Neither requires API credentials or fetches GitHub data at runtime. The institutional artwork, portrait and decorative scientific illustrations are local assets.

[Content sources](docs/content-sources.md) describes the public research boundary. Publications, a CV download and unpublished research materials are absent. Earlier education, skills and experience URLs redirect to their current sections.

## Verification and deployment

Run `npm run lint`, `npm run build` and `npm run test:e2e`. Playwright starts a production server on port 3100. Use a separate directory for the development server. With the production server running on port 3000, `npm run screenshots` captures desktop and mobile views and `npm run check:links` checks internal links and fragments. See [maintenance](docs/maintenance.md) for external link and accessibility checks.

Vercel hosts the site with Analytics and Speed Insights. No environment variables are required. GitHub Actions runs lint, build and browser checks. Dependabot proposes dependency updates. Verify the exact revision, protected preview, release settings and rollback path before publication.

The root `vercel.json` disables automatic Git deployments on branches that include this configuration. GitHub checks still run. Releases use a manually staged build from an exact reviewed commit and a separate promotion decision. See the [release procedure](docs/maintenance.md#manual-releases).
