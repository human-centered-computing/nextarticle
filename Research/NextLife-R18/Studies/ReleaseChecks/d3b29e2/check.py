#!/usr/bin/env python3
"""Check the six archived study files and the relative files pinned in a supplied revision."""
import argparse
from collections import Counter
from hashlib import sha1
from html.parser import HTMLParser
import json
from pathlib import Path
import posixpath
import re
from urllib.parse import unquote, urlsplit

class Anchors(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.hrefs = [], []
        self.lang = None

    def handle_starttag(self, tag, attrs):
        data = dict(attrs)
        if "id" in data:
            self.ids.append(data["id"])
        if tag == "a" and "href" in data:
            self.hrefs.append(data["href"])
        if tag == "html":
            self.lang = data.get("lang")

def read(args):
    manifest = json.loads(args.manifest.read_text(encoding="utf-8"))
    contents = {}
    for path, expected in manifest["git_blobs"].items():
        raw = (args.root / path).read_bytes()
        header = f"blob {len(raw)}\0".encode("ascii")
        if sha1(header + raw).hexdigest() != expected:
            raise ValueError(f"Git blob mismatch: {path}")
        contents[path] = raw.decode("utf-8")
    results, relative_targets = [], set()
    cross_file_fragments = 0
    for path, expected in zip(manifest["manuscripts"], manifest["expected"], strict=True):
        a = Anchors()
        a.feed(contents[path])
        if a.lang != path.rsplit(".", 2)[1] or any(n != 1 for n in Counter(a.ids).values()):
            raise ValueError(f"Language or IDs: {path}")
        hits = Counter()
        for href in a.hrefs:
            href_key = href.casefold()
            if any(word in href_key for word in ("nextevidence", "localhost", "127.0.0.1")) or href_key.startswith("file:"):
                raise ValueError(f"Private-link token: {path}: {href}")
            u = urlsplit(href)
            fragment = unquote(u.fragment)
            if href.startswith("#"):
                hits["anchors"] += 1
                if fragment not in a.ids:
                    raise ValueError(f"Missing local anchor: {path}: {href}")
            elif u.scheme or u.netloc:
                hits["external"] += 1
            else:
                hits["relative"] += 1
                target = posixpath.normpath(posixpath.join(posixpath.dirname(path), unquote(u.path)))
                relative_targets.add(target)
                if target not in contents:
                    raise ValueError(f"Missing relative target: {path}: {href}")
                if fragment:
                    cross_file_fragments += 1
                    if not re.search(r"(?:id|name)=[\"']" + re.escape(fragment) + r"[\"']", contents[target]):
                        raise ValueError(f"Missing cross-file anchor: {path}: {href}")
        actual = {"file": posixpath.basename(path), "blob": manifest["git_blobs"][path], **{k:hits[k] for k in ("anchors", "relative", "external")}}
        if actual != expected:
            raise ValueError(f"Link counts drifted: {path}")
        results.append(actual)
    return {"candidate": manifest["review_candidate"], "verified_git_blobs": len(contents), "relative_targets": len(relative_targets), "relative_instances": sum(x["relative"] for x in results), "cross_file_fragments": cross_file_fragments, "manuscripts": results, "external_links_not_fetched": sum(x["external"] for x in results), "examines": "archived content and repository-relative links only; not readiness or publication"}

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--manifest", type=Path, default=Path(__file__).with_name("manifest.json"))
    ap.add_argument("root", type=Path)
    pa = ap.parse_args()
    print(json.dumps(read(pa), ensure_ascii=False, indent=2))
