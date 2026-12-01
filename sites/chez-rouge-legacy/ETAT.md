# ETAT · chez-rouge-legacy · construction-1 (phase 1 sur 3)
## Fait
Audit (AUDIT.md), approche conservée, deal/draw/scaffold/stamp (Ink, draw da5d4e), 2 comps (c1 choisi), DESIGN.md, contenu (`src/data/site.ts`), pages `/`, `/menu`, `/presse`, `404`, build `pnpm build:site` OK (`dist/chez-rouge/legacy/`), noindex + KywFooter + mention vérifiés sur les 4 pages, captures de contrôle desktop et mobile (sans débordement horizontal).
## Reste (phases 2 et 3)
Motion légère (un reveal), états hover/active/focus des boutons (hauteur `.btn` à vérifier), jour courant dans les horaires, sloplint rendu sur le site SERVI (`--url`), QA navigateur, trois questions de reproduction (comp.md), photo de salle réelle, Sweep et RAPPORT.md, entrée de `$LOG` en fin de build (déjà tirée via deal/draw).
## Décisions
Thème Ink avec accent `#D5392C` lu dans le logo client. Horaires seulement en clôture (gate 69). Carte en Switcher par rubrique. Une photo libre (stacked chairs, Kritzolina CC BY-SA) comme stand-in de salle, `data-placeholder`. Détail des plats scindé au premier tiret du client, virgules ; « 6pc » devient « 6 pièces ».
## Hypothèses et placeholders
Horaires du bar absents : `.fill` « à confirmer ». Adresse : Rue Saint-Jean 7 (pas le siège BCE). Réservation : lien vers chezrouge.be (widget Zenchef). Note « 4,7 sur 110 avis » non reprise (non vérifiée).
## Pièges
`.logs/` et `rm` de masse refusés ; sloplint sur `dist/` en file:// donne des FAIL de rendu faux (CSS non chargé) ; `capture.mjs` écrase le même nom de capture.
