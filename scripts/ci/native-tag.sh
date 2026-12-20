#!/usr/bin/env bash
set -euo pipefail
if [[ -z "$GH_TOKEN" ]]; then
  echo "::error::Set NATIVE_TAG_TOKEN to trigger the native tag workflows"
  exit 1
fi
repo="repos/$GITHUB_REPOSITORY"
existing=$(gh api "$repo/git/matching-refs/tags/$TAG" --jq '.[].ref')
if grep -Fxq "refs/tags/$TAG" <<< "$existing"; then
  echo "state=Tag exists ($TAG)" >> "$GITHUB_OUTPUT"
  exit 0
fi
test "$(gh api "$repo/commits/main" --jq .sha)" = "$GITHUB_SHA"
gh api -X POST "$repo/git/refs" -f ref="refs/tags/$TAG" -f sha="$GITHUB_SHA"
suffix=""
if [[ "$TAG" == modern* ]]; then suffix=" (check separate workflow)"; fi
echo "state=Tagged $TAG$suffix" >> "$GITHUB_OUTPUT"
