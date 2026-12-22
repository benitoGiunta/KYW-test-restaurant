# ANTISLOP.md · yayami · awwwards

antislop active: during (session override : consigne R&D de la session mère). Skills : antislop 4.1.4 (39f240b) + ui, copywriting, human, layoutmobile ; frontend-design (c82f95b) ; avoid-ai-writing-fr 1.0.0 (1dac06d).
Design Read : voir DESIGN.md (ENERGY 3 / RHYTHM 3 / MOTION 2). Impeccable 4.13.20 : 1 signalement avant (bounce-easing), 0 après.

## Changements
- Easing à rebond `cubic-bezier(.34, 1.56, .64, 1)` du petit sceau de la carte remplacé par un ease-out-quint.
- Section « riz » : crème `#efe9df` et encre brun-noir remplacées par un blanc neutre `#f2f2ef` et du noir pur (cliché crème + serif + rouge de frontend-design) ; muted et filets ajustés (6,69:1).
- Titres du pied en capitales espacées passés en casse de phrase.
- Cascades d'apparition retirées sur les deux cellules de la paire et les sept codes postaux : un seul moment orchestré (sceau + titres).
- 3 textes réécrits : phrase-aphorisme « la maison aussi va par paires », chute de la 404, méta-description de « La maison » qui annonçait un contenu absent de la page.

## Delivery Gate (rapport complet)
### Bloc 1 · Hard Gate
- R-02 PASS : aucun « — » rendu (4 pages). R-03 PASS : 390 px sans débordement (4 pages). R-17, R-18, R-36, R-38 PASS : prix, codes et horaires du dossier ; aucun avis.
- R-23 PASS : logo et photos du client. R-24 PASS : 11 liens internes, 0 cassé. R-25 PASS : riz 6,69:1 (muted), 6,39:1 (rouge), 18,7:1 (encre).
- R-26 PASS : `tel:`, commande en ligne, pages ; menu mobile ouvre/ferme. R-27 PASS (sans objet). R-28 PASS (pas de FAQ).
- R-32 PASS : `:focus-visible` coloré par contexte, en-tête qui revient au focus. R-33 PASS : modifications en source. R-34 PASS (thème unique).
- R-35 PASS : build OK, Chromium desktop 1440 et mobile 390, 0 erreur console, liens vérifiés. R-37 PASS : DESIGN.md. R-39 PASS : landmarks, H1 unique, mouvement réduit respecté. R-40 PASS : héros `fetchpriority="high"`, images dimensionnées.
### Bloc 2 · Purpose-Gate
- R-01 PASS : seul dégradé, le voile noir sous l'en-tête fixe (lisibilité sur les photos). R-04 PASS (aucune icône). R-06 PASS : mincho pour le sujet japonais ; plus de libellé espacé.
- R-07, R-08, R-10, R-12, R-13, R-22 PASS : ni grille, ni flèche, ni flou, ni ombre, ni lueur, ni illustration.
- R-09 PASS : le sceau est un prix réel, pas une capsule. R-14 PASS : menus en bande défilante, deux avec photo, deux sans. R-19 PASS : easing sans rebond, cascades réduites.
### Bloc 3 · Liveliness
- Dials 3/3/2 déclarés et tenus (poster, paire sur fond clair, index + photos décalées, bande, données). Focal : nigiri + sceau. Accent : rouge du logo. Motif : la paire. Design Read : oui.
### Bloc 4 · Craftsmanship & Quality Locks
- C-1 à C-5 PASS ; R-05 PASS ; R-11 PASS (rayon 0, disques réservés au sceau) ; R-15 PASS ; R-16 PASS ; R-20 PASS ; R-21 PASS (noir des photos de studio) ; R-29 PASS ; R-30 PASS ; R-31 PASS.
- Gros chiffre + petit libellé (−10 %, 30 €) conservé : faits réels qui portent le concept de la paire.

**Résultat : PASS**
