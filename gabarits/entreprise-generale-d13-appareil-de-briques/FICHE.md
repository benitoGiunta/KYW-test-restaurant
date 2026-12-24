# Appareil de briques (d13) : FICHE

## Pour qui
- **Segments** : maçonnerie, gros œuvre, rénovation et extension avec beaucoup de photos de chantier ; l'argument est la matière (brique, pierre bleue, bois, pierre).
- **Gamme** : artisan ou petite entreprise avec patron sur chantier.
- **Parcours** : voir le mur des réalisations, ouvrir une brique en fiche, choisir une matière, demander un devis (un clic depuis chaque page) ou appeler.

## Sections
- Accueil : mur (nom, photos, briques de texte, devis, téléphone), échantillons de matières, services, entreprise et garanties, devis encadré de briques.
- Pages : `realisations` (mur filtrable, `?matiere=` et `?type=`), 7 fiches, `matieres`, `entreprise`, `devis` (`?type=<id service>`), `404` (brique manquante). 13 pages.

## Composants
- `lib/appareil.ts` : rangs alternés, demi-briques, remplissage ; un seul DOM (`only-d` / `only-m`).
- `motion/mur.ts` (le mur se monte, écartement au survol), `motion/transition.ts` (rideau de mortier, Flip brique vers fiche), `motion/sections.ts`.
- `Photo`, `Header`, `Footer`.

## Limites
- Sans une vingtaine de photos de chantier, le mur est pauvre.
- Les recadrages en 2:1 demandent un point focal par photo (`photosMur`) ; les portraits restent hors du mur.
- Formulaire `mailto:` sans serveur ; photos à joindre à la main.
- Défilement du mur complet en mobile autour de 40 images/s en capture logicielle.

## Données exigées
- Nom, adresse, téléphone, e-mail, TVA/BCE, horaires, zone.
- Services, matières travaillées avec une photo rapprochée par matière.
- 20 à 30 photos de chantier sans bordure incrustée, avec droits d'usage ; titre et type par réalisation.
- Équipe, engagements, garanties, étapes de la méthode.
