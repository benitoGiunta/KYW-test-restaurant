# RAPPORT · strepenne-avocat · portfolio (avocat-v3)

Gabarit d14 (fourche à deux voies : impôts directs / impôts indirects). Choix et matrice : `DESIGN.md`.

## Pages
Accueil, Matières, Cabinet, Contact (rendez-vous), Mentions, 404.

## Retiré ou réduit faute de matière
Biographie, formation, date de serment, portrait, photos de lieu, textes propres au cabinet par matière, FAQ,
publications, horaires, premier rendez-vous détaillé, aide juridique, assureur RC. Honoraires : paragraphe général de
la déontologie § 5 sur la page Contact, sans montant.

## QA (phase 3)
- Build OK (6 pages). Planches de l'agent captures lues (accueil, Matières) : 0 erreur console, 0 requête en échec,
  0 violation axe, 0 débordement, CLS 0, LCP mobile 1,1 s (mesures d'avant les corrections ci-dessous).
- Cabinet, Contact, Mentions, 404 capturées à 390 et 1440 ; 320, 390, 1024 et 1440 sans débordement, téléphone et
  adresse au premier écran, aucun texte sous 17 px (Contact non remesurée après correction : page non touchée).
- Corrigé : au téléphone, la route des pages sans jalons (Cabinet, Mentions, 404) se réduisait à un petit carré ; elle
  est horizontale. Mentions : texte réaligné sur le titre, intertitres agrandis (1,5 rem).
- Contrôle métier : code de déontologie 200 et lié partout, 0 police tierce, protection des données présente, pied KYW
  à 17 px, aucun montant, aucune valeur fictive, aucun titre en question.
- ALERTE « préférentiel » (6 lignes) : justifiée, la fiche annuaire AVOCATS.BE de Me Strepenne emploie « matière
  préférentielle » (`donnees.json`, `matieres[].source`).
- Grep déontologie § 9 : aucune occurrence.
- Faux positifs : « focus invisible » sur les deux voies (le tracé change de contour au focus, vu par capture) ;
  « pas de robots.txt / sitemap » (présents dans `dist/strepenne-avocat/portfolio/`) ; titres répétés sur Matières
  (sommaire et liste) ; route absente des captures pleine page à 1440 (animation d'entrée rejouée, visible en fenêtre).

## Placeholders
Aucun. Seule mention illustrative : celle du pied KYW.

## Points ouverts (à vérifier par le cabinet, jamais affichés)
- Barreau : l'annuaire donne Barreau de Bruxelles (Francophone) avec une adresse à Ixelles (radiée d'office à la BCE) ;
  le site et le siège sont à Namur.
- Les secteurs d'activité du site ne sont pas recoupés par l'annuaire.
- La citation de la page Cabinet et de l'accueil est resserrée par rapport au site (« expertise » retiré).
