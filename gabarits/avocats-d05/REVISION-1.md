# REVISION 1 : gabarits/avocats-d05 (corrections de JURY-1.md)

23/12/2026. Build OK (`scripts/q.sh rev-d05-build3 node scripts/build-site.mjs gabarits/avocats-d05`).
Preuves : captures ciblées et mesures Playwright (scratchpad `d05/`, journal `d05/.logs/rev-d05-cap2.log`), `grep` sur `dist/`.

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F1 | « Portrait à fournir » | **fait** | Avocat sans photo : initiales en serif dans un cadre carré filet, sans aplat ni texte de remplacement (`avocats.astro`, `.personne__initiales`). `grep -c "Portrait à fournir" dist/.../avocats/index.html` = 0. |
| 2 | F2 | Tampons de la carte : chevauchements, arc illisible, bord grunge | **fait** | Wavre `[5,-45]` et Bruxelles `[-24,-54]` déplacés. Écart minimal entre deux tampons à 1440 : +13 px (Wavre/Bruxelles), aucun chevauchement. Tampons de carte ×1,15 (84 px). Arc de ville à 12 unités, soit environ 10 px rendus, interlettrage 0,09 em. Filtre `#encrage` passé de 2,2 à 0,8 (trait net). Filet de rappel ville→tampon plus visible (1,25 / 0,85). Centre long (« 112 km ») ramené à 13 unités, dans l'anneau. Capture `home-d.png`. |
| 3 | F2 | Tampons de liste mobile : km qui déborde, distance répétée | **fait** | Le tampon de liste mobile porte le numéro de la juridiction, pas la distance. La distance ne paraît plus qu'une fois, dans la ligne de texte (`liste-m.png`, `home-m.png`). |
| 4 | F2 | Tampons de carte à 390 sans nom de ville | **fait** (numérotation) | Tampons de carte et liste numérotés 1 à 12 dans le même ordre (`num` dans `TamponG`, affiché ≤ 767 px). La carte se lit avec la liste juste en dessous. Débordement 0 à 360 et à 390. |
| 5 | F2 | Fiches de juridiction identiques (FAQ et 9 matières ×12) ; « compétente » | **fait** | FAQ et liste des matières retirées du panneau. Chaque fiche porte son rang par distance (« la 5e plus proche du cabinet sur douze »), puis les autres juridictions de la même cour d'appel triées par distance (liens vers leur fiche) et un lien unique vers les matières. Phrases répétées du panneau dans `dist/index.html` : 0. « compétente » → « compétent » dans la donnée. |
| 6 | F2 | Parcours aplati ; « Collaboratrice » | **fait** | Parcours en liste datée `<ol class="parcours">` (année en marge, « … en 2011 » ramené à l'année). Rôle et parcours accordés d'après la présentation ou le parcours : 4 « collaboratrice », 1 « associé ». Il reste 1 « Collaborateur » (Me de Fauconval, correct). |
| 7 | F2 | Circulation : chapeau en « : » et cartes vides | **fait** | Phrase de source finissant sur « : » close par un point (`clore`, générique). « Dans le détail » ne garde que les sous-matières à texte propre : 1 carte, les 2 cartes vides en Title Case ont disparu. |
| 8 | F2 | Portraits de tailles différentes ; colonne vide à l'accueil | **fait** | Cadre carré uniforme, 240×240 pour les 5 fiches à 1440, `object-fit: cover`. Grille avocats `15rem 1fr`. Accueil : adresse et horaires passés sous la photo (`.cabinet`, 2 rangées). À 1440, colonne gauche 244→586 et colonne droite 244→657 : les deux colonnes sont équilibrées. |
| 9 | F2 | Matières « Comment le cabinet intervient » sur 4 colonnes | **fait** | `colonnes--deux services` : 2 colonnes, texte et listes à 17 px (`services-d.png`). |
| 10 | F2 | Nav mobile coupée | **vérifié, rien à faire** | Les 5 liens tiennent sur une ligne : bord droit à 344 px pour 360 et à 374 px pour 390, aucun lien coupé dans la version actuelle. |
| 11-15 | F3 | Survols en couleur seule, « 5001 », RDV, 404, « 10 € » | non faits | Aucune ne tient en une ligne sans toucher au système. À reprendre si la passe 2 les remonte. |

## Mesures après passe
- Débordement horizontal : 0 à 360 et à 390 (accueil, avocats).
- Hauteur de la page avocats à 390 : 8 331 px. Pas de mesure de référence avant la passe ; le parcours en liste et les portraits carrés (60 vw au plus) ajoutent du contenu affiché.
- Panneau ouvert au clic (Wavre) : tampon inversé et filet tracé, fiche nette (`panneau-d.png`).

## Fichiers touchés
`src/pages/avocats.astro`, `src/pages/index.astro`, `src/pages/matieres/index.astro`, `src/pages/matieres/[id].astro`,
`src/components/{TamponG,Tampon,Carte,Panneaux}.astro`, `src/lib/interactions-carte.ts` (un lien d'une fiche ne
reprend plus le rôle de déclencheur), `src/layouts/Base.astro` (filtre), `src/styles/base.css`, `src/data/site.ts`
(décalages Wavre/Bruxelles, accord « compétent »).
