# ETAT · consultants-gestion-d06

## Phase 1 (structure, contenu, voix) : FAITE le 2026-12-24
- 15 pages, build OK, `controle-gabarit` 0 FAIL, 7 WARN page-pauvre (contenu publié limité, sans remplissage).
- Mesures 1440×900 : h1 72 px, chiffres 53 px, 2 rangées finissent à 898 px, cases 200×267, pas de débordement à 390.
- 5 titres de méthode présents sur /cabinet (grep). `motion` = M2 dans fiche.json.

## Phase 2 (signature, art direction, mouvement) : FAITE le 2026-12-24
- `src/motion/signature.ts` (chargé par `motion/gsap.ts` pour `data-motion="signature"` sur `[data-mosaique]`).
  Bureau (≥ 1024 × 880) : `html.signature` → scène `.scene` sticky top 0, 100vh, padding-top = en-tête, section en
  margin-top négatif (aucun saut au premier écran) et piste `::after` 110 vh. 0 % mosaïque ; 50 % case 28 en 2 × 2
  laiton (chiffre 64 px < h1 72), autres cases à 0,4 ; 100 % portraits recomposés sur 2 rangées + bande laiton des 5
  chiffres en rangée 3 (P10 en colonne 6). `.bilan` masqué sous `html.signature` (doublon). Plan calculé depuis la
  grille (générique : action gardée en place, chiffres sur la dernière rangée, portraits dans l'ordre ; sinon pas de signature).
  Tactile (< 1024) : la case 28 passe sur deux colonnes (laiton) au passage (Flip, `top 80%` → `center 45%`), sans épinglage.
- Case « operations » déplacée avant P4 dans le DOM (colonne 1 sous 640 px : s'élargit sans changer de rangée).
  Laiton au repos par `[data-chiffre='bureaux']` (plus `nth-child(4n)`, qui collait la 28 à la case d'action).
- Entrées `data-motion` (monte) sur familles, cas, bureaux. Survol portraits : légende par clip-path (existant) + image
  `scale 1.04`. Mouvement au repos : aucun (décision, DESIGN.md).
- Preuves : capture-gabarit accueil (pin1 110 vh à 1440 et 1024, états 0/50/100 nets ; réduit : mosaïque puis bande,
  tout visible), capture ciblée 1440/390 sans erreur console, `controle-gabarit --pages /` 0 FAIL 0 WARN. Build OK.

## Phase 2b (pages intérieures) : FAITE le 2026-12-24
- Variantes de la mosaïque (aucun héros repris) : /expertises = huit cases-expertises + deux cases laiton (15 cessions,
  4 levées de fonds au registre), sans trou à 1440 ; fiche = bandeau de cases (résumé laiton, déroulé, cas liés,
  opérations) ; /etudes-de-cas = neuf cases dépliables (pleine largeur ouvertes) + registre ; /cabinet = mosaïque des
  onze dépliée (parcours) ; /contact = formulaire V1 en case large + case laiton (phrase en `case__appel`, appel en
  tête, renvoi proposition en bas) + sept cases bureaux ; /proposition = V2 + case d'avertissement ; 404 = case vide
  (pointillés) parmi les liens + action principale « Demander une proposition » et appel.
- Ajouts 2b : question du dirigeant (`problemes[0]`, quand elle diffère du résumé) en chapeau de fiche et en ligne
  discrète des cases de /expertises ; contexte publié des cas liés affiché sur les fiches qui ont ≤ 3 cas
  (acquisition, levée de fonds) ; action principale sur la 404.
- Premier bloc (`main > :first-child`, mouvement réduit), 1440 / 390 : accueil 288 / 223 + mosaïque jusqu'à 898 px
  (premier écran plein) ; /expertises 287 / 216 ; fiche (levée) 236 / 148 ; /etudes-de-cas 287 / 216 ;
  /cabinet 463 / 531 ; /contact 319 / 310 ; /proposition 287 / 282 ; 404 276 / 207. Aucune page intérieure ne porte
  la mosaïque-héros ni la scène épinglée.
- Mots visibles (controle-gabarit) : / 293 · /expertises 319 · cession 739 · acquisition 390 · levée de fonds 359 ·
  évaluation 254 · transmission familiale 248 · conseil financier stratégique 232 · montage 219 · reporting 217 ·
  /etudes-de-cas 1451 · /cabinet 1294 · /contact 203 · /proposition 213 · 404 35.
- Contrôle complet : 0 FAIL, 5 WARN page-pauvre (les cinq fiches peu documentées que le cahier garde courtes « sans
  remplissage » : aucune matière publiée de plus, `faq`, `livrables` vides dans les données). Pages retouchées
  recontrôlées après la dernière modification : 0 FAIL 0 WARN. Captures 1440/390 (capture-gabarit) sans erreur.

## Reste
- ~~Phase 2~~ faite (ci-dessus). Ancien plan : Accroches : `[data-mosaique]`, `.mo > .case--chiffre[data-chiffre="operations"]`,
  `[data-bande] > li[data-chiffre]` (mêmes id : fondation, bureaux, operations, fusacq, expertises).
  L'état actuel (mosaïque + bande l'une sous l'autre) est l'état de mouvement réduit : le garder sans JS.
  À 100 % : bande seule + mosaïque des portraits (masquer alors la bande statique ou y faire voler les cases).
  Mobile : case 28 sur 2 colonnes au passage, sans épinglage. Aucun `data-motion` posé pour l'instant.
- ~~Phase 2b~~ faite (ci-dessus). Les 5 WARN page-pauvre restent tant que le client ne publie pas plus de matière par expertise.
- ~~Phase 3~~ faite (ci-dessous).

## Pièges
- `.case--action` est un `li` avec un lien `.case__lien` (styles dans index.astro) ; `order: -1` sous 640 px.
- Sous 640 px, `.mo` est en rangées auto avec `aspect-ratio: 3/4` par case (la case d'action reste courte).
- Ligne 1-2 de la mosaïque calée sur `.ouverture { min-height }` (≥ 1200 px de large et ≥ 820 de haut) : revérifier après l'épinglage.
- Personne.astro a reçu les props `alt` et `prioritaire`.
- La signature ne s'active pas sous 880 px de haut (scène de 873 px à 1440) : mosaïque et bande statiques, voulu.
- Ne pas remettre de `transform` CSS sur `.case` (GSAP pose x/y/width/height sur les cases au bureau).

## Phase 3 (QA, essai 1, étape build) : FAITE le 2026-12-24
- Build OK ; `controle-gabarit` 15 pages, 0 FAIL, 5 WARN page-pauvre (`qa/controle-build.json`).
- `capture-gabarit` 0 erreur (`qa/captures/`), planches accueil et pages intérieures relues, aucune correction.
- `apercu.png` (1440×900, haut de l'accueil), `FICHE.md`, `RAPPORT.md` écrits. Rien n'est commité.
