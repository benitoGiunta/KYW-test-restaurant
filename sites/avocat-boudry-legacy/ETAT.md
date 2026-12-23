# ETAT · avocat-boudry legacy · phase 2/3 terminée (2026-12-23)

## Fait
- Phase 1 : audit, design, comp, thème Ink, 12 pages.
- Phase 2 : menu Popover sous 60rem, états (survol, focus, actif, désactivé, invalide), formulaire validé sans envoi, filtre de sujets sur la page Matières, barème de l'article 2 sur la page tarifs, hero sur le premier écran, favicon, reduced motion, mobile.
- Build OK (dist/avocat-boudry/legacy/). Sloplint : 0 FAIL, 0 REFLEX (rendu hero compris). Contrôle Playwright : aucun débordement à 320, 375, 961 et 1440, menu, formulaire et filtre fonctionnels, 0 erreur console.

## Reste
- Captures complètes (agent « captures »).
- Phase 3 : revue Hallmark, entrée du journal `.hallmark/log.json` (nav : bandeau + barre, popover sous 60rem), RAPPORT.md, preflight, index du dist.

## Décisions à reporter au rapport
- Dropped : bannières de palais, portrait filigrané, photos de banque, reCAPTCHA, partage, Analytics, carte intégrée (lien OSM), « sans déléguer », « expert », « meilleur », « succès du travail », clause pénale (art. 16) et art. 17.
- Barème : les colonnes « Cumul » du site ne sont pas reprises, le cumul maximal publié (4.050 € à 30.000 €, 36.450 € à 300.000 €) omet les 600 € de la première tranche : à signaler au cabinet.
- Aucune photo ; aucun horaire ni langue (non publiés). Aucun reveal (thème Ink).
- Grep déontologie : « réussite » (honoraire complémentaire) et « garantie » (locative, décennale) sont légitimes.

## Pièges
- WARN 49 (libellé « Appeler le … ») : faux positif, `.btn` est en nowrap.
- Une capture prise juste après un redimensionnement bureau vers mobile montre le menu en train de se fermer (transition), pas un défaut.
