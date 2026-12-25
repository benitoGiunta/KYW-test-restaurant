#!/usr/bin/env bash
# Passe défauts communs entreprise-generale-v2 : rebâtit puis contrôle les gabarits donnés (défaut : d01..d15).
# Usage : scripts/eg-rebatir-controler.sh <port> [01 02 …]   → résumé dans .logs/eg-ctl-resume.log
cd "$(dirname "$0")/.." || exit 1
port="$1"; shift
ids="${*:-01 02 03 04 05 06 07 08 09 10 11 12 13 14 15}"
resume=.logs/eg-ctl-resume.log
: > "$resume"
for i in $ids; do
  g="entreprise-generale-v2-d$i"
  node scripts/build-site.mjs "gabarits/$g" > ".logs/build-eg-d$i.log" 2>&1 || { echo "$g BUILD ECHEC" >> "$resume"; continue; }
  node scripts/controle-gabarit.mjs "$g" --port "$port" --data data/portfolio-entreprise-generale-v2/ \
    --json "gabarits/$g/qa/controle-defauts.json" --pages toutes --paralleles 6 > ".logs/ctl-eg-d$i.log" 2>&1
  { grep -m1 "pages," ".logs/ctl-eg-d$i.log"; grep "^FAIL\|✗" ".logs/ctl-eg-d$i.log" | head -6; } >> "$resume"
done
echo "FIN" >> "$resume"
