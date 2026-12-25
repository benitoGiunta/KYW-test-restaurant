Anti-slop : avant 3/1 → après 3/1 (Impeccable 4.13.20)

# Correction 1 · strepenne-avocat · legacy (25/12/2026)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| P1 | contenu (mineur) | corrige | `index.astro`, `page.css` : la phrase de présentation, raccourcie par rapport à la source (« expertise » retiré), n'est plus un `<blockquote>` mais un bloc de texte de même style | build passé ; capture locale `.shots-a4-apres-strepenne-avocat-legacy/accueil/planche.png` (desktop et mobile, rendu inchangé ; supprimée ensuite) |

## Contrôles sans correction
- Structure de 2 pages (accueil, mentions) : voulue (DESIGN.md « conservée : une page » ; le site actuel est une page d'attente).
- Contrôle métier : seule ALERTE « préférentiel », non avérée (« Matière préférentielle : » sur la fiche annuaire de Laurent Strepenne, relue en REVUE-1 et REVUE-2). Lien du code en 200.
- Scan brouillon : 0. Impeccable : `overused-font` Montserrat, police du cabinet, gardée (ANTISLOP.md).
- Mesure à 320 à 1440 sur les 3 routes : 0 débordement, 0 texte sous 17 px, téléphone et adresse au premier écran, 0 erreur console. Les signalements de « focus masqué » sur les Mentions visent des liens sur deux lignes (point central hors du texte), pas l'en-tête : faux positifs.

## a_verifier
- Barreau de Bruxelles (Francophone) et adresse bruxelloise à l'annuaire ; site et siège BCE à Namur.
- Unité d'établissement d'Ixelles « radiée d'office » à la BCE.
- Secteurs d'activité du site non recoupés par les matières de l'annuaire.
- Retrait du mot « expertise » dans la phrase de présentation : à confirmer par le cabinet.
