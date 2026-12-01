#!/usr/bin/env python3
"""Sync Blueforcer/awtrix-ng upstream into this fork without generated-file conflicts.

Because all Chinese localization lives in `webui/src/shared/i18n-zh.js` (hooked via one
line in `webui/src/manifest.json`), the only files that routinely conflict when merging
upstream are the two generated Web UI artifacts (`webui/index.html` and
`src/transport/http/WebUiAsset.h`) or, rarely, `webui/src/manifest.json`.

This script:
  1. Ensures `upstream` remote points to https://github.com/Blueforcer/awtrix-ng.git
  2. Fetches `upstream/main`
  3. Merges `upstream/main` with `--no-commit --no-ff`
  4. Automatically resolves conflicts in generated Web UI files (and `manifest.json` if needed)
  5. Rebuilds `webui/index.html` and `src/transport/http/WebUiAsset.h` from merged sources
  6. Runs build/i18n verification tests and reports any newly added upstream UI keys
  7. Commits the merge (and optionally pushes to `origin`)
"""

from pathlib import Path
import argparse
import json
import os
import subprocess
import sys

ROOT = Path(__file__).resolve().parent.parent
UPSTREAM_URL = "https://github.com/Blueforcer/awtrix-ng.git"
GENERATED_FILES = [
    "webui/index.html",
    "src/transport/http/WebUiAsset.h",
    "webui/src/generated/berry-api.js",
]
I18N_ENTRY = "shared/i18n-zh.js"


def git_env() -> dict[str, str]:
    env = os.environ.copy()
    # Guard against unexpanded %HOMEDRIVE%%HOMEPATH% in some Windows environments.
    if "%" in env.get("HOME", "") and env.get("USERPROFILE"):
        env["HOME"] = env["USERPROFILE"]
    return env


def run(cmd: list[str], *, cwd: Path = ROOT, check: bool = True, capture: bool = False) -> subprocess.CompletedProcess:
    return subprocess.run(
        cmd,
        cwd=str(cwd),
        env=git_env(),
        check=check,
        text=True,
        encoding="utf-8",
        errors="replace",
        stdout=subprocess.PIPE if capture else None,
        stderr=subprocess.STDOUT if capture else None,
    )


def ensure_upstream_remote() -> None:
    remotes = run(["git", "remote"], capture=True).stdout.splitlines()
    if "upstream" not in remotes:
        print(f"Adding remote upstream -> {UPSTREAM_URL}")
        run(["git", "remote", "add", "upstream", UPSTREAM_URL])


def conflicted_files() -> list[str]:
    out = run(["git", "diff", "--name-only", "--diff-filter=U"], capture=True).stdout
    return [line.strip() for line in out.splitlines() if line.strip()]


def ensure_manifest_has_i18n(manifest_path: Path) -> None:
    items = json.loads(manifest_path.read_text(encoding="utf-8"))
    if I18N_ENTRY not in items:
        idx = (items.index("settings/fields.js") + 1) if "settings/fields.js" in items else max(0, len(items) - 1)
        items.insert(idx, I18N_ENTRY)
    manifest_path.write_bytes((json.dumps(items, indent=2) + "\n").encode("utf-8"))


def run_checks() -> None:
    print("Running Web UI build & marker tests...")
    run([sys.executable, "scripts/test_build_webui.py"])

    test_dir = ROOT / "webui/test"
    if (test_dir / "node_modules").is_dir():
        npm = "npm.cmd" if os.name == "nt" else "npm"
        node = "node.exe" if os.name == "nt" else "node"
        print("Running upstream jsdom test suite...")
        run([npm, "test"], cwd=test_dir)
        if (test_dir / "i18n-zh.test.js").is_file():
            print("Running Chinese localization test suite...")
            run([node, "i18n-zh.test.js"], cwd=test_dir)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--upstream-ref", default="upstream/main", help="Upstream ref to merge (default: upstream/main)")
    parser.add_argument("--push", action="store_true", help="Push merged branch to origin after verification")
    parser.add_argument("--dry-run", action="store_true", help="Test the merge and rebuild, then abort before committing")
    parser.add_argument("--skip-tests", action="store_true", help="Skip jsdom tests after rebuilding Web UI")
    args = parser.parse_args()

    status = run(["git", "status", "--porcelain"], capture=True).stdout.strip()
    if status:
        raise SystemExit("Working tree is not clean. Commit or stash local changes before syncing upstream.")

    ensure_upstream_remote()
    print(f"Fetching upstream ({UPSTREAM_URL})...")
    run(["git", "fetch", "upstream", "--tags"])

    behind_out = run(["git", "rev-list", "--count", f"HEAD..{args.upstream_ref}"], capture=True).stdout.strip()
    behind = int(behind_out or "0")
    upstream_sha = run(["git", "rev-parse", "--short", args.upstream_ref], capture=True).stdout.strip()

    if behind == 0:
        print(f"Already up to date with {args.upstream_ref} ({upstream_sha}).")
        sys.path.insert(0, str(ROOT / "scripts"))
        import rebuild_webui
        rebuild_webui.audit_i18n(ROOT)
        return

    print(f"Merging {behind} new upstream commit(s) from {args.upstream_ref} ({upstream_sha})...")
    merge_proc = run(["git", "merge", "--no-commit", "--no-ff", args.upstream_ref], check=False, capture=True)
    if merge_proc.stdout:
        print(merge_proc.stdout.rstrip())

    conflicts = conflicted_files()
    if conflicts:
        print("Detected merge conflicts:", ", ".join(conflicts))
        for path in list(conflicts):
            if path in GENERATED_FILES:
                print(f"  Auto-resolving generated file `{path}` (will regenerate cleanly)...")
                run(["git", "checkout", "--ours", "--", path])
                run(["git", "add", path])
            elif path == "webui/src/manifest.json":
                print("  Auto-resolving `webui/src/manifest.json` from upstream + re-injecting i18n-zh.js...")
                run(["git", "checkout", "--theirs", "--", path])
                ensure_manifest_has_i18n(ROOT / path)
                run(["git", "add", path])

        remaining = conflicted_files()
        if remaining:
            raise SystemExit(
                "Unresolved conflicts remain in non-generated files:\n  "
                + "\n  ".join(remaining)
                + "\nResolve them manually, run `python scripts/rebuild_webui.py`, then `git commit`."
            )

    ensure_manifest_has_i18n(ROOT / "webui/src/manifest.json")

    print("Rebuilding Web UI HTML and firmware asset header...")
    run([sys.executable, "scripts/rebuild_webui.py"])
    run(["git", "add", "webui/src/manifest.json", *GENERATED_FILES])

    if not args.skip_tests:
        run_checks()

    if args.dry_run:
        print("Dry-run succeeded! Aborting merge to leave working tree unchanged.")
        run(["git", "merge", "--abort"], check=False)
        run(["git", "checkout", "--", "."], check=False)
        return

    staged = run(["git", "diff", "--cached", "--name-only"], capture=True).stdout.strip()
    in_merge = (ROOT / ".git/MERGE_HEAD").exists()
    if in_merge or staged:
        msg = f"chore(sync): merge {args.upstream_ref} ({upstream_sha}) and rebuild localized Web UI"
        run(["git", "commit", "-m", msg])
        print(f"Committed merge: {msg}")

    if args.push:
        branch = run(["git", "rev-parse", "--abbrev-ref", "HEAD"], capture=True).stdout.strip()
        print(f"Pushing {branch} to origin...")
        run(["git", "push", "origin", branch])
        print("Push complete.")


if __name__ == "__main__":
    main()
