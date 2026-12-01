#!/usr/bin/env python3
"""Standalone Web UI assembler, asset header builder, and Chinese i18n coverage checker.

Usage:
    python scripts/rebuild_webui.py           # Assemble webui/index.html + build WebUiAsset.h + audit i18n
    python scripts/rebuild_webui.py --check   # Verify generated files are current and report i18n coverage
"""

from pathlib import Path
import argparse
import hashlib
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

import build_webui  # noqa: E402
import webui_source  # noqa: E402


def _extract_top_keys(js_body: str) -> list[str]:
    """Extract depth-1 object keys from a JS object literal body `{ ... }`."""
    keys = []
    depth = 0
    i = 0
    n = len(js_body)
    quote = None
    at_entry_start = True

    while i < n:
        c = js_body[i]
        if quote:
            if c == "\\":
                i += 2
                continue
            if c == quote:
                quote = None
            i += 1
            continue
        if c == "/" and i + 1 < n and js_body[i + 1] == "/":
            nl = js_body.find("\n", i)
            i = n if nl < 0 else nl + 1
            continue
        if c == "/" and i + 1 < n and js_body[i + 1] == "*":
            end = js_body.find("*/", i + 2)
            i = n if end < 0 else end + 2
            continue
        if c in ("'", '"', "`"):
            if depth == 0 and at_entry_start and c in ("'", '"'):
                end = i + 1
                while end < n:
                    if js_body[end] == "\\":
                        end += 2
                        continue
                    if js_body[end] == c:
                        break
                    end += 1
                rest = js_body[end + 1 :].lstrip()
                if rest.startswith(":"):
                    keys.append(js_body[i + 1 : end])
                    at_entry_start = False
                i = end + 1
                continue
            quote = c
            i += 1
            continue
        if c in "{[(":
            depth += 1
            at_entry_start = False
        elif c in "}])":
            depth = max(0, depth - 1)
        elif c == "," and depth == 0:
            at_entry_start = True
        elif depth == 0 and at_entry_start and (c.isalpha() or c in "_$"):
            m = re.match(r"([A-Za-z_$][A-Za-z0-9_$]*)\s*:", js_body[i:])
            if m:
                keys.append(m.group(1))
                at_entry_start = False
                i += m.end()
                continue
            at_entry_start = False
        elif not c.isspace():
            if depth == 0:
                at_entry_start = False
        i += 1
    return keys


def _object_body(src: str, decl_prefix: str) -> str:
    idx = src.find(decl_prefix)
    if idx < 0:
        raise RuntimeError(f"Could not find `{decl_prefix}`")
    brace = src.find("{", idx + len(decl_prefix) - 1)
    depth = 0
    quote = None
    i = brace
    while i < len(src):
        c = src[i]
        if quote:
            if c == "\\":
                i += 2
                continue
            if c == quote:
                quote = None
        elif c == "/" and i + 1 < len(src) and src[i + 1] == "/":
            nl = src.find("\n", i)
            i = len(src) if nl < 0 else nl
        elif c in ("'", '"', "`"):
            quote = c
        elif c == "{":
            depth += 1
        elif c == "}":
            depth -= 1
            if depth == 0:
                return src[brace + 1 : i]
        i += 1
    raise RuntimeError(f"Unclosed brace for `{decl_prefix}`")


def audit_i18n(root: Path = ROOT) -> dict[str, list[str]]:
    """Compare upstream STR/FIELDS/APPF/SYSF keys against ZH_* dictionaries."""
    wsrc = root / "webui/src"
    strings_js = (wsrc / "shared/strings.js").read_text(encoding="utf-8")
    set_fields_js = (wsrc / "settings/fields.js").read_text(encoding="utf-8")
    sys_fields_js = (wsrc / "system/fields.js").read_text(encoding="utf-8")
    zh_js = (wsrc / "shared/i18n-zh.js").read_text(encoding="utf-8")

    tables = [
        ("STR", strings_js, "const STR={", "const ZH_STR={"),
        ("FIELDS", set_fields_js, "const FIELDS={", "const ZH_FIELDS={"),
        ("APPF", set_fields_js, "const APPF={", "const ZH_APPF={"),
        ("SYSF", sys_fields_js, "const SYSF={", "const ZH_SYSF={"),
    ]
    missing_report: dict[str, list[str]] = {}
    counts = []
    for name, en_text, en_decl, zh_decl in tables:
        en_keys = set(_extract_top_keys(_object_body(en_text, en_decl)))
        zh_keys = set(_extract_top_keys(_object_body(zh_js, zh_decl)))
        missing = sorted(en_keys - zh_keys)
        counts.append(f"{name} {len(en_keys - set(missing))}/{len(en_keys)}")
        if missing:
            missing_report[name] = missing

    print("i18n-zh coverage: " + ", ".join(counts))
    if missing_report:
        print("Notice: newly added upstream keys (falling back to English until translated):")
        for tbl, keys in missing_report.items():
            print(f"  - {tbl}: {', '.join(keys)}")
    return missing_report


def rebuild(root: Path = ROOT, check_only: bool = False) -> None:
    html_path = root / "webui/index.html"
    asset_path = root / "src/transport/http/WebUiAsset.h"

    if check_only:
        assembled = webui_source.assemble(root)
        if html_path.read_bytes() != assembled:
            raise SystemExit("webui/index.html is stale; run: python scripts/rebuild_webui.py")
        src_md5 = hashlib.md5(assembled).hexdigest()
        header = asset_path.read_text(encoding="utf-8")
        if f"SRC-MD5 {src_md5}" not in header:
            raise SystemExit("WebUiAsset.h is stale; run: python scripts/rebuild_webui.py")
        audit_i18n(root)
        print("webui: index.html and WebUiAsset.h are up to date")
        return

    if webui_source.write(root):
        print("webui: assembled webui/index.html")
    else:
        print("webui: webui/index.html already matches webui/src")

    build_webui.env = {"PROJECT_DIR": str(root)}
    build_webui.SRC = str(html_path)
    build_webui.OUT = str(asset_path)
    build_webui.build_webui_asset()

    # Keep LF line endings across platforms (.gitattributes uses eol=lf).
    raw_header = asset_path.read_bytes()
    lf_header = raw_header.replace(b"\r\n", b"\n")
    if raw_header != lf_header:
        asset_path.write_bytes(lf_header)

    audit_i18n(root)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=ROOT)
    parser.add_argument("--check", action="store_true", help="Verify generated files without modifying them")
    args = parser.parse_args()
    rebuild(args.root.resolve(), check_only=args.check)


if __name__ == "__main__":
    main()
