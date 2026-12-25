#!/usr/bin/env bash
# Supprime de dist/gabarits/<id>/_astro/ les images qu'aucune page, feuille de style ni script du gabarit ne référence
# (Astro y copie les originaux des photos optimisées). Usage : scripts/elaguer-dist.sh dist/gabarits/<id> [...]
for d in "$@"; do
  [ -d "$d/_astro" ] || continue
  avant=$(du -sk "$d" | cut -f1)
  refs=$(mktemp)
  grep -rhoE '_astro/[^"'"'"' )>,?]+' "$d" --include=*.html --include=*.css --include=*.js --include=*.xml --include=*.json | sed 's#.*_astro/##' | sort -u > "$refs"
  n=0
  for f in "$d"/_astro/*.{webp,jpg,jpeg,png,avif}; do
    [ -f "$f" ] || continue
    grep -qxF "$(basename "$f")" "$refs" || { rm -f "$f"; n=$((n+1)); }
  done
  rm -f "$refs"
  echo "$d : $n images non référencées retirées, $(( avant / 1024 )) Mo → $(( $(du -sk "$d" | cut -f1) / 1024 )) Mo"
done
