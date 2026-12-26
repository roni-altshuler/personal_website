# Website maintenance

## Before publishing a change

Use Node.js 22 or newer. Install dependencies with `npm ci`, then run:

```sh
npm run lint
npm run build
npx playwright install chromium
npm run test:e2e
```

Playwright starts the production server on `http://127.0.0.1:3100`. To test an already running instance, set `PLAYWRIGHT_BASE_URL` to its origin. Tests cover all five public pages at desktop, 390px and 320px widths, fixed light styling regardless of device color preference, automated accessibility on every desktop page and representative narrow home/contact pages, keyboard navigation, focus restoration, reduced motion, no-JavaScript content, contact copying, and legacy redirects. Pointer checks verify stationary reading panels, visible link outlines and touch navigation. A separate laptop test checks the portrait, contact action and affiliations. Repository checks compare rendered cards with the static JSON endpoint. Content checks cover heading punctuation and loading institutional logos. Automated checks complement manual keyboard and screen-reader testing; they do not establish complete accessibility compliance.

For visual review, start the site with `npm start`, then run `npm run screenshots`. Captures include all five pages in light mode at three widths and are saved under `screenshots/current/`. Set `SCREENSHOT_BASE_URL` and `SCREENSHOT_PHASE` to override the origin or output subdirectory. Review text wrapping, image crops, reading order, focus states, and small-screen contact/navigation controls.

With the server running, `npm run check:links` checks internal destinations and section anchors. `npm run check:links -- --external` additionally checks external HTTP links. Set `LINK_CHECK_BASE_URL` to test a preview or production site. An external timeout or bot restriction requires manual verification; it is not proof that a destination is broken.

## Public repository snapshot

At each release, start signed out on the homepage and follow All Projects. Check that each of the nine cards opens its public repository with a single action. Follow the GitHub About website and README links to the public app. Verify the served release and check the card’s features, figures and limitations against it. Flag missing links, outdated documentation and differences between the default branch and production. External web links should open in a new tab with `noopener noreferrer`. Internal links and email should keep their default behavior.

Update the date and public data in `src/data/repositories.js`. For each public repository, record GitHub’s `stargazers_count`, `forks_count`, `language`, `subscribers_count` and `pushed_at`. The endpoint retains the existing `watchers` and `updatedAt` keys for the final two fields. Keep the last push timestamp in the endpoint and omit it from both sets of project cards. Preserve real zeroes. Hold an incomplete update if a value cannot be checked. Exclude credentials, traffic data and user lists. The static endpoint and cards require no scheduled job.

## Quarterly content review

- Confirm the current academic role, dates, institution names, and preferred contact address.
- Review research descriptions and metrics against their supporting sources. Describe individual contributions accurately and confirm permission before sharing unpublished findings, slides, data, or third-party figures.
- Verify repository links, collaborators and institutional destinations. Remove stale project metadata and broken links.
- Add publications only when there are actual entries to show. No placeholder publication page is required.
- Keep skills attached to concrete examples; remove tools that no longer represent current experience.
- Review social previews, canonical URLs, sitemap routes, and search snippets after page changes.

## Dependencies and security

Dependabot checks npm weekly and GitHub Actions monthly. Review update pull requests promptly and run the complete checks before merging. Next.js and its ESLint configuration are grouped, as are React and React DOM. Major updates to Next.js, its ESLint configuration, and ESLint require a coordinated migration and are excluded from automatic version proposals. Minor and patch proposals remain enabled. Revisit these exclusions during framework upgrades. See the [Dependabot ignore option](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference#ignore) for the update policy. Read upstream advisories and prioritize security updates; a clean dependency audit alone does not establish that the application is secure. Keep the lockfile committed and never place tokens or private source material in public assets.

## Performance review

Use Vercel Speed Insights or another real-user monitoring source to assess Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS). Compare the 75th percentile by mobile/desktop segment over a meaningful date range and record sample size. If traffic is too low, report insufficient field data rather than inventing a score. Supplement field data with repeatable local Lighthouse or browser traces when diagnosing regressions, recording device, network profile, route, and commit. Review image sizes, font loading, third-party scripts, and JavaScript cost when measurements justify changes.

## Manual releases

The root [Git deployment configuration](https://vercel.com/docs/project-configuration/git-configuration) sets `git.deploymentEnabled` to the boolean `false`. This stops automatic builds from Git pushes across branches containing the configuration. Older branches can still trigger deployments if their revision lacks the file. GitHub Actions runs separately.

Before release, confirm the exact reviewed revision and green checks. Recheck usage, project identity, current production target, rollback eligibility and manual domain assignment. Keep automatic assignment off. Use a clean checkout of the full approved commit SHA. Verify `git rev-parse HEAD`, the tested tree and a clean working directory. Use the existing Vercel project and its production settings.

For an explicitly authorized release, the [staged production command](https://vercel.com/docs/cli/deploy#skip-domain) is `vercel deploy --prod --skip-domain`. Confirm the resulting SHA, project, production target and unchanged public aliases. Inspect the protected deployment in an authorized browser and check the portrait, navigation, project links and contact actions on desktop and mobile. Promote that same build only after the separate release decision. Recheck the apex, www and rollback target immediately afterward.

## Continuous integration

The Website checks workflow runs install, lint, production build, and Chromium regression tests for pull requests and pushes to main/master. Browser reports are retained as artifacts for 14 days. Deployment remains separate from these checks.

## Dependency overrides

The root `postcss` override reuses the patched direct PostCSS dependency for Next.js as well. Next.js 15.5 otherwise pins an older nested PostCSS release. Keep the override until upstream's dependency is patched; review it when upgrading the framework, and verify production builds after changes.


## Local Editor Preview

The localhost preview permits same-origin frames and VS Code webview origins. Public hostnames continue to send `frame-ancestors 'none'`. The layout adapts to narrow desktop editor panes. The page background remains still. Pointer and keyboard feedback uses static outlines and color. Reduced motion disables transitions.
