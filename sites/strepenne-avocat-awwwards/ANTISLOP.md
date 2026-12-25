# Anti-slop · strepenne-avocat · awwwards (25/12/2026, avocat-v3)

## Mesure Impeccable 4.13.20 (`--no-config`)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 6 | 0 | 6 | 2 |
| après | 0 | 0 | 0 | 0 |

## Textes réécrits
| fichier | avant (mot pour mot) | après |
|---|---|---|
| src/pages/index.astro | Deux côtés de l’impôt | Impôts |
| src/pages/matieres.astro | Les matières préférentielles de Me Laurent Strepenne, avec pour chacune un repère général. | Les matières préférentielles de Me Laurent Strepenne. |
| src/pages/index.astro (title et og:title, via Base.astro) | Avocat fiscaliste à Namur \| Laurent Strepenne, avocat fiscaliste | Laurent Strepenne, avocat fiscaliste à Namur |

Typographie seule : espace insécable avant « ; » dans la mise en garde (rendez-vous.astro).

## UI et qualité
- Vrai défaut : au survol et au focus, « Prendre rendez-vous » du pied sombre devenait orange sur gris clair (2,0:1).
  La règle des liens du pied exclut maintenant `.bouton` ; survol mesuré à 1440 et 390 : encre sur gris clair.
- Interlignage porté à 1,3 : index des matières (1,15), secteurs et grande adresse (1,25).
- Sans JavaScript sous 40rem, le bouton « Menu » inopérant est masqué.
- Boucles : aucune boucle de mouvement (ticker = Lenis et loader non appelé par le concept) ; ni flèche, capitales espacées ni faux contenu.

## Gardés
- « Page hors d’équerre », équerre, slogan : signatures de DESIGN.md.
- « préférentiel » (contrôle métier) : terme de l'annuaire AVOCATS.BE pour cette personne ; aucune ALERTE nouvelle.
- « Sociétés, contrats, concurrence » : liste des matières de la section, pas une triade de style.

## Fichiers de src touchés
`layouts/Base.astro`, `pages/index.astro`, `pages/matieres.astro`, `pages/rendez-vous.astro`, `styles/site.css`.

Rebuild fait ; captures 1440 et 390 (accueil, Matières) : site inchangé d'aspect, aucun débordement. Non commité.
