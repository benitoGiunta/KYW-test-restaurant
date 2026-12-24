# ETAT · paermentier-avocate-legacy (fin phase 2, 2026-12-24)

## Fait
- Phase 1 : AUDIT.md, DESIGN.md, comp.md, tokens, pages /, /mentions/, 404.
- Phase 2 : bug de mise en page corrigé (h1 limité à 20ch, noms coupés lettre par lettre), signature (esperluette sur la couture, deux couleurs, une entrée), nav Popover sous 60rem, formulaire (états, erreurs, aucun envoi), mouvement réduit, responsive 320 à 1920, og.jpg refait depuis la page réelle, build OK, sloplint rendu 0 FAIL 0 REFLEX, grep déontologie vide, noindex et mention KYW sur les 3 pages.

## Reste (phase 3)
- Captures complètes (agent « captures »), finish-review, RAPPORT.md, DESIGN.md § Sur-utilisation n° 3, `pnpm index`.

## Pièges
- `.duo__et` : le texte réel est masqué, les deux moitiés sont des pseudo-éléments découpés ; au téléphone la couture est horizontale (`grid-auto-rows: 1fr` garde les deux aplats égaux).
- `.hero` n'est étiré au premier écran qu'au-dessus de 60rem.
- A vérifier avec le cabinet : présence d'Aline Comps à Malonne (siège BCE à La Bruyère).
- Dev : `KYW_BASE=/paermentier-avocate/legacy/ pnpm exec astro dev --root sites/paermentier-avocate-legacy --port <libre>`.
