#!/usr/bin/env bash
# Régénère src/styles/tokens.css depuis DESIGN.md (Google DESIGN.md CLI, export css-tailwind).
# L'export produit un bloc Tailwind v4 `@theme { … }` : on le renomme en `:root` pour du CSS natif.
# Usage depuis la racine du dépôt : scripts/q.sh dmd-tokens sites/tariki-design-c-portfolio/tokens.sh
set -euo pipefail
cd "$(dirname "$0")"
npx -y @google/design.md lint DESIGN.md >/dev/null
{
  echo "/* GÉNÉRÉ depuis DESIGN.md par tokens.sh (@google/design.md export --format css-tailwind). Ne pas éditer. */"
  npx -y @google/design.md export --format css-tailwind DESIGN.md | sed 's/^@theme {/:root {/'
} > src/styles/tokens.css
