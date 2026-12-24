# ANTISLOP · gilson-avocat · legacy (avocat v2, 24/12/2026)

## Mesures (Impeccable 4.13.20, dist/gilson-avocat/legacy/)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| Avant | 18 | 18 | 0 | 1 |
| Après | 18 | 18 | 0 | 1 |

Boucles (`ticker`, `repeat: -1`, `wrap(`, `setInterval`, `@keyframes`) : aucune. Flèches, capitales espacées, surtitres : aucun.

## Changements
- Texte : chapô d'accueil précédé de « Au téléphone, » (la source lie l'orientation à l'appel : `site-actuel/textes`, F3-5).
- Texte : intertitre générique « Liste » des deux pages de conférences devenu « Conférences » (F3-1).
- Texte : « Au cabinet, l’acceptent » devenu « Ces avocats du cabinet l’acceptent » (page Contact).
- UI : point médian séparateur des pages de listes remplacé par un rang en flex (`.retours`, F3-8).
- Typographie : espace insécable avant « ; » entre les cabinets secondaires des fiches (F3-3).
- Qualité : mention du pied KYW de 12 px à 17 px par surcharge dans `page.css` (F3-9) ; paquet inchangé.
- Faux contenu : aucun trouvé. Questions à une personne en difficulté, notes de travail, montants : aucun.

## Gardé
- `cream-palette` (18, un par page) : papier oklch(97% 0.007 86) de la palette protégée (DESIGN.md § Système).
- Textes repris du cabinet (principes, biographies, listes de publications) : voix conservée.
- Lignes « §9 » du contrôle métier : titres de publications, diplôme et matière de sécurité sociale.

## Contrôles
- Contrôle métier : aucune ALERTE ; liens avocats.be en 200.
- Accueil, contact, fiche, conférences à 1440, 390, 320 : aucun débordement, pied à 17 px, numéro au premier écran.
- `og.jpg` inchangé (il ne reprend pas les textes modifiés).
