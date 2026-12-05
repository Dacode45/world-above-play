#!/usr/bin/env bash
# Fails when the site folder holds a source map, the old app, a Meta header, a local path or a private key.
# Prints counts only: the names of the files are not for the public log.
set -uo pipefail
site=$1
files=$(find "$site" \( -name '*.map' -o -name old.html \) | wc -l)
text=$(grep -rlE 'Confidential and proprietary|Meta Platforms|sourceMappingURL|C:[\\/]+Users|/home/runner|PRIVATE KEY' "$site" | wc -l)
echo "leak check: source maps or old.html=$files, files with forbidden text=$text"
[ "$files" = 0 ] && [ "$text" = 0 ]
