"""Package one reviewed project-site snapshot offline, without copying the repo."""
from hashlib import sha256
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
PAGES = ROOT / "github-pages"
SNAPSHOT = PAGES / "snapshot"
FONTS = {
    "assets/media/779487c6ba5f5f82-s.p.woff": "Inter-Regular.woff",
    "assets/media/cc2a1044756711d8-s.p.woff": "Inter-Bold.woff",
    "assets/media/edaa5f1b8191fb6c-s.p.woff": "Inter-SemiBold.woff",
}


def source(path):
    if path in FONTS:
        return ROOT / "src/app/_fonts" / FONTS[path]
    if path.startswith(("illustrations/", "logo/", "portraits/")) or path == "lion-favicon.ico":
        return ROOT / "public" / path
    aliases = {
        "api/github/index.html": "api/github.json",
        "twitter-image.png": "opengraph-image.png",
        "work-experience/index.html": "experience/index.html",
    }
    return SNAPSHOT / aliases.get(path, path)


def package(directory):
    directory.mkdir(parents=True, exist_ok=False)
    files = {}
    for line in (PAGES / "manifest.sha256").read_text().splitlines():
        digest, path = line.split("  ", 1)
        if path in files or Path(path).is_absolute() or ".." in Path(path).parts:
            raise ValueError(f"Invalid output path {path}")
        src = source(path)
        if src.resolve() != src:
            raise ValueError(f"Unexpected symlink {src}")
        data = b"" if path == ".nojekyll" else src.read_bytes()
        if sha256(data).hexdigest() != digest:
            raise ValueError(f"Unreviewed bytes for {path}")
        files[path] = data

    for path, data in files.items():
        target = directory / path
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(data)
    print(f"Verified {len(files)} files, {sum(map(len, files.values()))} bytes")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("Usage: python3 github-pages/package.py NEW_OUTPUT_DIRECTORY")
    package(Path(sys.argv[1]))
