#!/bin/bash
# Выкладывает папку 3d из последнего коммита на сайт (ветка gh-pages, адрес /3d/). Остальное на сайте не меняется.
set -euo pipefail
cd "$(dirname "$0")/.."
git fetch -q origin +gh-pages:refs/remotes/origin/gh-pages
export GIT_INDEX_FILE="$(mktemp -d)/index"
git read-tree origin/gh-pages
git rm -rqf --cached --ignore-unmatch 3d
git read-tree --prefix=3d/ HEAD:3d
git rm -qf --cached --ignore-unmatch 3d/build.py 3d/deploy.sh 3d/proba.html 3d/photos.mjs
T=$(git write-tree)
C=$(git commit-tree "$T" -p origin/gh-pages -m "3D: $(git log -1 --format=%s)")
git diff --stat origin/gh-pages "$C"
git push -q origin "$C:refs/heads/gh-pages"
echo "выложено $C"
