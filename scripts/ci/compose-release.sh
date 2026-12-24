#!/usr/bin/env bash
set -euo pipefail
artifact=modern-icon-compose
file="$artifact-$VERSION"
url="https://repo.maven.apache.org/maven2/io/github/soshubh/$artifact/$VERSION/$file.pom"
status=$(curl -sS -o /dev/null -w '%{http_code}' "$url")
case "$status" in
  200) echo 'state=Already on Maven Central' >> "$GITHUB_OUTPUT"; exit 0 ;;
  404) ;;
  *) echo "Cannot check Maven Central ($status)" >&2; exit 1 ;;
esac
for key in CENTRAL_USERNAME CENTRAL_PASSWORD SIGNING_KEY SIGNING_PASSWORD; do
  if [[ -z "${!key:-}" ]]; then
    echo "::error::Missing $key for Android publishing"
    exit 1
  fi
done
export GNUPGHOME
GNUPGHOME=$(mktemp -d)
trap 'gpgconf --kill gpg-agent || true; rm -rf "$GNUPGHOME"' EXIT
printf '%s' "$SIGNING_KEY" | gpg --batch --import
unset SIGNING_KEY
fingerprint=$(gpg --list-secret-keys --with-colons | awk -F: '$1=="fpr" && !seen++ {print $10}')
test -n "$fingerprint"
test -f "staging/io/github/soshubh/$artifact/$VERSION/$file.pom"
python3 scripts/central-bundle.py staging --sign "$fingerprint"
unset SIGNING_PASSWORD
auth=$(printf '%s:%s' "$CENTRAL_USERNAME" "$CENTRAL_PASSWORD" | base64 -w0)
echo "::add-mask::$auth"
api=https://central.sonatype.com/api/v1/publisher
id=$(curl -fsS -H "Authorization: Bearer $auth" -F "bundle=@$file-central.zip" "$api/upload?publishingType=AUTOMATIC")
[[ "$id" =~ ^[a-fA-F0-9-]{36}$ ]]
echo "Central deployment $id"
for attempt in {1..60}; do
  result=$(curl -fsS -X POST -H "Authorization: Bearer $auth" "$api/status?id=$id")
  state=$(jq -er .deploymentState <<< "$result")
  if [[ "$state" != "${previous:-}" ]]; then
    echo "Central deployment $id: $state"
    previous=$state
  fi
  case "$state" in
    PUBLISHED) echo 'state=Published to Maven Central' >> "$GITHUB_OUTPUT"; exit 0 ;;
    FAILED) jq .errors <<< "$result"; exit 1 ;;
  esac
  sleep 15
done
# The public repository may be ready before the portal reports PUBLISHED.
for ext in pom aar module; do
  if ! curl --max-time 30 -fsS -o /dev/null "${url%.pom}.$ext"; then
    echo "::error::Central timed out ($state). Could not verify $file.$ext. Check deployment $id before retrying."
    exit 1
  fi
done
echo "::notice::Central still reports $state for $id, but all three release files are available."
echo 'state=Verified on Maven Central' >> "$GITHUB_OUTPUT"
