# Rapport · gabarit avocats d10

Concept : les neuf matières de Heger sont des panneaux empilés, chacun avec sa scène au trait ; au défilement, chaque panneau recouvre le précédent.

## QA (phase 3, 23/12/2026)
- Audit sur l'URL locale : 0 FAIL, 48 WARN, 26 pages parcourues ; page la plus lourde (`/avocats/`) ~153 Ko.
- Build initial (QA-build.md) : 0 erreur console, pas de débordement, CLS mobile 0,202 sur `/matieres/`, LCP mobile ≤ 1,0 s.
- Après correction, à 390 px (10 pages) : CLS 0, scrollWidth 390, un seul h1.
- Panneau 01 et bords visibles à 1440x900, 1280x800 et 1024x768 ; menu mobile et 404 vérifiés par capture.
- La violation axe (contraste 4,36) du rapport « 404 » vient d'une adresse hors du gabarit (racine de `dist/`), pas de sa page 404. Axe n'a pas été relancé sur cette dernière.

## Corrections
- L'index des matières était replié par script sur toutes les pages à 390 px (saut de mise en page, contenu caché sur `/matieres/`) : repli réservé à l'accueil (`<Index replie />`).
- Photos inutilisées supprimées de `public/photos/`.
- Méta-descriptions des fiches matière allongées.

## Placeholders
- Étapes et documents du premier rendez-vous (marqués « Exemple, à confirmer par le cabinet »).

## Ce qui manque
- Envoi réel du formulaire ; portraits absents (remplacés par des initiales) ; photos de lieu.
- Avertissements restants : demi-cadratins (plages d'heures, titres de mémos repris du cabinet), titres de mémos trop longs, phrases reprises entre pages.

## Leçons structurelles
- Un `details` rendu ouvert puis fermé par script déplace la page (CLS) : ne le replier que s'il est sous le premier écran.
- L'audit se lance sur l'URL servie avec sa base ; sur le dossier `dist/...`, il ne lit qu'une page et rend de faux FAIL.
