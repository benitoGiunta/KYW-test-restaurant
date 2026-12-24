# Révision 1 : entreprise-generale-d11-carnet-de-chantier (corrections de JURY-1.md)

22/12/2026. Corrections faites dans le système du gabarit (Martian Mono / Plex Sans, papier, rouge repère, verbe
« annoter ») : la direction ne change pas, la signature (repère qui se pose) est renforcée en composition, échelle et
mouvement. Vérification ciblée : build `scripts/q.sh d11-rev1-build`, captures Playwright sur `dist/` servi
(port 4537 ; journaux `.logs/d11-rev1-cap.log`, `.logs/d11-rev1-cap2.log` ; images
`/tmp/claude-0/s/467410499116/scratchpad/rev1-*.png`, `rev1b-*.png`), mesures DOM, `grep` sur le HTML construit.
0 erreur console, 0 débordement (1440 et 390).

| # | Correction | État | Preuve |
|---|---|---|---|
| 1 | F1 design : titre en ligne d'affiche, titres d'album en chapitres | fait | Couverture : `.couverture__tete` sur toute la largeur au-dessus de la planche 00, nom en capitales mono 600, `clamp(2.5rem, 0.4rem + 11vw, 12rem)` → 164,8 px à 1440 (contre ~70 px), un mot par ligne (`width: min-content`), boîte 1223 × 333 px (rev1b-d-hero). Intertitres d'album `clamp(2rem, …, 5.25rem)` (« Annexes », « Salles de bain » : rev1-d-annexes, rev1b-d-abords) ; h1 des albums jusqu'à 7,5rem (rev1-d-neuf). |
| 2 | F1 design : rythme des planches | fait | Accueil : par album une planche maîtresse pleine colonne (`planche--maitresse`, 6) puis une rangée de 2 ou 3 vignettes (`selectionAccueil` élargie : 3 à 4 planches par album ; rangée de 3 pour Transformations et Abords) (rev1b-d-abords). Album : alternance maîtresse (paysage) / paire décalée de 10u (`[slug].astro`, regroupement par orientation ; 6 paires sur `abords`) (rev1-d-neuf-2). Mobile : rangée de 3 = 1 pleine + 2, paires empilées sous 600 px (rev1b-m-transfo). |
| 3 | F1 créativité : le repère bouge | fait (en partie déjà là) | Le tracé à l'entrée existait déjà (`repere.ts`, captures en cours de tracé : rev1-d-neuf-2, Pl. 03 non encore tracée) ; la capture du jury le voyait fini. Ajouts : zoom au survol sur la zone cadrée (`.planche__zoom`, origine = centre du cadre, `matrix(1.07…)` mesuré, coupé en reduced motion) ; transition : le repère de la planche cliquée s'agrandit jusqu'au cadre de la fenêtre (`motion/setup.ts`, capture à 280 ms : rev1-d-transition, cadre entre la planche Pl. 04 et la fenêtre) ; reduced motion : fondu du moteur inchangé. |
| 4 | F2 design : bandes blanches et filigrane | fait | 26 photos sans logo client (paysage : rognées à droite, portrait : en bas, marge 40 px) et 4 sans bandes blanches (transformation-01/02/03, exterieur-06), `-960` régénérées, `dimensions` et 26 cadres recalculés dans `site.ts` (cadres gardés à 1 % des bords). Contrôle : plus aucun coin vert hors herbe, plus aucune bande (script de détection : 0 ligne). Pl. 30 sans bande (rev1b-d-abords), Pl. 17 sans bande ni logo (rev1b-m-transfo). |
| 5 | F2 design : champ fichier natif | fait | Input masqué accessible + `label.btn` « Joindre des photos » (mono, contour noir, focus reporté sur le bouton) + état en français « Aucune photo choisie » / « N photos choisies » (`aria-live`) (rev1-d-devis, rev1b-m-devis). |
| 6 | F2 usabilité : en-tête mobile sur deux lignes | fait | Une ligne : nom court (« Depasse », nom complet en `aria-label`), « Devis » en tête de nav, liens qui défilent avec fondu au bord ; hauteur mesurée 61 px (contre ~140), bouton Devis visible à x = 158 px, 0 débordement (rev1b-m-hero). |
| 7 | F2 usabilité : survol des CTA et liens | fait | CTA : repère à quatre poignées qui se resserre (::before/::after), bouton plein → rouge `rgb(194, 53, 43)` mesuré, bouton filet → texte et contour rouges (rev1-h-cta). Liens en ligne et téléphone : soulignement rouge tracé de gauche à droite par-dessus le filet (`background-size` 0 → 100 % 2px mesuré, couleur rouge). |
| 8 | F2 contenu : méthode et zone | fait | Planche « Méthode » en 5 étapes (données `site.methode` : Visite, Devis, Préparation, Chantier, Réception), sans durée, étapes non sourcées marquées « (illustratif) » et note « Déroulé indicatif … sans délais », sur l'accueil et la page Devis (rev1b-d-methode). Zone de travail (`Zone.astro`) sur l'accueil (bloc devis) et la page Devis. |
| 9 | F3 contenu : « Repère » redit la légende | fait | Ligne masquée quand la légende contient le repère (`Planche.astro`) : 1 seule ligne « Repère » restante sur `albums/neuf` (8 avant). Masquée aussi dans les vignettes de l'accueil. |
| 10 | F3 design : pied « Bureau », marge du cadre du titre | fait | `.horaires dt, dd { font: inherit }` (rev1-d-pied) ; cadre du titre : padding en em (0,1 / 0,12 / 0,08 em) et retrait gauche égal au padding (rev1b-d-hero). |

## Fichiers touchés
`src/components/{Planche,Header,DevisForm,Methode,Zone}.astro`, `src/pages/{index,devis}.astro`,
`src/pages/albums/{index,[slug]}.astro`, `src/motion/setup.ts`, `src/styles/base.css`, `src/data/site.ts`
(dimensions, cadres, sélection d'accueil), `public/photos/` (26 photos et leurs `-960`), `DESIGN.md`, `ETAT.md`.

## Points à surveiller (jury 2)
- transformation-01 et -03 ne font plus que 677 px de large après retrait des bandes et du logo (rendu en vignette
  ou en planche haute : net à 1×, limite en 2×).
- Le titre de couverture met un mot par ligne : un nom de plus de deux mots ferait une affiche haute.
- Le tracé d'entrée n'est visible que pendant la première seconde de chaque planche : une capture prise après reste
  « au repos » (pas de mouvement au repos par choix de direction).
