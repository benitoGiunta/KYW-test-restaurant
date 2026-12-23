# Rapport QA avocats-d15

Concept : le nom du cabinet est fait de ses propres questions, qui se détachent pour devenir la mosaïque.

## QA
- Audit : 0 FAIL, 41 WARN (surtout des phrases répétées entre la liste des situations et le détail des matières, texte du cabinet ; robots.txt et sitemap attendus à la racine).
- Mesures avant corrections (QA-build.md) : 0 erreur console, pas de débordement, CLS <= 0,018, LCP mobile 1,4 s à l'accueil. La violation axe signalée porte sur la 404 racine du portfolio, pas sur le gabarit.
- Corrigé : horaires sans tiret ; descriptions et titres trop longs ; liens du pied de page agrandis ; titres coupés dans les pavés de la 404 (mesure réelle par `noms.ts`). Vérifié par captures ciblées ; shoot complet, axe et LCP non remesurés après corrections.

## Placeholders
Étapes et documents du rendez-vous (marqués « exemple »). Portraits de Me Colot et Me Pierard remplacés par leur initiale.

## Manque
Coût du premier rendez-vous, forfaits, provision, aide juridique, RC professionnelle ; droits des portraits à confirmer.

## Restes connus
- Navigation mobile à défilement horizontal (dernier lien coupé à 390 px).
- Défilement mobile de l'accueil à 35 images par seconde en mesure bridée.
- 404 mobile : lettres sans titres, empilées sur plusieurs rangs.

## Leçons structurelles
- Un pavage estimé au build coupe les titres sur toute page qui ne charge pas la mesure du navigateur.
- `engine.css` doit rester importé, sinon le lien d'évitement et le rideau sont sans style.
