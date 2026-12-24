# ETAT · goisse-lamal portfolio (phases 1 à 3, 24/12/2026)

## Fait
- Phase 1 : gabarit d10 adapté (DESIGN.md), contenu dans `src/data/site.ts`, 14 pages + 404, portraits, favicon.
- Phase 2 : pile à 7 panneaux (un panneau plus haut que la fenêtre colle plus haut), scènes tracées en entier (sans `vector-effect`), sanglier fini avant 5 s, premier écran resserré sous 861 px de haut, en-tête sur une ligne dès 900 px, cibles 44 px, états (survol, formulaire, menu mobile avec Échap et clic dehors), ancre `/avocats/#id` après navigation, insécables, og.jpg recomposée.
- Contrôlé par sonde Playwright : 320 à 1440 sans débordement, 0 erreur console, 42 clics d'en-tête, focus sur panneau recouvert, reduced motion (rien de caché, aucune animation), formulaire sans JS.
- Build OK ; contrôle métier sans ALERTE (les 3 lignes § 9 sont « experts / expertises » : huissiers, frais, procédure).

## Phase 3 (QA) faite
- 12 pages restantes capturées (390, 1440), corrections (rôles, permis de lotir, méta), rebuild OK, contrôle métier sans ALERTE, RAPPORT.md écrit.

## Reste
- Rien pour cette variante. `pnpm index` et publication : hors de cette passe.
- `data/avocats/UTILISATION-gabarits.md` (ligne ajoutée) : fichier partagé.

## Décisions / hypothèses
- Barreau « Namur-Dinant » (annuaire) ; BAJ « de Namur ».
- Bureau de Bruxelles publié d'après le site du cabinet (absent de la BCE : à vérifier).
- Aucune « spécialiste » ; conditions de paiement non reproduites (dossier) ; publications 2019-2020 non reprises.
- « en principe » ajouté à la phrase sur les dépens (art. 1017 C. jud.) ; « économiser des impôts » non repris (promesse).
- Adresse écrite « rue Pépin » (le site écrit aussi « Pepin »).
- Premier écran des bureaux peu hauts : les deux intitulés du panneau 01 sont masqués (ils restent sur la page matière).

## Pièges
- Pas de `vector-effect: non-scaling-stroke` sur les scènes (traits coupés avec `pathLength`).
- Insécables : ne pas remplacer l'espace avant `?` ou `:` dans les expressions Astro.
- `gabarits/avocats-d10` porte les mêmes défauts (protégé, non modifié).
