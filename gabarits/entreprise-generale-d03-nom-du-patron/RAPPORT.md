# Rapport · d03 « Nom du patron »

Concept : une petite entreprise, c'est une personne identifiable ; le site la montre comme le cartouche d'un plan qu'on déplie.

## QA (phase 3)
- Build : 13 pages. Audit : 0 FAIL, 4 WARN (robots et sitemap cherchés à la racine de l'origine, phrases répétées voulues).
- Console : aucune erreur sur les pages existantes. Débordement : aucun à 390, 820, 900, 1024, 1280 et 1440 px.
- axe : aucune violation sur la fiche chantier et la 404 du gabarit (accueil : aucune à la capture initiale). La violation de la QA de build venait de la 404 racine de `dist/`, pas du gabarit.
- LCP mobile : fiche chantier 2724 ms puis 1852 ms (première planche en chargement prioritaire) ; accueil 1468 ms (capture initiale) ; CLS 0.
- Clavier : aucun focus invisible ni bloqué. Double clic pendant le pliage : arrive sur la dernière cible, rideau refermé proprement.
- Corrections : bordures blanches de 3 photos rognées, flèche du devis qui passait à la ligne à 1280 px, meta description des services raccourcie.
- Accueil en reduced motion : 3 éléments masqués comptés par la capture, attribués au cartouche réduit masqué en haut de l'accueil desktop (non vérifié élément par élément).

## Placeholders
Titres et descriptions des 7 chantiers (marqués « exemple »), étapes 1, 3 et 5 de la méthode, aide TVA.

## Manque
- Confirmation par le client des titres de chantiers et des paires avant/après ; accord sur l'usage des photos (certaines portent un filigrane).
- Communes, années et surfaces des chantiers.

## Leçons structurelles
- Les photos reprises d'un site client peuvent porter des bandes blanches incrustées : les rogner à l'import et recalculer `dimensions`.
- La 404 d'un gabarit se contrôle via `<base>/404`.
