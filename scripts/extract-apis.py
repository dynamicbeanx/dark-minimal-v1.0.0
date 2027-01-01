#!/usr/bin/env python3
"""Extract the community-curated API catalogue from public-apis/public-apis README.

Source of truth: https://github.com/public-apis/public-apis
Every name, description, external link and attribute in src/data/apis.json is
copied verbatim from that README. No guessed or generated external URLs.
"""

import json
import re
import unicodedata
from collections import OrderedDict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
README = Path("/tmp/public-apis-readme.md")
OUT = ROOT / "src" / "data" / "apis.json"

LINK_RE = re.compile(r"^\[([^\]]+)\]\((https?://[^)\s]+)\)$")


def slugify(value: str) -> str:
    normalized = unicodedata.normalize("NFKD", value).encode("ascii", "ignore").decode("ascii")
    slug = re.sub(r"[^a-z0-9]+", "-", normalized.lower()).strip("-")
    return slug[:70].strip("-") or "api"


def clean(value: str) -> str:
    return value.replace("`", "").strip()


def main() -> None:
    text = README.read_text(encoding="utf-8")
    # The curated API tables start at "### Animals"; earlier tables are sponsors
    # and the MCP server registry, which use different columns.
    body = text[text.index("### Animals") :]

    categories = OrderedDict()
    apis = []
    used_slugs = set()

    current = None
    for line in body.splitlines():
        heading = re.match(r"^### (.+)$", line)
        if heading:
            current = heading.group(1).strip()
            if current not in categories:
                categories[current] = {
                    "slug": slugify(current),
                    "name": current,
                    "count": 0,
                }
            continue

        if not line.startswith("| [") or current is None:
            continue

        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if len(cells) < 5:
            continue

        link = LINK_RE.match(cells[0])
        if not link:
            continue

        name, url = link.group(1).strip(), link.group(2).strip()
        description = clean(cells[1])
        auth = clean(cells[2])
        https = clean(cells[3])
        cors = clean(cells[4])

        # Only keep rows with well-formed attribute columns.
        if auth not in {"No", "apiKey", "OAuth", "X-Mashape-Key", "User-Agent"}:
            continue
        if https not in {"Yes", "No"} or cors not in {"Yes", "No", "Unknown"}:
            continue

        base = slugify(name)
        slug = base
        n = 2
        while slug in used_slugs:
            slug = f"{base}-{n}"
            n += 1
        used_slugs.add(slug)

        categories[current]["count"] += 1
        apis.append(
            {
                "slug": slug,
                "name": name,
                "description": description,
                "url": url,
                "auth": auth,
                "https": https,
                "cors": cors,
                "category": categories[current]["slug"],
                "categoryName": current,
            }
        )

    payload = {
        "source": "https://github.com/public-apis/public-apis",
        "totalApis": len(apis),
        "totalCategories": len(categories),
        "categories": list(categories.values()),
        "apis": apis,
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(payload, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"Wrote {len(apis)} APIs in {len(categories)} categories to {OUT}")


if __name__ == "__main__":
    main()
