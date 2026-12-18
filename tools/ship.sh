#!/bin/bash
# tools/ship.sh <ver> — build, then bake the start-up tables into app.js (needs the test server + playwright)
set -e
cd "$(dirname "$0")/.."
node tools/build.js "$1"
curl -s -o /dev/null --max-time 2 localhost:8765 || { setsid nohup python3 -m http.server 8765 >/dev/null 2>&1 & sleep 1.5; }
NODE_PATH=$(npm root -g) node tools/precalc.js
