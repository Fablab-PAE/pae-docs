#!/usr/bin/env bash
# The ONE test command for this project. /feature runs it before anything is merged.
#   - exit 0 when everything is fine, non-zero otherwise
#   - must NEVER touch the real database or send anything anywhere
# This site has no database, settings or outside services. The test build goes to
# .kit/test-build/, never to dist/ (served by the pae-docs-preview service).
set -euo pipefail

ROOT="$(git rev-parse --show-toplevel)"                                        # this checkout (real project or work copy)
MAIN="$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")"   # the real project (has node_modules/)
cd "$ROOT"; export ROOT MAIN
mkdir -p .kit
export ASTRO_TELEMETRY_DISABLED=1
# Ports: this work copy's own block (`kit test` gives KIT_PORT_BASE): the browser check serves the
# test build on BASE+1 (and BASE+2, the illustration check), so two sessions can test at once
BASE="${KIT_PORT_BASE:-18000}"

# Work copies have no node_modules of their own: borrow the real project's.
if [ ! -e "$ROOT/node_modules" ] && [ -d "$MAIN/node_modules" ]; then
  ln -s "$MAIN/node_modules" "$ROOT/node_modules"
fi

echo "== 1/6 Every French page has an English twin (and the reverse)"
node scripts/check-site.mjs pages

echo "== 2/6 Pictures: originals at most 2000 px and 500 KB, no duplicate, all used, none in public/"
node scripts/check-images.mjs

node --test tests/bit-cut.test.mjs tests/workshop.test.mjs tests/soldering.test.mjs tests/toc-illustrations.test.mjs

echo "== 3/6 astro check (page and config errors)"
npx --no-install astro check > .kit/test-check.log 2>&1 \
  || { tail -40 .kit/test-check.log; echo "astro check FAILED (full log: .kit/test-check.log)"; exit 1; }

echo "== 4/6 Test build into .kit/test-build"
rm -rf .kit/test-build
npx --no-install astro build --outDir "$ROOT/.kit/test-build" > .kit/test-build.log 2>&1 \
  || { tail -40 .kit/test-build.log; echo "Build FAILED (full log: .kit/test-build.log)"; exit 1; }

echo "== 5/6 Internal links and images point to real files"
node scripts/check-site.mjs links .kit/test-build
echo "== 6/6 Browser check: the homepages, the guides and the software page, on a computer and a phone"
P=$((BASE + 1))
# astro itself (not through npx), so that stopping $PREVIEW stops the server; --ignore-lock keeps it
# in the foreground (Astro 7 moves it to the background when an AI agent runs it)
"$ROOT/node_modules/.bin/astro" preview --ignore-lock --outDir "$ROOT/.kit/test-build" --host 127.0.0.1 --port "$P" > .kit/test-preview.log 2>&1 &
PREVIEW=$!
PROXY=
PICTURES=
ICONS=
trap 'kill $PREVIEW $PROXY $PICTURES $ICONS 2>/dev/null || true' EXIT
for _ in $(seq 1 60); do grep -q "ready in" .kit/test-preview.log && break; kill -0 $PREVIEW 2>/dev/null || break; sleep 0.25; done
kill -0 $PREVIEW 2>/dev/null || { tail -20 .kit/test-preview.log; echo "Browser check FAILED: the test site did not start (port $P busy?)"; exit 1; }
U="http://127.0.0.1:$P/pae-docs"
# Three independent browser checks, side by side (each has its own log; all must pass):
# 1. the soldering pictures follow the kit's illustration rules (size, text, phone, dark, keyboard, paper)
node scripts/illustration-proxy.mjs "$((P + 1))" "$P" > .kit/test-proxy.log 2>&1 &
PROXY=$!
for _ in $(seq 1 40); do grep -q ready .kit/test-proxy.log && break; kill -0 $PROXY 2>/dev/null || break; sleep 0.25; done
kit docs illustrations check "http://127.0.0.1:$((P + 1))/pae-docs"/{fr,en}/guides/soudure-electronique/ > .kit/test-illustrations.log 2>&1 &
PICTURES=$!
# 2. "Sur cette page": the icon of the sections with an interactive illustration
node scripts/check-toc-icons.mjs "$U" > .kit/test-toc-icons.log 2>&1 &
ICONS=$!
# 3. the pages open without errors, on a computer and a phone
FAILED=0
kit shots --check "$U"/{fr,en}/guides/{impression-3d,gravure-laser,decoupe-vinyle,soudure-electronique}/ "$U/fr/" "$U/en/" "$U/fr/guides/cnc-machine/" "$U/en/guides/cnc-machine/" "$U/fr/ressources/logiciels/" "$U/en/ressources/logiciels/" > .kit/test-browser.log 2>&1 \
  || { grep -E "FAILED|NO PLAYWRIGHT|NO BROWSER" .kit/test-browser.log || true; tail -5 .kit/test-preview.log
       echo "Browser check FAILED (full log: .kit/test-browser.log)"; FAILED=1; }
wait $PICTURES \
  || { grep -E "FAILED|ERROR|NO PLAYWRIGHT|NO BROWSER" .kit/test-illustrations.log || true; tail -5 .kit/test-proxy.log
       echo "Illustration check FAILED (full log: .kit/test-illustrations.log)"; FAILED=1; }
wait $ICONS \
  || { grep -E "FAILED|NO PLAYWRIGHT|Error" .kit/test-toc-icons.log || true
       echo "Section icons check FAILED (full log: .kit/test-toc-icons.log)"; FAILED=1; }
[ $FAILED -eq 0 ] || exit 1
echo "  $(grep -c "CHECK OK" .kit/test-browser.log) page views OK (computer and phone)"
echo "  soldering illustrations OK (fr, en, computer, phone, light, dark)"
echo "  section icons OK on $(grep -c "CHECK OK" .kit/test-toc-icons.log) guide views"
kill $PREVIEW $PROXY 2>/dev/null || true; trap - EXIT
rm -rf .kit/test-build

echo "All checks passed."
