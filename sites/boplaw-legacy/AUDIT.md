# Audit Hallmark · Boplaw Avocats · 24/12/2026

**Source** : boplaw.be (Drupal), copie `.hallmark/site-actuel/index.html`, captures `data/avocats/boplaw/site-actuel/`. Genre inféré : modern-minimal (sans-serif, aplats bleu et blanc, cabinet sobre). Détail sloplint `--before` (statique, sans rendu) : `.hallmark/before.txt`.

## Lecture en quatre lignes
1. But : joindre le cabinet et trouver l'avocat ; action unique : prendre rendez-vous.
2. À garder : logo à coupe horizontale bleu et blanc, bleu #004175, photo de groupe et portraits, une page par matière, fiches datées, tarifs publiés.
3. Se lit générique : carrousel de cartes, « défense de qualité », capitales, image de banque.
4. Cassé ou à retirer : « spécialisés », liens de développement, photos montrant des dossiers nominatifs, pas de mentions légales, formulaire sans mise en garde.

## Structure d'origine
Multi-pages : accueil, cabinet, avocats (4 fiches), compétences (10 pages), honoraires, contact, cookies, confidentialité. Nav : logo à gauche, liens à droite, téléphone. Hero : photo plein écran en montage noir et blanc avec le nom incrusté, carrousel. Pied : quatre colonnes noires. Mobile : bouton téléphone et burger.

## Findings
- Floor : 19 (demi-cadratin), 26a (aucun focus visible), 33 (svg sans nom), 34 (pas d'overflow-x: clip), 48 (couleur en ligne), 63 (flèche collée).
- Reflex : 26b (états absents).
- Finish : F1 (apostrophes droites), F23 (pas de meta description), 49 (libellé long), 19 (« All rights reserved »).
- Jugées : 54 capitales en titre ; 58 bloc de texte dense ; 69 adresse répétée ; 83 image de banque.

## Axes (coût croissant)
Copie et déontologie ; états et focus ; hero lisible avec titre réel ; système de tokens et composition (full).
