# Portable portfolio for GitHub Pages

The same approved pages can load at the repository path and the domain root. The frozen input is the reviewed Next.js build of `64ebf74e79581f33e50ef6ef76677cdd983b0168`. Normal pushes and PRs cannot publish either version. The original 38-file emergency package and manifest remain intact.

## Two publication profiles

| Profile | Allowed Pages destination | Discovery |
| --- | --- | --- |
| `project` | The HTTPS project URL, with no custom domain | Transition copy. All pages use `noindex, follow` and the five main pages have www canonicals. Social cards and the temporary sitemap use the project URL. |
| `www` | The HTTPS root of `www.ronialtshuler.com` after the transition homepage is verified | Five indexable www pages. Canonicals, sitemap, portrait and social images use www. Aliases, redirects and the 404 remain excluded from indexing. |

Normal navigation and assets use relative URLs. CSS resolves fonts from its own directory. Old file paths remain available for cached documents. The packager generates a second set of paths under `personal_website/` so an incoming project URL can retain its prefix. The recovery pages use fixed relative destinations and preserve query strings and fragments. With JavaScript off, they render the full content. The 404 uses same-origin paths that work even on deeply nested URLs. No individual project assets or data feeds are fetched at runtime.

## Local review

Run from the repository root in a clean checkout. Use a new directory for each run.

```sh
directory=$(mktemp -d)
python3 -B github-pages/portable.py project "$directory/public/personal_website"
python3 -B github-pages/portable.py www "$directory/www"
python3 -m http.server 8080 --bind 127.0.0.1 --directory "$directory/public"
```

Open `http://127.0.0.1:8080/personal_website/`. Repeat with the same server pointed at `"$directory/public/personal_website"` and then `"$directory/www"`, visiting `http://127.0.0.1:8080/`. Test touch, keyboard, direct routes, education and project bookmarks, old links, 404 recovery, the portrait and all nine GitHub buttons. A plain Python server needs a custom 404 handler to exercise real missing requests.

The frozen content and public GitHub response are unchanged. Use `api/github.json` for JSON MIME. Directory paths use trailing slashes. Client-side redirects and no-script links replace server-side permanent redirects. Pages cannot reproduce the application's custom HTTP headers. Refresh the reviewed input, source pins and both output hashes together after any future change. Review the migration gate again before regular post-cutover updates.

## Controlled handoff

1. Verify the exact reviewed main revision, passing checks, action allowlist, main-only environment and independent recovery access. The manual workflow defaults to verification only. Only an approved dispatch with `deploy` enabled publishes.
2. First publish `project` on this repository with no custom domain. Confirm its served hash, mobile navigation and deep links. Verify all five sibling project URLs separately. Do not use the original path-only package at a root.
3. Obtain separate approval and verify domain ownership, DNS records and rollback readiness. Bind www only to this project. A project URL can start redirecting as soon as the domain is set. The dual paths address URL resolution, not DNS or certificate delays. Do not proceed if the current site and an independent fallback cannot cover that interval.
4. After the DNS change, verify both TLS certificates, apex-to-www redirects, the transition homepage hash on www, old bookmarks and sibling sites. Enable HTTPS enforcement when available. Only then authorize `www` on the reviewed SHA. The workflow refuses any other hostname and requires the transition homepage bytes before publishing. Recheck the signed-out site, sitemap, metadata and all routes before announcing the new location.
5. If a release outcome is uncertain, inspect it before another dispatch. During a domain reversal, restore DNS only to a healthy origin. Leave domain bindings in place until caches expire. Once DNS is clear and the project domain is removed, the `project` profile can serve the project URL again. Never leave DNS pointing to an unbound site.
