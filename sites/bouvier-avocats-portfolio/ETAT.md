# État : phase 3/3 (QA) terminée

## Fait
- 8 pages et 404, build qui passe, `dist/bouvier-avocats/portfolio/` à jour ; QA et contrôle métier faits (RAPPORT.md).

## Reste (hors de cette variante)
- `pnpm index` non lancé (`dist/index.html` partagé) ; publication par l'agent dédié.
- `data/avocats/UTILISATION-gabarits.md` (ligne ajoutée) et `pnpm-lock.yaml` non commités (fichiers partagés).

## Pièges
- La roue mesure `100svh - 21rem` (borné 20 à 40rem) : tout ajout au-dessus repousse les boutons sous l'écran.
- `.nav` est un popover : toute règle `display` passe par `.nav[popover]:not(:popover-open)`.
- Une matière ajoutée à une fiche (préférentielles comprises) doit être reportée dans `matieres[].qui` de `site.ts`.
