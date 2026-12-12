#!/usr/bin/env python3
"""Count the markdown files in this repository: total, per docs/ folder, per author.
Read-only. Run:  python3 scripts/count_docs.py
Warns about files that look empty (fewer than 5 non-blank lines)."""
import collections
import os
import re

SKIP = {".git", "node_modules", ".claude"}
total = 0
by_folder = collections.Counter()
by_author = collections.Counter()
thin = []

for dirpath, dirnames, filenames in os.walk("."):
    dirnames[:] = [d for d in dirnames if d not in SKIP]
    for name in filenames:
        if not name.endswith(".md"):
            continue
        path = os.path.join(dirpath, name)
        total += 1
        parts = os.path.relpath(path, ".").split(os.sep)
        by_folder[parts[1] if parts[0] == "docs" and len(parts) > 2 else parts[0]] += 1
        try:
            text = open(path, encoding="utf-8").read()
        except Exception:
            text = ""
        match = re.search(r"^author:\s*(.+)$", text[:800], re.M)
        by_author[match.group(1).strip() if match else "(no author in header)"] += 1
        if sum(1 for line in text.splitlines() if line.strip()) < 5:
            thin.append(os.path.relpath(path, "."))

print("Total markdown files:", total)
print("\nBy folder:")
for key, value in sorted(by_folder.items()):
    print("  %-28s %d" % (key, value))
print("\nBy author:")
for key, value in sorted(by_author.items()):
    print("  %-28s %d" % (key, value))
if thin:
    print("\nThin files (under 5 lines). Expand them or merge them:")
    for path in thin:
        print("  -", path)
