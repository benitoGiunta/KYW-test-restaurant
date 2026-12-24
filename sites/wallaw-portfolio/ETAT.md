# État · wallaw-portfolio · phase 3/3 (24/12/2026)

## Fait
- Phase 1 : gabarit avocats-d04 adapté (DESIGN.md), contenu dans `src/data/site.ts`, 7 pages + 404.
- Phase 2 : signature refaite (un seul interligne ouvert à la fois, `motion/empile.ts`), entrées des intertitres et
  portraits, menu (Échap, clic dehors, choix), ancres après transition et sur la même page (`motion/etats.ts`,
  `anchors` de Lenis retiré), états survol/focus/visé, formulaire (facultatif, message d’état, CRLF), adresse et
  téléphones en tête de chaque page intérieure.
- Build OK. Vérifié en navigateur : signature à 1024x660, 1280x720, 1440x900 (tout visible à 4 positions) ; 8 pages à
  320, 360, 390, 900, 1024, 1100, 1280 (aucun débordement, téléphone et adresse au premier écran) ; mouvement réduit et
  sans JS (rien de caché, bouton du formulaire désactivé sans JS) ; 0 erreur console. Contrôle métier : 0 ALERTE ;
  lignes « §9 » et grep légitimes (indépendance, « spécialisées » dans un diplôme, « garantie » de la charte, TVA 21 %).

## Phase 3 (QA) : terminée
- Pages intérieures capturées, 404 et espaces insécables corrigés, build final OK, audit 0 FAIL, contrôle métier 0 ALERTE. Voir RAPPORT.md.

## Reste
- Rien pour la construction. Revue à suivre ; publication par l’agent dédié.

## Décisions et hypothèses
- Charline Bothy et Alix Embrechts présentées « avocate » (mention « stagiaire » du site jugée périmée) ; lien actuel
  avec Wallaw à vérifier avant tout envoi. Barreau : Namur-Dinant (annuaire).
- Matières groupées en cinq familles (regroupement éditorial) ; libellés composés scindés quand la source ne prouve
  qu’une partie pour un avocat (successions / indivisions, droit judiciaire / saisies).
- Pourcentage sur l’enjeu : dit « seulement en complément d’honoraires de base » ; article « 459 » non repris.
- Fonctions de Céline Leblanc accordées au féminin (le site écrit au masculin).
- Aide juridique : d’après l’annuaire (pas Céline Leblanc).
- Photo de la toge et albums « Martine » écartés.
- `og.jpg` inchangé (le texte du premier écran n’a pas changé).
