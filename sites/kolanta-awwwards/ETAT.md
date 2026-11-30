# ETAT : kolanta-awwwards, fin de la phase 1 (construction-1)

## Fait
- Concept « Dites un chiffre » (carte numérotée 1 à 53a), DESIGN.md complet (brief, 3 concepts, Concept Card, système, plan, checklist 1 à 18), RAPPORT.md.
- Scaffold Astro, engine copié de bayti-awwwards, tokens.css et site.css propres, polices Big Shoulders + Hanken.
- Contenu : `src/data/site.ts`, `carte.json` (56 plats réels), 16 photos du client.
- Pages : `/`, `/carte/`, `/histoire/`, `/reservation/`, 404. Build OK, `dist/kolanta/awwwards/` (noindex, pied KYW, favicon, og.png, sitemap).
- Mesures : aucun défilement horizontal à 1440, 1280, 1024, 390 ; hero visible en 3 s.

## Reste (phases 2 et 3)
- Phase 2 : mouvement : reveals (`data-reveal`, `data-split` non posés), rideau bordeaux (`#curtain` en place), signature compteur de chiffres sur l'index et la carte, hovers déjà en CSS, repos immobile.
- Phase 3 : QA navigateur (captures, axe, clavier, LCP), jury, détails 7 à 8 (point 9), points 42 à 63.
- Hero : le bandeau des quatre coins passe sous la flottaison à 900 px ; à juger en QA.

## Décisions
- Pas de loader, pas de GL (justifiés dans la Concept Card).
- Aucun placeholder : tout inconnu est omis (e-mail, équipe, avis, année).
- Pas de formulaire (aucun e-mail connu) : réservation par `tel:` seulement.
- Parking : seul le panneau de la photo 06 est exploité.
- Engine copié d'un site frère par économie de réponses (non rejoué contre engine.md).
