#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
python3 scripts/build.py
node tests/stream-checks.cjs
node tests/startup.cjs
node tests/boot.cjs
node tests/audio.cjs
node tests/launch.cjs
node tests/care.cjs
node tests/metrics.cjs
node tests/identity.cjs
node tests/disciplines.cjs
node tests/ski-turns.cjs
node tests/snow-fan.cjs
node tests/selfie.cjs
node tests/reel-choice.cjs
cat src/motion.js tests/branches.js | node
cat src/motion.js src/encounters.js tests/encounters.js | node
(echo 'const T={Matrix4:class{}};'; cat src/motion.js src/guide.js tests/guidechecks.js) | node
mock_storage() {
  echo 'const localStorage={setItem(k,v){this[k]=v},getItem(k){return this[k]}};'
}
(mock_storage; cat src/motion.js src/game.js tests/flowchecks.js) | node
(mock_storage; cat src/motion.js src/catalog.js src/game.js tests/inventory.js) | node
(mock_storage; cat src/motion.js src/catalog.js src/game.js src/encounters.js src/stays.js src/wayside.js tests/wayside.js tests/horizon.js) | node
cat src/motion.js tests/checks.js | node | grep 'OK'
cat src/motion.js tests/handling.js | node
cat src/motion.js tests/moretests.js | node
(cat src/motion.js; sed -n '/^let raceTrack=/,/^function moveRivals/{ /^function moveRivals/!p;}' src/race.js; cat tests/bench.js) | node
(cat src/motion.js tests/controlchecks.js; sed -n '/^let tapBalance=/,/^function heads()/{ /^function heads()/!p;}' src/input.js; sed -n '/^function requestBoost()/,$p' src/input.js; echo 'checks()') | node
(mock_storage; cat src/motion.js; sed -n '/^let raceTrack=/,$p' src/race.js; cat src/game.js src/finish.js tests/rankchecks.js) | node
(mock_storage; cat src/motion.js src/game.js tests/mountainchecks.js) | node
node tests/navigation.cjs
node tests/replay.cjs
node tests/check-tags.cjs
node tests/online-checks.cjs
node tests/trails.cjs
(mock_storage; cat src/motion.js src/game.js tests/resort.js) | node
node tests/duels.cjs
(mock_storage; cat src/motion.js src/catalog.js src/game.js src/encounters.js tests/journey.js) | node
cat src/motion.js tests/racing-moves.js | node
if [[ "${1:-}" == "--http" ]]; then
  node tests/pages-server-check.cjs
fi
