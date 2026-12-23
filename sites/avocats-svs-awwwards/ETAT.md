# ETAT : avocats-svs, awwwards, phase 1 (construction-1)

## Fait
- DESIGN.md (brief, trois concepts, Concept Card « Le trait », système, points 1 à 18).
- Données `src/data/site.ts` ; pages `/`, `/matieres/`, `/cabinet/`, `/rendez-vous/`, `/mentions/`, 404 ; favicon, og.png, polices Switzer.
- Engine copié d'un site frère (sans GL, sans loader) ; build OK ; mesure à 1440, 1280, 1024, 390, 320 : aucun débordement, aucune erreur console.

## Reste
- Phase 2 : tracé des fils au chargement et au survol (les `path[data-fil]` sont prêts), dessin du grand trait du hero, transition de page par le trait (curtain), reveals mesurés (aucun sur les liens), état actif des fils au toucher.
- Phase 3 : QA complète (shoot, audit, axe, clavier, reduced motion), RAPPORT.md, points 42 à 63.

## Décisions et hypothèses
- Pas de page honoraires (rien de publié) : paragraphe général sur /rendez-vous/. Pas d'horaires.
- Second numéro du site actuel (préfixe 0841) non repris. Bureau de Jambes non repris.
- Barreau « Namur-Dinant » (annuaire). Titre de spécialiste : Me Versailles seul, travail et sécurité sociale.
- Me Willems : « Aucune matière déclarée à l'annuaire », aucun fil.
- Textes par matière : information générale de droit belge, présentée comme telle. À relire en revue.
- Logo redessiné en SVG (`components/Marque.astro`) : l'original fait 141 x 99 px.
- Géolocalisation non publiée (approximative) ; carte par recherche d'adresse.
