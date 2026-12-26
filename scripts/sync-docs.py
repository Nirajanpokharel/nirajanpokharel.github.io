#!/usr/bin/env python3
"""Synchronise project documentation with the live site tree.

Creates missing docs folders and files, refreshes generated inventories, and
adds catalogue pages for new HTML or asset folders. Hand-written docs are
never overwritten.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import sys
import time
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
GENERATED = DOCS / "_generated"
TEMPLATES = DOCS / "_templates"
PAGES_CATALOG = DOCS / "03-pages" / "catalog"
ASSETS_CATALOG = DOCS / "04-assets" / "catalog"
LOCK_PATH = GENERATED / ".sync-lock"

SKIP_DIR_NAMES = {".git", "__pycache__", ".cursor", "node_modules"}
SKIP_FILE_NAMES = {".sync-lock", ".DS_Store", "Thumbs.db", "desktop.ini"}
SITE_IGNORE_TOP = {"docs", "scripts", ".github", ".git", ".cursor"}

REQUIRED_DIRS = [
    "docs",
    "docs/00-overview",
    "docs/01-getting-started",
    "docs/02-architecture",
    "docs/03-pages",
    "docs/03-pages/catalog",
    "docs/04-assets",
    "docs/04-assets/catalog",
    "docs/05-seo",
    "docs/06-content",
    "docs/07-operations",
    "docs/08-reference",
    "docs/09-maintenance",
    "docs/_generated",
    "docs/_templates",
    "scripts",
]

REQUIRED_HANDWRITTEN = [
    "docs/README.md",
    "docs/00-overview/project-overview.md",
    "docs/00-overview/glossary.md",
    "docs/01-getting-started/local-preview.md",
    "docs/01-getting-started/deploy-to-github-pages.md",
    "docs/01-getting-started/custom-domain.md",
    "docs/02-architecture/system-architecture.md",
    "docs/02-architecture/folder-structure.md",
    "docs/02-architecture/url-and-path-conventions.md",
    "docs/02-architecture/shared-page-chrome.md",
    "docs/03-pages/page-index.md",
    "docs/03-pages/home.md",
    "docs/03-pages/service-pages.md",
    "docs/03-pages/packages-and-plan-builder.md",
    "docs/03-pages/case-studies.md",
    "docs/03-pages/guides.md",
    "docs/03-pages/about-contact-privacy-and-404.md",
    "docs/04-assets/css-design-system.md",
    "docs/04-assets/javascript.md",
    "docs/04-assets/images-and-fonts.md",
    "docs/05-seo/metadata-canonicals-and-schema.md",
    "docs/05-seo/sitemap-robots-and-llms.md",
    "docs/06-content/brand-contact-and-legal.md",
    "docs/06-content/packages-prices-and-copy-sources.md",
    "docs/07-operations/adding-or-editing-a-page.md",
    "docs/07-operations/changing-prices.md",
    "docs/07-operations/publishing-checklist.md",
    "docs/08-reference/design-tokens.md",
    "docs/08-reference/known-issues.md",
    "docs/09-maintenance/documentation-conventions.md",
    "docs/09-maintenance/automatic-sync.md",
    "docs/_templates/page-doc.md",
    "docs/_templates/section-doc.md",
    "docs/_templates/asset-folder-doc.md",
    "docs/_templates/handwritten-stub.md",
    "scripts/sync-docs.py",
]

META_RE = {
    "title": re.compile(r"<title>(.*?)</title>", re.I | re.S),
    "description": re.compile(
        r'<meta\s+name=["\']description["\']\s+content=["\'](.*?)["\']', re.I | re.S
    ),
    "canonical": re.compile(
        r'<link\s+rel=["\']canonical["\']\s+href=["\'](.*?)["\']', re.I
    ),
    "robots": re.compile(
        r'<meta\s+name=["\']robots["\']\s+content=["\'](.*?)["\']', re.I
    ),
    "og_type": re.compile(
        r'<meta\s+property=["\']og:type["\']\s+content=["\'](.*?)["\']', re.I
    ),
    "h1": re.compile(r"<h1[^>]*>(.*?)</h1>", re.I | re.S),
}
ASSET_HREF_RE = re.compile(
    r"""(?:href|src)=["']([^"']+\.(?:css|js|webp|jpg|jpeg|png|svg|woff2|gif))["']""",
    re.I,
)
JSONLD_RE = re.compile(
    r'<script\s+type=["\']application/ld\+json["\']', re.I
)
TAG_RE = re.compile(r"<[^>]+>")


def utc_now() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M:%SZ")


def posix(path: Path) -> str:
    return path.as_posix()


def rel(path: Path) -> str:
    return posix(path.relative_to(ROOT))


def read_text(path: Path) -> str:
    return path.read_text(encoding="utf-8", errors="replace")


def write_if_changed(path: Path, content: str) -> bool:
    path.parent.mkdir(parents=True, exist_ok=True)
    data = content.replace("\r\n", "\n")
    if not data.endswith("\n"):
        data += "\n"
    if path.exists() and read_text(path) == data:
        return False
    path.write_text(data, encoding="utf-8", newline="\n")
    return True


def strip_tags(value: str) -> str:
    text = TAG_RE.sub("", value)
    text = (
        text.replace("&amp;", "&")
        .replace("&lt;", "<")
        .replace("&gt;", ">")
        .replace("&quot;", '"')
        .replace("&#x27;", "'")
        .replace("&rsquo;", "'")
        .replace("&nbsp;", " ")
    )
    return re.sub(r"\s+", " ", text).strip()


def first_match(pattern: re.Pattern[str], html: str) -> str:
    match = pattern.search(html)
    return strip_tags(match.group(1)) if match else ""


def slug_for_html(rel_path: str) -> str:
    if rel_path == "index.html":
        return "home"
    if rel_path == "404.html":
        return "not-found"
    cleaned = rel_path[: -len("/index.html")] if rel_path.endswith("/index.html") else rel_path
    cleaned = cleaned.replace(".html", "").strip("/")
    return cleaned.replace("/", "-") or "home"


def url_for_html(rel_path: str) -> str:
    if rel_path == "index.html":
        return "/"
    if rel_path.endswith("/index.html"):
        return "/" + rel_path[: -len("index.html")]
    return "/" + rel_path


def is_generated_file(path: Path) -> bool:
    if not path.exists() or path.suffix.lower() != ".md":
        return False
    head = read_text(path)[:400]
    return "generated: true" in head


def template_or(name: str, fallback: str) -> str:
    path = TEMPLATES / name
    return read_text(path) if path.exists() else fallback


def fill(template: str, mapping: dict[str, str]) -> str:
    out = template
    for key, value in mapping.items():
        out = out.replace("{{" + key + "}}", value)
    return out


def acquire_lock(timeout_s: float = 8.0) -> bool:
    GENERATED.mkdir(parents=True, exist_ok=True)
    deadline = time.time() + timeout_s
    while time.time() < deadline:
        try:
            fd = os.open(str(LOCK_PATH), os.O_CREAT | os.O_EXCL | os.O_WRONLY)
            os.write(fd, str(os.getpid()).encode("ascii"))
            os.close(fd)
            return True
        except FileExistsError:
            try:
                age = time.time() - LOCK_PATH.stat().st_mtime
                if age > 30:
                    LOCK_PATH.unlink(missing_ok=True)
                    continue
            except OSError:
                pass
            time.sleep(0.15)
    return False


def release_lock() -> None:
    try:
        LOCK_PATH.unlink(missing_ok=True)
    except OSError:
        pass


def should_skip_hook() -> bool:
    raw = sys.stdin.read()
    if not raw.strip():
        return False
    try:
        payload = json.loads(raw)
    except json.JSONDecodeError:
        return False
    path = (
        payload.get("file_path")
        or payload.get("path")
        or payload.get("filePath")
        or ""
    )
    normalised = str(path).replace("\\", "/").lower()
    skip_bits = (
        "/docs/_generated/",
        "/docs/03-pages/catalog/",
        "/docs/04-assets/catalog/",
        "scripts/sync-docs.py",
        "scripts/sync-docs.cmd",
    )
    return any(bit in normalised for bit in skip_bits)


def walk_files() -> list[Path]:
    files: list[Path] = []
    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = [name for name in dirnames if name not in SKIP_DIR_NAMES]
        for name in filenames:
            if name in SKIP_FILE_NAMES:
                continue
            files.append(Path(dirpath) / name)
    files.sort(key=lambda p: rel(p).lower())
    return files


def html_pages(files: list[Path]) -> list[Path]:
    pages = []
    for path in files:
        if path.suffix.lower() != ".html":
            continue
        relative = rel(path)
        if relative.startswith("docs/") or relative.startswith("scripts/"):
            continue
        pages.append(path)
    return pages


def parse_page(path: Path) -> dict[str, object]:
    html = read_text(path)
    relative = rel(path)
    assets = sorted(set(ASSET_HREF_RE.findall(html)))
    return {
        "path": relative,
        "slug": slug_for_html(relative),
        "url": url_for_html(relative),
        "title": first_match(META_RE["title"], html),
        "description": first_match(META_RE["description"], html),
        "canonical": first_match(META_RE["canonical"], html),
        "robots": first_match(META_RE["robots"], html),
        "og_type": first_match(META_RE["og_type"], html),
        "h1": first_match(META_RE["h1"], html),
        "jsonld": bool(JSONLD_RE.search(html)),
        "assets": assets,
        "bytes": path.stat().st_size,
    }


def ensure_dirs(created: list[str]) -> None:
    for folder in REQUIRED_DIRS:
        path = ROOT / folder
        if not path.exists():
            path.mkdir(parents=True, exist_ok=True)
            created.append(folder + "/")


def ensure_handwritten_stubs(created: list[str]) -> None:
    stub = template_or(
        "handwritten-stub.md",
        "# {{title}}\n\nThis documentation file was restored because it was missing.\n"
        "Replace this stub with the full write-up.\n",
    )
    for relative in REQUIRED_HANDWRITTEN:
        path = ROOT / relative
        if path.exists():
            continue
        if relative == "scripts/sync-docs.py":
            continue
        title = Path(relative).stem.replace("-", " ").title()
        write_if_changed(
            path,
            fill(stub, {"title": title, "path": relative}),
        )
        created.append(relative)


def classify_file(relative: str) -> str:
    lower = relative.lower()
    if lower.endswith(".html"):
        return "html"
    if lower.endswith(".css"):
        return "css"
    if lower.endswith(".js"):
        return "javascript"
    if lower.endswith((".webp", ".jpg", ".jpeg", ".png", ".gif", ".svg", ".ico")):
        return "image"
    if lower.endswith((".woff", ".woff2", ".ttf", ".otf")):
        return "font"
    if lower.startswith("docs/"):
        return "documentation"
    if lower.startswith("scripts/") or lower.startswith(".github/"):
        return "tooling"
    if lower in {
        "cname",
        "robots.txt",
        "sitemap.xml",
        "llms.txt",
        ".nojekyll",
        ".gitignore",
        "readme.md",
        "agents.md",
    }:
        return "site-config"
    return "other"


def render_page_catalog_file(page: dict[str, object]) -> str:
    template = template_or(
        "page-doc.md",
        "---\ngenerated: true\nsource: {{path}}\n---\n\n# {{title}}\n",
    )
    assets = page["assets"]
    asset_list = "\n".join(f"- `{item}`" for item in assets) if assets else "- None found in this file"
    return fill(
        template,
        {
            "path": str(page["path"]),
            "slug": str(page["slug"]),
            "url": str(page["url"]),
            "title": str(page["title"] or page["slug"]),
            "description": str(page["description"] or "No meta description found."),
            "canonical": str(page["canonical"] or "None"),
            "robots": str(page["robots"] or "Not set"),
            "og_type": str(page["og_type"] or "Not set"),
            "h1": str(page["h1"] or "No H1 found"),
            "jsonld": "Yes" if page["jsonld"] else "No",
            "bytes": str(page["bytes"]),
            "assets": asset_list,
        },
    )


def sitemap_urls() -> list[str]:
    path = ROOT / "sitemap.xml"
    if not path.exists():
        return []
    return re.findall(r"<loc>(.*?)</loc>", read_text(path))


def llms_urls() -> list[str]:
    path = ROOT / "llms.txt"
    if not path.exists():
        return []
    return re.findall(r"\((https?://[^)]+)\)", read_text(path))


def canonical_base(pages: list[dict[str, object]]) -> str:
    for page in pages:
        canonical = str(page["canonical"])
        if canonical.startswith("http"):
            parts = canonical.split("/")
            return "/".join(parts[:3]) + "/"
    return ""


def render_generated(
    pages: list[dict[str, object]],
    files: list[Path],
    created: list[str],
    updated: list[str],
) -> dict[str, str]:
    base = canonical_base(pages)
    sitemap = sitemap_urls()
    llms = llms_urls()
    cname = read_text(ROOT / "CNAME").strip() if (ROOT / "CNAME").exists() else ""

    page_rows = [
        "| URL path | File | Title | Canonical | Robots |",
        "| --- | --- | --- | --- | --- |",
    ]
    for page in pages:
        page_rows.append(
            "| `{url}` | `{path}` | {title} | {canonical} | {robots} |".format(
                url=page["url"],
                path=page["path"],
                title=(page["title"] or "—").replace("|", "\\|"),
                canonical=page["canonical"] or "—",
                robots=page["robots"] or "—",
            )
        )

    inventory_rows = [
        "| Path | Kind | Bytes |",
        "| --- | --- | ---: |",
    ]
    counts: dict[str, int] = {}
    total_bytes = 0
    inventory_files = [
        path
        for path in files
        if not rel(path).startswith("docs/_generated/")
    ]
    for path in inventory_files:
        relative = rel(path)
        kind = classify_file(relative)
        size = path.stat().st_size
        counts[kind] = counts.get(kind, 0) + 1
        total_bytes += size
        inventory_rows.append(f"| `{relative}` | {kind} | {size} |")

    image_rows = ["| File | Bytes |", "| --- | ---: |"]
    font_rows = ["| File | Bytes |", "| --- | ---: |"]
    css_js_rows = ["| File | Kind | Bytes |", "| --- | --- | ---: |"]
    for path in files:
        relative = rel(path)
        kind = classify_file(relative)
        size = path.stat().st_size
        if kind == "image" and not relative.startswith("docs/"):
            image_rows.append(f"| `{relative}` | {size} |")
        elif kind == "font":
            font_rows.append(f"| `{relative}` | {size} |")
        elif kind in {"css", "javascript"} and not relative.startswith("docs/"):
            css_js_rows.append(f"| `{relative}` | {kind} | {size} |")

    site_dirs = sorted(
        {
            rel(path).split("/")[0]
            for path in files
            if "/" in rel(path) and rel(path).split("/")[0] not in SITE_IGNORE_TOP
        }
    )

    indexable = []
    for page in pages:
        robots = str(page["robots"]).lower()
        if "noindex" in robots:
            continue
        if page["path"] == "404.html":
            continue
        indexable.append(page)

    missing_sitemap = []
    extra_sitemap = []
    sitemap_set = set(sitemap)
    expected = set()
    for page in indexable:
        loc = (str(page["canonical"]) or (base.rstrip("/") + str(page["url"]))).rstrip("/") + (
            "/" if str(page["url"]).endswith("/") or page["url"] == "/" else ""
        )
        if page["canonical"]:
            loc = str(page["canonical"])
        expected.add(loc)
        if loc not in sitemap_set and loc.rstrip("/") + "/" not in sitemap_set:
            missing_sitemap.append(f"{page['path']} → {loc}")
    for loc in sitemap:
        if loc not in expected and loc.rstrip("/") not in {item.rstrip("/") for item in expected}:
            extra_sitemap.append(loc)

    missing_llms = []
    for page in indexable:
        loc = str(page["canonical"] or "")
        if loc and loc not in llms and loc.rstrip("/") not in {item.rstrip("/") for item in llms}:
            missing_llms.append(f"{page['path']} → {loc}")

    outputs = {
        "docs/_generated/page-catalog.md": "\n".join(
            [
                "---",
                "generated: true",
                "do_not_edit: true",
                "---",
                "",
                "# Page catalogue",
                "",
                "Live inventory of HTML pages. Regenerated by `python scripts/sync-docs.py`.",
                "",
                f"- HTML pages: **{len(pages)}**",
                f"- Indexable pages: **{len(indexable)}**",
                f"- Canonical host: `{base or 'not detected'}`",
                "",
                *page_rows,
                "",
                "Per-page extracts live in [`docs/03-pages/catalog/`](../03-pages/catalog/).",
                "",
            ]
        ),
        "docs/_generated/file-inventory.md": "\n".join(
            [
                "---",
                "generated: true",
                "do_not_edit: true",
                "---",
                "",
                "# File inventory",
                "",
                "Complete project file list, excluding `.git` and editor internals.",
                "",
                f"- Files: **{len(inventory_files)}**",
                f"- Total bytes: **{total_bytes}**",
                "",
                "## Counts by kind",
                "",
                "| Kind | Files |",
                "| --- | ---: |",
                *[f"| {kind} | {counts[kind]} |" for kind in sorted(counts)],
                "",
                "## Files",
                "",
                *inventory_rows,
                "",
            ]
        ),
        "docs/_generated/asset-catalog.md": "\n".join(
            [
                "---",
                "generated: true",
                "do_not_edit: true",
                "---",
                "",
                "# Asset catalogue",
                "",
                "## Stylesheets and scripts",
                "",
                *css_js_rows,
                "",
                "## Images",
                "",
                *image_rows,
                "",
                "## Fonts",
                "",
                *font_rows,
                "",
            ]
        ),
        "docs/_generated/url-map.md": "\n".join(
            [
                "---",
                "generated: true",
                "do_not_edit: true",
                "---",
                "",
                "# URL map and discovery files",
                "",
                f"- `CNAME`: `{cname or 'missing'}`",
                f"- Canonical base detected from HTML: `{base or 'not detected'}`",
                f"- Sitemap URLs: **{len(sitemap)}**",
                f"- `llms.txt` links: **{len(llms)}**",
                "",
                "## Indexable pages missing from `sitemap.xml`",
                "",
                *( [f"- {item}" for item in missing_sitemap] or ["- None"] ),
                "",
                "## Sitemap URLs with no matching page",
                "",
                *( [f"- {item}" for item in extra_sitemap] or ["- None"] ),
                "",
                "## Indexable pages missing from `llms.txt`",
                "",
                *( [f"- {item}" for item in missing_llms] or ["- None"] ),
                "",
                "## Sitemap",
                "",
                *[f"- {item}" for item in sitemap],
                "",
            ]
        ),
        "docs/_generated/folder-map.md": "\n".join(
            [
                "---",
                "generated: true",
                "do_not_edit: true",
                "---",
                "",
                "# Folder map",
                "",
                "Top-level site folders discovered in the repository:",
                "",
                *[f"- `{name}/`" for name in site_dirs],
                "",
                "Documentation folders:",
                "",
                *[f"- `{folder}/`" for folder in REQUIRED_DIRS if folder.startswith("docs")],
                "",
            ]
        ),
    }

    outputs["docs/_generated/last-sync.md"] = "\n".join(
        [
            "---",
            "generated: true",
            "do_not_edit: true",
            "---",
            "",
            "# Last documentation sync",
            "",
            f"- Time (UTC): `{utc_now()}`",
            f"- HTML pages: **{len(pages)}**",
            f"- Project files scanned: **{len(files)}**",
            f"- Created this run: **{len(created)}**",
            f"- Updated this run: **{len(updated)}**",
            "",
            "## Created",
            "",
            *( [f"- `{item}`" for item in created] or ["- None"] ),
            "",
            "## Updated generated files",
            "",
            *( [f"- `{item}`" for item in updated] or ["- None"] ),
            "",
            "Hand-written files under `docs/` are left unchanged unless they were missing.",
            "",
        ]
    )
    return outputs


def sync_page_catalog(pages: list[dict[str, object]], created: list[str], updated: list[str]) -> None:
    PAGES_CATALOG.mkdir(parents=True, exist_ok=True)
    wanted = set()
    for page in pages:
        filename = f"{page['slug']}.md"
        wanted.add(filename)
        path = PAGES_CATALOG / filename
        content = render_page_catalog_file(page)
        existed = path.exists()
        if write_if_changed(path, content):
            (updated if existed else created).append(rel(path))
    for path in PAGES_CATALOG.glob("*.md"):
        if path.name not in wanted and is_generated_file(path):
            path.unlink()
            updated.append(rel(path) + " (removed)")


def sync_asset_catalog(files: list[Path], created: list[str], updated: list[str]) -> None:
    ASSETS_CATALOG.mkdir(parents=True, exist_ok=True)
    assets_root = ROOT / "assets"
    folders = []
    if assets_root.exists():
        folders = sorted(
            [path for path in assets_root.iterdir() if path.is_dir()],
            key=lambda p: p.name.lower(),
        )
    wanted = set()
    template = template_or(
        "asset-folder-doc.md",
        "---\ngenerated: true\nsource: assets/{{folder}}\n---\n\n# {{folder}}\n\n{{files}}\n",
    )
    for folder in folders:
        wanted.add(f"{folder.name}.md")
        entries = []
        for path in files:
            relative = rel(path)
            if relative.startswith(f"assets/{folder.name}/"):
                entries.append(f"- `{relative}` ({path.stat().st_size} bytes)")
        path = ASSETS_CATALOG / f"{folder.name}.md"
        existed = path.exists()
        content = fill(
            template,
            {
                "folder": folder.name,
                "files": "\n".join(entries) if entries else "- Empty folder",
            },
        )
        if write_if_changed(path, content):
            (updated if existed else created).append(rel(path))
    # Root-level asset files such as site.css
    wanted.add("root-files.md")
    root_entries = []
    for path in files:
        relative = rel(path)
        if relative.startswith("assets/") and relative.count("/") == 1:
            root_entries.append(f"- `{relative}` ({path.stat().st_size} bytes)")
    root_path = ASSETS_CATALOG / "root-files.md"
    existed = root_path.exists()
    if write_if_changed(
        root_path,
        fill(
            template,
            {
                "folder": "root-files",
                "files": "\n".join(root_entries) if root_entries else "- None",
            },
        ),
    ):
        (updated if existed else created).append(rel(root_path))
    for path in ASSETS_CATALOG.glob("*.md"):
        if path.name not in wanted and is_generated_file(path):
            path.unlink()
            updated.append(rel(path) + " (removed)")


def sync_new_sections(files: list[Path], created: list[str]) -> None:
    known = {
        "about",
        "assets",
        "case-studies",
        "contact",
        "guides",
        "packages",
        "privacy-policy",
        "services",
        "docs",
        "scripts",
    }
    top_dirs = sorted(
        {
            rel(path).split("/")[0]
            for path in files
            if "/" in rel(path)
        }
    )
    template = template_or(
        "section-doc.md",
        "# {{title}}\n\nNew section `{{folder}}/` was detected. Document it here.\n",
    )
    for folder in top_dirs:
        if folder in known or folder.startswith(".") or folder in SITE_IGNORE_TOP:
            continue
        path = DOCS / "03-pages" / f"{folder}-section.md"
        if path.exists():
            continue
        write_if_changed(
            path,
            fill(
                template,
                {
                    "title": folder.replace("-", " ").title(),
                    "folder": folder,
                },
            ),
        )
        created.append(rel(path))

    # Nested content folders that contain index.html but are not yet covered
    for path in files:
        relative = rel(path)
        if not relative.endswith("/index.html"):
            continue
        section = relative.split("/")[0]
        if section in {"assets", "docs", "scripts"}:
            continue
        # New service, guide, or case study folders get a catalogue file already.
        # If a brand-new parent section appears, the top-level stub above covers it.


def generated_fingerprint(outputs: dict[str, str]) -> str:
    digest = hashlib.sha256()
    for key in sorted(outputs):
        if key.endswith("last-sync.md"):
            continue
        digest.update(key.encode("utf-8"))
        digest.update(outputs[key].encode("utf-8"))
    return digest.hexdigest()


def run_sync(check_only: bool) -> int:
    created: list[str] = []
    updated: list[str] = []
    if not check_only:
        ensure_dirs(created)
        ensure_handwritten_stubs(created)

    files = walk_files()
    pages = [parse_page(path) for path in html_pages(files)]
    pages.sort(key=lambda item: str(item["url"]))

    if not check_only:
        sync_page_catalog(pages, created, updated)
        sync_asset_catalog(files, created, updated)
        sync_new_sections(files, created)
        files = walk_files()

    outputs = render_generated(pages, files, created, updated)
    stale = []
    for relative, content in outputs.items():
        path = ROOT / relative
        normalised = content.replace("\r\n", "\n")
        if not normalised.endswith("\n"):
            normalised += "\n"
        current = read_text(path) if path.exists() else None
        # Ignore last-sync timestamps when checking freshness of inventories.
        if relative.endswith("last-sync.md"):
            continue
        if current != normalised:
            stale.append(relative)

    catalog_stale = False
    for page in pages:
        path = PAGES_CATALOG / f"{page['slug']}.md"
        expected = render_page_catalog_file(page).replace("\r\n", "\n")
        if not expected.endswith("\n"):
            expected += "\n"
        if not path.exists() or read_text(path) != expected:
            catalog_stale = True
            break

    if check_only:
        missing_dirs = [folder for folder in REQUIRED_DIRS if not (ROOT / folder).exists()]
        missing_docs = [
            relative
            for relative in REQUIRED_HANDWRITTEN
            if relative != "scripts/sync-docs.py" and not (ROOT / relative).exists()
        ]
        if stale or catalog_stale or missing_dirs or missing_docs:
            print("Documentation is out of date.")
            for item in missing_dirs:
                print(f"  missing folder: {item}")
            for item in missing_docs:
                print(f"  missing file: {item}")
            for item in stale:
                print(f"  stale: {item}")
            if catalog_stale:
                print("  stale: docs/03-pages/catalog/")
            return 1
        print("Documentation is up to date.")
        return 0

    for relative, content in outputs.items():
        if relative.endswith("last-sync.md"):
            continue
        path = ROOT / relative
        existed = path.exists()
        if write_if_changed(path, content):
            (updated if existed else created).append(relative)

    last_sync = render_generated(pages, walk_files(), created, updated)[
        "docs/_generated/last-sync.md"
    ]
    write_if_changed(GENERATED / "last-sync.md", last_sync)

    print(
        f"Documentation sync complete. Created {len(created)}, updated {len(set(updated))}."
    )
    for item in created:
        print(f"  created {item}")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Sync project documentation.")
    parser.add_argument("--check", action="store_true", help="Exit 1 if docs are stale.")
    parser.add_argument(
        "--from-hook",
        action="store_true",
        help="Read hook JSON from stdin and skip generated-file edits.",
    )
    args = parser.parse_args()

    if args.from_hook and should_skip_hook():
        print("{}")
        return 0

    if not acquire_lock():
        if args.from_hook:
            print("{}")
        print("Documentation sync skipped: another sync is running.", file=sys.stderr)
        return 0

    try:
        code = run_sync(check_only=args.check)
    finally:
        release_lock()

    if args.from_hook:
        print("{}")
    return code


if __name__ == "__main__":
    sys.exit(main())
