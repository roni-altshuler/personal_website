# Portfolio snapshot for GitHub Pages

This emergency copy is scoped to `/personal_website/` on the owner's GitHub Pages host. The source is the reviewed Next.js build of `64ebf74e79581f33e50ef6ef76677cdd983b0168`. A normal push or pull request cannot publish it. Leave the existing domain and Vercel project in place until a separate migration decision.

## Check locally

Use a fresh temporary directory to keep the deployment separate from the repository.

```sh
directory=$(mktemp -d)
python3 github-pages/package.py "$directory/personal_website"
(cd "$directory/personal_website" && sha256sum --check -) < github-pages/manifest.sha256
python3 -m http.server 8080 --bind 127.0.0.1 --directory "$directory"
```

Open `http://127.0.0.1:8080/personal_website/`. Check all five pages, reload the education and project bookmarks, and open `404.html` to test the return link. Check keyboard and touch navigation, the approved portrait crop, copy email, all nine repository links and the no-JavaScript experience. Check a genuinely missing URL on Pages after publishing.

## Source and limits

The package combines only files in the pinned manifest. HTML comes from prerendered pages, with project-prefixed links, local images and fonts, and small scripts for navigation, copying and redirects. The snapshot excludes Next.js runtime code, analytics and server functions. The existing project metadata is static. Both `api/github/` and `api/github.json` contain the same public response. Use the latter for the JSON content type.

Directory URLs use trailing slashes. Legacy routes use client-side redirects with a plain link and a no-script fallback. Pages cannot reproduce custom response headers or permanent HTTP redirects. The temporary site uses `noindex, follow` with the original canonical URLs. Its sitemap lists project URLs. Do not submit that sitemap or point this package at a root domain.

To update, build the reviewed application locally, regenerate and review the snapshot against the actual site, then refresh the manifest, its workflow digest and the source tree pins together. The publication job deliberately has no dependency install, application build or data refresh. It aborts on drift in the pinned sources or output files.

## Release and rollback

1. Review the exact main commit and its Website checks. After authorization, choose **GitHub Actions** under this repository's Pages settings. Keep the custom domain empty and HTTPS enabled. Restrict the `github-pages` environment to main. Confirm that both pinned Pages actions are allowed.
2. Run **Publish portfolio to GitHub Pages** on main with its full approved SHA. The default only verifies the package. Set `deploy` to true only for an approved release. The workflow checks main again before deployment and verifies the served homepage. Never retry a failed publish without first checking the deployed state.
3. Verify HTTPS, the homepage hash, direct routes, bookmarks, the 404, artwork, navigation and outbound links in a signed-out browser. Check the five sibling project URLs before advertising any change.
4. If the first release fails, unpublish this project's Pages site. For later rollback, restore the last verified snapshot and its matching source pins through review, then dispatch the reviewed main revision. No DNS changes are part of this procedure.
