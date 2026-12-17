# ETAT · bord-o-wepion · variante legacy · phase 3 terminée (17/12/2026)

## Fait
Phases 1 et 2 : audit, deal Solstice, 5 pages, nav popover, états, jour courant, reveal unique.
Phase 3 : sloplint --render sur 4 URL, 0 FAIL, 0 REFLEX ouvert (waivers 8, 59, 69, 77, 78 ; answered F6, F20) ; 34 et 50 portés par Base.astro et carte.astro ; `text-wrap: balance` ; annonce et « À emporter » aérées ; finish review en auto-notation ; ecailler, reservation, 404 contrôlées à 1440 et 375 (aucun débordement, nav sans chevauchement) ; build OK, noindex + KywFooter + mention sur les 5 pages ; DESIGN.md complété ; RAPPORT.md écrit.

## Reste
Rien de bloquant. À confirmer par le client : lien seat-flex, adresse n° 29 contre 27, deux groupes de boissons, texte de Semih.

## Pièges
- sloplint ne suit pas `@import` ; waiver en trois champs avec un mot commun au fichier.
- Le « 404 » des captures est la réponse brute de serve.mjs ; la vraie page est `404.html`.
- Serveur de dev arrêté.

ETAT : révision 1 terminée, rebuild OK.

Revue 2 (17/12/2026) : PUBLIABLE, 0 F0, 0 F1, 0 F2, 4 F3 (notes internes, annonce sans année, sitemap sans robots, twitter:card). Serveur 4793 arrêté.
