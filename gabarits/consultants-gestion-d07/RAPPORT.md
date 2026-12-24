# Rapport · consultants-gestion-d07

Concept : le dirigeant choisit sa situation, la bande de couleur s'ouvre et porte la suite jusqu'à la demande.

## Contrôle (phase 3, essai 1)
- `controle-gabarit` (`qa/controle-build.json`) : 15 pages, **0 FAIL, 11 WARN**.
- `capture-gabarit` (`qa/captures/`) : 15 pages, 600 captures, 0 erreur (captures prises avant les retouches
  ci-dessous, qui sont vérifiées par mesure ciblée et contrôle complet).

## Corrigé après lecture des planches
- 1024-1279 : le nom « Closing » était tronqué et « Études de cas » passait sur deux lignes ; le téléphone devient
  « Appeler » sur cette plage et les liens ne se coupent plus (mesuré à 1024, 1100, 1279, 1280, 1440).
- 390 et 360 : le troisième associé s'étirait sur toute la largeur ; grille de deux colonnes sous 600 px.
- 404 : une phrase ajoutée.

## WARN justifiés
- `phrases-copiees-accueil` (11) : questions des expertises, reprises mot pour mot en h1 des fiches et dans
  `/expertises` (voulu par le cahier), et notes du formulaire et mention RGPD du socle, présentes aussi à l'accueil.

## Leçons structurelles
- `Portrait.astro` pose une `max-width` en style en ligne : une règle CSS de largeur sur `.portraits > *` est ignorée ;
  passer par une grille.
