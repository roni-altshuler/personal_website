"""Materialize a reviewed static site for the project path and custom domain."""
import argparse
import hashlib
from pathlib import Path
import re
import tempfile

from package import package

PROJECT = "personal_website"
PREFIX = f"/{PROJECT}/"
PAGES = "https://roni-altshuler.github.io" + PREFIX
SITE = "https://www.ronialtshuler.com/"
PAGES_HTML = {"index.html", "about/index.html", "research/index.html",
              "projects/index.html", "contact/index.html"}
TEMPLATE = "assets/css/d15460d95a64d2fe.css"


def digest(data):
    return hashlib.sha256(data).hexdigest()


def html(name, source, css, *, primary, alias):
    # Pages supplies the trailing slash on directory routes. No base tag is
    # needed, so fragments and the keyboard skip link stay in this document.
    depth = name.count("/") + int(alias)
    root = "../" * depth or "./"
    text = source.decode().replace(TEMPLATE, css)
    if name != "404.html":
        text = re.sub(r'((?:href|src)="|url=)' + PREFIX, r'\g<1>' + root, text)
    # A 404 can be arbitrarily deep. Its absolute same-origin project paths
    # resolve on both hosts because the custom root also contains that prefix.
    if name in PAGES_HTML:
        route = name.removesuffix("index.html")
        text = re.sub(r'<link rel="canonical"[^>]+>',
                      f'<link rel="canonical" href="{SITE}{route}"/>', text)
        if primary and not alias:
            text = text.replace('content="noindex, follow"', 'content="index, follow"')
        if alias:
            # When the host keeps the old URL prefix, preserve the bookmark.
            # Without JS the full noindex page and ordinary links still work.
            tag = f'<script src="{root}assets/restore.js" data-route="{root}{route}"></script>'
            text = text.replace("</head>", tag + "</head>")
    elif name == "404.html":
        text = re.sub(r'<link rel="canonical"[^>]+>', '', text)
    if primary:
        text = text.replace(PAGES, SITE)
    return text.encode()


def render(frozen, primary):
    output = {}
    css = frozen[TEMPLATE].replace(b"url(/personal_website/assets/media/", b"url(../media/")
    new_css = "assets/css/" + digest(css)[:16] + ".css"
    output[new_css] = css
    output["assets/restore.js"] = Path(__file__).with_name("restore.js").read_bytes()
    for name, data in frozen.items():
        if name.endswith(".html") and not name.startswith("api/"):
            output[name] = html(name, data, new_css, primary=primary, alias=False)
        elif name == "sitemap.xml" and primary:
            output[name] = data.replace(PAGES.encode(), SITE.encode())
        elif name == "robots.txt" and primary:
            output[name] = (f"User-agent: *\nAllow: /\nDisallow: /api/\n"
                            f"Disallow: /{PROJECT}/api/\nSitemap: {SITE}sitemap.xml\n").encode()
        else:
            # Retain the previous CSS URL for visitors with cached HTML.
            output[name] = data

    # A redirect may deliver /projects/ or /personal_website/projects/ to
    # www. Cover both shapes, including cached asset and metadata requests.
    for name, data in list(output.items()):
        if name == ".nojekyll":
            continue
        if name.endswith(".html") and not name.startswith("api/"):
            data = html(name, frozen[name], new_css, primary=primary, alias=True)
        output[PROJECT + "/" + name] = data
    return output


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("profile", choices=["project", "www"])
    parser.add_argument("directory", type=Path)
    args = parser.parse_args()
    with tempfile.TemporaryDirectory() as temp:
        site = Path(temp) / "reviewed"
        package(site)
        frozen = {p.relative_to(site).as_posix(): p.read_bytes()
                  for p in site.rglob("*") if p.is_file()}
    output = render(frozen, args.profile == "www")
    args.directory.mkdir(parents=True, exist_ok=False)
    for name, data in sorted(output.items()):
        path = args.directory / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(data)
    print(f"{args.profile} output: {len(output)} files, {sum(map(len, output.values()))} bytes")


if __name__ == "__main__":
    main()
