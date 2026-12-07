#!/usr/bin/env bash
set -euo pipefail

# Run in a normal terminal; --watch also publishes photos generated later.
cd "$(dirname "$0")/.."
expected_branch=feat/calc-pakketten-fotos
if [[ "$(git branch --show-current)" != "$expected_branch" ]]; then
  echo "Stop: verwachte branch is $expected_branch." >&2
  exit 1
fi
if [[ "$(git remote get-url origin)" != "https://github.com/Mikail-vernast/bouwdroger.git" && "$(git remote get-url origin)" != "git@github.com:Mikail-vernast/bouwdroger.git" ]]; then
  echo "Stop: origin verwijst niet naar Mikail-vernast/bouwdroger." >&2
  exit 1
fi

while :; do
  while IFS= read -r filename; do
    photo="public/pakketten/calc/$filename"
    [[ -f "$photo" ]] || continue
    if ! git ls-files --error-unmatch -- "$photo" >/dev/null 2>&1 || ! git diff --quiet HEAD -- "$photo"; then
      git add -- "$photo"
      git commit --only -m "Update calculator package photo $filename" -- "$photo"
      git push --set-upstream origin "$expected_branch"
    fi
  done < <(python3 - <<'PY'
import json
from pathlib import Path
for photo in json.loads(Path('docs/calc-pakket-fotos/manifest.json').read_text())['fotos']:
    print(photo['bestand'])
PY
  )
  support_files=()
  for support in docs/calc-pakket-fotos/README.md docs/calc-pakket-fotos/prompts.json scripts/push-calc-pakket-fotos.sh public/pakketten/calc/index.html; do
    [[ -f "$support" ]] || continue
    if ! git ls-files --error-unmatch -- "$support" >/dev/null 2>&1 || ! git diff --quiet HEAD -- "$support"; then
      support_files+=("$support")
    fi
  done
  if (( ${#support_files[@]} )); then
    git add -- "${support_files[@]}"
    git commit --only -m "Add calculator photo review and publishing tools" -- "${support_files[@]}"
    git push --set-upstream origin "$expected_branch"
  fi
  # Also publish any local commits left by an interrupted/failed earlier push.
  git push --set-upstream origin "$expected_branch"
  [[ "${1:-}" == "--watch" ]] || break
  sleep 10
done
