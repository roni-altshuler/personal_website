# Roni Altshuler

[Personal website](https://www.ronialtshuler.com) for my work in experimental immunology and computational biology. I’m a PhD candidate in the Ron-Harel Lab at the Technion.

- [Research & Experience](https://www.ronialtshuler.com/research) covers my current methods, doctoral candidacy and earlier roles in genomics, imaging and gene editing.
- [Software Projects](https://www.ronialtshuler.com/projects) links to seven public repositories, their methods and the last published demos. The source can be ahead of the website. [Baseline Tennis Predictor](https://roni-altshuler.github.io/tennis_predictor/) uses fictional players and ratings.
- [About](https://www.ronialtshuler.com/about) covers my education, research skills and interests outside of research.
- [Contact](https://www.ronialtshuler.com/contact) includes email, LinkedIn and GitHub.

## Running locally

Use Node.js 22 or newer. Run `npm ci` and `npm run dev`. The site uses Next.js App Router, React, locally hosted Inter and system serif headings. A single light palette combines off-white, graphite and deep teal. Cards remain still. Links, buttons and focus outlines provide feedback without pointer tracking.

## Content and privacy

Edit the public content in `src/data/`. Update `repositories.js` at an intentional release after checking each GitHub repository and deployed demo independently. Stars open GitHub’s public stargazer list as JSON. The cards and `/api/github` share a dated snapshot. Neither requires API credentials or fetches GitHub data at runtime. The original institutional artwork and approved portrait remain local site assets.

[Content sources](docs/content-sources.md) describes the public research boundary. Publications, a CV download and unpublished research materials are absent. Earlier education, skills and experience URLs redirect to their current sections.

## Verification and deployment

Run `npm run lint`, `npm run build` and `npm run test:e2e`. Playwright starts a production server on port 3100. Use a separate directory for the development server. With the production server running on port 3000, `npm run screenshots` captures desktop and mobile views and `npm run check:links` checks internal links and fragments. See [maintenance](docs/maintenance.md) for external link and accessibility checks.

Vercel hosts the site with Analytics and Speed Insights. No environment variables are required. GitHub Actions runs lint, build and browser checks. Dependabot proposes dependency updates. Verify the exact revision, protected preview, release settings and rollback path before publication.

The root `vercel.json` disables automatic Git deployments on branches that include this configuration. GitHub checks still run. Releases use a manually staged build from an exact reviewed commit and a separate promotion decision. See the [release procedure](docs/maintenance.md#manual-releases).
