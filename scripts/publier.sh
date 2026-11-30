#!/usr/bin/env bash
# Publication sur Vercel (20/11/2026, complété le 30/11/2026) : seule la branche « publication » déploie (vercel.json).
# Pousse HEAD (branche de travail à jour, commit final déjà poussé) sur « publication », UNE fois, et seulement si dist/
# a changé depuis la dernière publication (jamais de publication vide ni double). Refus : récupère « publication »,
# fusionne, réessaie (3 fois au plus).
# 30/11/2026 (correction A5.1) :
#  - complète d'abord un clone superficiel (sessions cloud, profondeur 50) : sinon « historiques sans base commune » ;
#  - après une publication réussie, supprime les anciens déploiements Vercel (scripts/purger-deploiements.sh) : chaque
#    déploiement conservé garde une copie complète de dist/ (~0,8 Go) et Vercel n'en supprime aucun ; sans purge, 14
#    publications ont occupé 75 % des 10 Go. Le déploiement en ligne est toujours gardé : au plus 2 copies existent
#    (celle en ligne et celle en cours de construction), la suivante est purgée à la publication d'après.
# Usage : scripts/publier.sh "<motif, ex. correction de pizzeria-doria>"
ROOT="$(git rev-parse --show-toplevel)"; cd "$ROOT" || exit 1
motif="${1:-publication}"; B=publication
[ "$(git rev-parse --is-shallow-repository 2>/dev/null)" = true ] && git fetch -q --unshallow origin 2>/dev/null
for essai in 1 2 3; do
  git fetch -q origin "$B" || { echo "publier : fetch de $B impossible"; exit 1; }
  if git diff --quiet "origin/$B" HEAD -- dist vercel.json; then
    echo "publier : rien à publier (dist/ identique à origin/$B) — aucune publication"; exit 0
  fi
  if git push -q origin "HEAD:$B" 2>/dev/null; then
    echo "publier : $motif → $B $(git rev-parse --short HEAD) (essai $essai)"
    "$ROOT/scripts/purger-deploiements.sh" || echo "publier : purge des anciens déploiements non faite (voir ci-dessus) — à signaler"
    exit 0
  fi
  echo "publier : push refusé (essai $essai), fusion de origin/$B"
  git merge -q --no-edit -m "Fusionne $B avant publication ($motif)" "origin/$B" || { git merge --abort; echo "publier : conflit de fusion, abandon"; exit 1; }
done
echo "publier : échec après 3 essais"; exit 1
