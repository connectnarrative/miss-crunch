#!/usr/bin/env bash
# Push the complete extracted Miss Crunch source into the existing GitHub repository.
# Requires Git credentials from the user's own computer; never needs a token inside this script.
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
REPO="https://github.com/connectnarrative/miss-crunch.git"
if ! command -v git >/dev/null 2>&1; then
  echo "Git is required. Install Git or GitHub Desktop and try again." >&2; exit 1
fi
if [[ ! -f "$ROOT/package.json" || ! -f "$ROOT/lib/content.ts" || ! -d "$ROOT/public/assets" ]]; then
  echo "This does not look like the full Miss Crunch source folder." >&2; exit 1
fi
if ! grep -q 'arabes: 35000' "$ROOT/lib/content.ts"; then
  echo "Expected Empanadas Árabes 35,000 COP price was not found; do not publish." >&2; exit 1
fi
if [[ -z "$(git config --global user.name 2>/dev/null || true)" || -z "$(git config --global user.email 2>/dev/null || true)" ]]; then
  echo 'Git author name and email are not configured. Set them once using:' >&2
  echo 'git config --global user.name "Your Name"' >&2
  echo 'git config --global user.email "you@example.com"' >&2
  exit 1
fi
TMP="$(mktemp -d "${TMPDIR:-/tmp}/miss-crunch-push.XXXXXX")"
trap 'rm -rf "$TMP"' EXIT
printf '%s\n' 'Cloning existing repo (GitHub may ask you to sign in)...'
git clone "$REPO" "$TMP/repo"
if [[ "$(git -C "$TMP/repo" branch --show-current)" != "main" ]]; then
  echo 'Expected main branch not found. Stop and inspect the repository.' >&2; exit 1
fi
# Keep .git intact, and never copy local secrets or build output.
rsync -a --exclude='.git/' --exclude='.env*' --exclude='node_modules/' --exclude='.next/' --exclude='dist/' --exclude='.vercel/' --exclude='.wrangler/' "$ROOT/" "$TMP/repo/"
git -C "$TMP/repo" add -A
if git -C "$TMP/repo" diff --cached --quiet; then
  echo 'The repository already contains these files; no changes to push.'; exit 0
fi
git -C "$TMP/repo" commit -m "Import Miss Crunch website and correct Saturday products"
git -C "$TMP/repo" push origin main
printf '\nGitHub source transfer completed. Check https://github.com/connectnarrative/miss-crunch\n'
printf 'NEXT: connect this repo to the EXISTING Vercel project miss_crunch_vercel_website, not miss-crunch.\n'
printf 'Keep https://misscrunch.vercel.app/ attached to miss_crunch_vercel_website.\n'
