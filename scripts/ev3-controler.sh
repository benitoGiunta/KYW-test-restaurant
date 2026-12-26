#!/usr/bin/env bash
# Correction collection entreprise-generale-v3 : contrôle seul (sans rebâtir) des gabarits donnés.
# Usage : scripts/ev3-controler.sh <port> 01 02 …   → résumé dans .logs/ev3-ctl2-resume.log
cd "$(dirname "$0")/.." || exit 1
port="$1"; shift
resume=.logs/ev3-ctl2-resume.log; : > "$resume"
for i in "$@"; do
  g="entreprise-generale-v3-d$i"
  node scripts/controle-gabarit.mjs "$g" --port "$port" --data data/portfolio-entreprise-generale-v3/ \
    --json "gabarits/$g/qa/controle-defauts.json" --pages toutes --paralleles 6 > ".logs/ctl-ev3-d$i.log" 2>&1
  { grep -m1 "pages," ".logs/ctl-ev3-d$i.log"; grep "✗" ".logs/ctl-ev3-d$i.log" | head -4; } >> "$resume"
done
echo FIN >> "$resume"
