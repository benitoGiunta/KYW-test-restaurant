#!/usr/bin/env bash
# Régénère src/styles/tokens*.css depuis DESIGN.md (CLI Google design.md 0.5.0).
# css-vars n'exporte que couleurs/espacements/rayons : la typographie vient de l'export css-tailwind (@theme -> :root).
set -e
cd "$(dirname "$0")"
R=../..
"$R/scripts/q.sh" dmd-export-d npx -y @google/design.md@0.5.0 export DESIGN.md --format css-vars >/dev/null
cp "$R/.logs/dmd-export-d.log" src/styles/tokens.css
"$R/scripts/q.sh" dmd-tw-d npx -y @google/design.md@0.5.0 export DESIGN.md --format css-tailwind >/dev/null
{ echo '/* Typographie exportée de DESIGN.md (css-tailwind → :root). Ne pas éditer : lancer build-tokens.sh */'; echo ':root {';
  grep -E '^\s+--(font|text|leading|tracking|font-weight)-' "$R/.logs/dmd-tw-d.log"; echo '}'; } > src/styles/tokens-type.css
echo "ok: $(grep -c -- '--' src/styles/tokens.css) + $(grep -c -- '--' src/styles/tokens-type.css) variables"
