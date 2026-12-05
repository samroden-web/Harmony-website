#!/usr/bin/env bash
# Install, build, run every check, then commit and push. Nothing is pushed
# unless every check passes. The commit message is tools/PATCH-MESSAGE.txt.
#
# The site is not live on harmonycrh.co.uk yet, so pushing to main (which
# Vercel builds to the project's vercel.app address, with noindex) is fine.
# Before the domain switch: add a preview stage, and confirm Vercel is
# actually building that branch (the Storm site once pushed 34 commits to a
# branch Vercel was not watching).
set -euo pipefail
cd "$(dirname "$0")/.."

echo "== install"
npm ci --no-audit --no-fund
npx playwright install --with-deps chromium > /dev/null

echo "== data check (before build)"
npm run -s check:data

echo "== build"
NEXT_TELEMETRY_DISABLED=1 npm run -s build

echo "== serve"
npx next start -p 3100 > /tmp/harmony-server.log 2>&1 &
SERVER=$!
trap 'kill $SERVER 2>/dev/null || true' EXIT
for i in $(seq 1 30); do curl -sf http://localhost:3100/ > /dev/null && break; sleep 1; done

echo "== checks"
npm run -s check:all

echo "== commit and push"
git add -A
if git diff --cached --quiet; then
  echo "Nothing to commit."
else
  git commit -q -F tools/PATCH-MESSAGE.txt
fi
git push -u origin HEAD:main
echo "Pushed. Vercel will build main."
