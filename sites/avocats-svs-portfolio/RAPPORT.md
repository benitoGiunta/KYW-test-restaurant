# RAPPORT · avocats-svs portfolio (avocat v1, 23/12/2026)

Gabarit avocats-d13 (choix et matrice : DESIGN.md). 14 pages, sortie `dist/avocats-svs/portfolio/`.

## QA (phase 3)
- Captures et audit : QA-build.md (accueil, avocats), puis captures ciblées 1440 et 390 en mouvement réduit (accueil, une matière, honoraires, rendez-vous, contact, mentions, 404).
- Corrigé : préchargement des polices pointant vers d'autres fichiers que les @font-face (CLS mobile de l'accueil 0,188 ; aucun décalage > 0,005 après correction, réseau et processeur bridés) ; mention du pied KYW à 4,5:1 ; survol du sigle ; intertitres collés sur Mentions.
- Build OK. Audit : 0 FAIL, 6 WARN (phrases répétées des affiches et de l'adresse ; robots.txt et sitemap non trouvés à la racine de QA).
- Débordement horizontal, h1 unique, pied KYW, noindex : aucun écart sur les pages capturées ; aucune erreur console.
- La « 404 » de QA-build.md (contraste, lien de 20 px) est la page générique de la racine servie par serve.mjs, pas celle du site.
- axe : 2 avis modérés hérités du gabarit, non corrigés (`landmark-no-duplicate-contentinfo` avec le pied KYW, `region`).

## Placeholders
Aucun. Aucun contenu illustratif hors la mention du pied KYW.

## Contrôle déontologique
Grep sur dist : « spécialiste » seulement (titre de Me Versailles, sourcé annuaire). Formulaire sans envoi, avec mise en garde. Aucun montant, avis ni chiffre de résultat.

## Retiré ou non trouvé
- Publications, questions, témoignages, tarifs chiffrés : aucune matière.
- Portraits : initiales (PV, AC, MW). Aucune photo.
- Numéro 0841 et compte de tiers non affichés.

## Points ouverts / hypothèses
- Barreau « Namur-Dinant » (annuaire) ; accords « Avocate » d'après les prénoms.
- Textes de matière : information générale, à faire relire par le cabinet.
- Publication non faite par cette session.
