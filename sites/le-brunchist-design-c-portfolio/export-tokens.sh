#!/usr/bin/env bash
# Régénère src/styles/tokens.css depuis DESIGN.md (source unique des tokens).
# Lancer depuis la racine du dépôt : sites/le-brunchist-design-c-portfolio/export-tokens.sh
set -euo pipefail
D=sites/le-brunchist-design-c-portfolio
scripts/q.sh dmd-export npx -y @google/design.md export --format css-tailwind "$D/DESIGN.md" >/dev/null
{
  echo "/* GÉNÉRÉ depuis DESIGN.md par \`@google/design.md export --format css-tailwind\` — ne pas éditer à la main."
  echo "   Le bloc @theme (Tailwind v4) est réécrit en :root pour du CSS natif. */"
  sed 's/^@theme {/:root {/' .logs/dmd-export.log
  echo "/* Tokens motion de DESIGN.md : l'exporteur css-tailwind ne les émet pas ; recopiés tels quels. */"
  echo ":root {"
  awk '/^motion:/{m=1;next} m&&/^[a-z]/{m=0} m&&/^  [a-z-]+:$/{n=$1;sub(":","",n)} m&&/duration:/{print "  --motion-" n "-duration: " $2 ";"} m&&/timingFunction:/{sub(/^ *timingFunction: */,""); print "  --motion-" n "-easing: " $0 ";"}' "$D/DESIGN.md"
  echo "}"
} > "$D/src/styles/tokens.css"
