# ETAT · loco-lunch raw-skills · phase 2 (construction-2) · 30/12/2026

## Fait en phase 1 (rappel)
Direction « le mur de carreaux », DESIGN.md, PLAN-SECTIONS.md, 4 pages + 404, données depuis donnees.json, build et verifier-livraison.mjs (R19) OK. Détail : DIRECTION.md et DESIGN.md.

## Fait en phase 2
- Skills Emil Kowalski (emilkowalski/skills @ 3ee2f06) dans ~/.claude/skills ; timeline et courbes notées dans DESIGN.md § Mouvement.
- R10 :
  - entrée de l'accueil : les quatre carreaux se posent L, O, C, O (écarts décroissants), le h1 monte sans opacité, la photo du comptoir reste immobile (LCP) ; h1 des pages intérieures monte au chargement direct ;
  - révélation au défilement : rangées de carreaux, lexique, frise, mur des tarifs (IntersectionObserver, `src/scripts/mouvement.js`, état caché seulement sous `html.motion`) ;
  - signature : « Je le prends en Wrap / Sandwich / Salade » sur la carte (barre collante), le carreau du format choisi se retourne dans chaque tête de formule et le prix ressort sur chaque ligne ; masqué sans JS ;
  - carreaux de la scène : quart de tour au survol (pointeur fin) ;
  - transition de page entre documents (`@view-transition`, CSS seul) avec h1 partagé (`view-transition-name: titre`), 560 ms, sans superposition (vérifié image par image à 280 et 480 ms) ;
  - survols à 2 propriétés : 69 liens et boutons testés sur 4 pages, 0 écart (pied du restaurant compris, pied KYW intact).
- R16 : appel collant mobile (« Appeler avant 11 h » + numéro en taille normale), visible seulement quand aucun autre appel (bouton du main, numéro géant, pied) n'est à l'écran ; index de la carte suit la lecture (aria-current).
- R17 : 390×844 accueil : logo + carreaux, photo, h1 (347-475 px) et CTA (bas 537 px) dans le premier écran ; aucun h1 coupé au pli sur les 5 pages.
- R22 : scrollWidth = largeur à 390, 768, 1280, 1440 et après 390 → 800 → 390 (corrigé : prix des formules qui débordaient à 1280, barre « Je le prends en » à 390).
- R4/R18 : h1 accueil 92 px à 1440 ; h1 intérieurs à 132-140 px du haut.
- R19 : verifier-livraison.mjs OK (polices 38,9 Ko) ; R21 : 0 glyphe interdit dans dist.
- Build OK (`scripts/q.sh loco-lunch-raw-skills-build node scripts/build-site.mjs sites/loco-lunch-raw-skills`).

## Reste (phase 3)
- Captures complètes (agent captures) : vérifier en particulier la pose des carreaux dans les pleines pages, le mur des tarifs révélé, la frise (cases hors champ révélées au défilement horizontal).
- CONTROLE.md (tableau R1 à R22 avec preuves) et relecture R20 ; mesure R5 (naturalWidth en DPR 2) et R8.
- Vérifier sous reduced motion et sans JS (construits pour : tout visible, rien d'animé).
- Plan stylisé de la page infos (positions absolues) à relire à 768.

## Décisions et hypothèses
- Loco = restaurant de commande (réservation par téléphone avant 11 h) : CTA collant mobile justifié.
- Sous 480 px, le libellé « Je le prends en » passe en texte masqué (groupe toujours étiqueté) pour tenir la barre sur deux lignes.
- Pas d'Astro ClientRouter : transition entre documents native (Chromium) ; les autres navigateurs naviguent sans transition.
- Choreograph règle 1 : le mur des tarifs entre d'un bloc (sinon les joints noirs restent visibles avant la pose des cases).
