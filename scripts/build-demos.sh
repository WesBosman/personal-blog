#!/usr/bin/env bash
# Builds the live demos on /projects from their own GitHub repos and copies
# them into public/projects/<name>/. Run it again after changing a demo:
#
#   npm run demos
#
# Each demo is a static Vite build served under /projects/<name>/, with a
# "Back to projects" link added.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

build() {
  local name=$1 setup=$2
  echo "▸ $name"
  git clone -q --depth 1 "https://github.com/WesBosman/$name.git" "$WORK/$name"
  (
    cd "$WORK/$name"
    eval "$setup"
    npx vite build --base="/projects/$name/" --logLevel warn
  )
  rm -rf "$ROOT/public/projects/$name"
  mkdir -p "$ROOT/public/projects/$name"
  cp -R "$WORK/$name/dist/." "$ROOT/public/projects/$name/"

  # Fit the canvas on small screens and add a way back to the site.
  local back='<style>canvas{max-width:100%;height:auto}.demo-back{position:fixed;bottom:12px;left:12px;z-index:9;padding:6px 12px;border-radius:10px;background:rgba(41,41,41,.75);color:#f9f9f9;font:15px/1.4 system-ui,sans-serif;text-decoration:none}.demo-back:hover{color:#87c0cd}</style><a class="demo-back" href="/projects">← Projects</a>'
  perl -0pi -e "s|</body>|$back</body>|" "$ROOT/public/projects/$name/index.html"
}

# Matrix Rain: plain JavaScript, its own Vite setup.
build matrix-rain 'npm install --silent'

# Clock of Clocks: React 17. Its Vite 2 config no longer installs cleanly, so
# build it with current Vite (esbuild compiles the JSX).
build clock-of-clocks 'rm -f vite.config.js && npm install --silent --no-save react@17.0.2 react-dom@17.0.2 vite@5'

echo "✓ Demos are in public/projects/"
