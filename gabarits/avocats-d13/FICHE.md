# Fiche · avocats-d13 « Lamelles des matières »

## Pour qui
Cabinet d'avocats (associés ou association) avec plusieurs matières nettes (idéalement 6 à 10), pour particuliers et entreprises. Gamme : sur mesure. Parcours : reconnaître sa situation sur une affiche, lire la matière ou prendre rendez-vous (pastille permanente).

## Sections et pages
- Accueil : panneau trivision (une affiche par matière, sommaire en pied), situations publiées, équipe (vitrine), honoraires, contact.
- Matières (9 pages), avocats, honoraires, mémos, contact, rendez-vous, mentions, 404.

## Composants
Affiche, panneau à lamelles (signature ; 24 lamelles en bureau, 8 au téléphone ; affiches à la suite en mouvement réduit), Équipe (portraits détourés ou initiales), Honoraires, Header, pastille Rendez-vous, pied de page KYW.

## Données exigées
Matières avec intitulé court et situation-type (`affiches`), textes par matière, avocats (photo détourable facultative, parcours), honoraires, coordonnées, horaires, liste de mémos. Fichier : `src/data/site.ts`.

## Limites
- Avec moins de 5 matières le panneau perd son intérêt ; au-delà de 10 le sommaire ne tient plus en bureau.
- Les intitulés longs font grandir les affiches : vérifier à 390 px.
- Portraits détourés à produire par client (les photos sur fond sombre demandent une retouche manuelle).
