#!/usr/bin/env bash
# Refuse a release unless every commit since the previous v* tag was authored AND
# committed by one of our own identities, and the tag sits on main.
# Usage: release-gate.sh <tag>   (needs full history: fetch-depth 0)
# The check is on commit metadata, which a contributor can forge; it stops the
# common case (a merged outside PR, a web-UI merge commit) reaching npm unreviewed.
set -euo pipefail
tag=${1:?tag}
allowed='^(365051395\+granitepanda|[0-9]+\+jsandai|jsandai)@users\.noreply\.github\.com$'

git merge-base --is-ancestor "$tag^{commit}" origin/main \
  || { echo "::error::$tag is not on main"; exit 1; }

prev=$(git describe --tags --abbrev=0 --match 'v*' "$tag^" 2>/dev/null || true)
range=${prev:+$prev..}$tag
echo "checking $range"
bad=0
while IFS='|' read -r sha ae ce; do
  if [[ ! $ae =~ $allowed || ! $ce =~ $allowed ]]; then
    echo "::error::$sha author <$ae> committer <$ce> is not an allowed identity"
    bad=1
  fi
done < <(git log --format='%H|%ae|%ce' "$range")
exit $bad
