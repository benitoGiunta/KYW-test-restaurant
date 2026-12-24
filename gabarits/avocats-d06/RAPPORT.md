# Rapport · gabarit avocats d06

Concept : le site est le dossier du client, annoté au stylo bleu en marge sur des données publiées.

## QA (phase 3)
- Audit `audit.mjs` : 0 FAIL, 57 WARN (phrases du dossier reprises sur plusieurs vues, pas de sitemap ni robots.txt à la racine du gabarit).
- Captures (accueil, matières, 404) : 0 erreur console, pas de débordement, CLS <= 0,026, LCP mobile <= 1,54 s.
- Contrôle ciblé sur 14 routes à 390 px : aucun débordement, aucun saut de niveau de titre, titres <= 70 signes, 0 erreur console.
- Survol de la navigation (trait bleu) et champ actif de la fiche vérifiés par capture.
- La violation axe de contraste relevée sur la « 404 » vient de la page 404 générique servie à la racine de `dist/`, pas du gabarit.

## Corrections de la phase 3
Titre `h2` sur les fiches matière, titres et descriptions bornés (70 et 160 signes), heures « à » au lieu d'un tiret, `favicon.svg` et `og.jpg` propres au gabarit, `apercu.png`.

## Placeholders
Liste complète : export `placeholders` de `src/data/site.ts`. Affichés avec la pastille « exemple » : déroulé du premier rendez-vous et pièces à apporter. Autres champs inconnus : e-mails et langues des avocats, inscriptions et publications manquantes, assurance RC professionnelle, premier rendez-vous (coût, durée), provision, aide juridique, accès (parking, PMR, transports), avis.

## Ce qui manque
Portraits de Me Colot et Me Pierard, réponses du cabinet sur les champs ci-dessus, branchement du formulaire.

## Leçons structurelles
- Vérifier la hiérarchie des titres quand un composant de § produit des sous-titres sans `h2`.
- Borner titre et description dans la mise en page de base, les données client étant longues.
