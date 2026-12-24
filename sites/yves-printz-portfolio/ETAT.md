# ETAT (phase 1 sur 3, 24/12/2026)

## Fait
- Gabarit avocats-d07 copié et adapté (voir DESIGN.md) ; contenu dans `src/data/site.ts` et `situations.ts`.
- 38 pages : accueil, 24 situations, matières (index et 6), cabinet, honoraires, rendez-vous, contact, mentions, 404.
- Photos en WebP, og.jpg, logo et favicon. Build OK (`scripts/q.sh yppf-build pnpm build:site sites/yves-printz-portfolio`).
- Grep déontologie : restent « 21 % » (TVA publiée) et « expertise » (débours), justifiés.

## Reste (phases 2 et 3)
- QA navigateur (shoot, audit, clics d'en-tête, bas de page) : rien n'a été vu à l'écran.
- Motion : vérifier la roue avec 24 crans (`components/Roue.astro`, `motion/setup.ts`), phrases longues à 390 px.
- Vérifier le panneau (résumé de matière long : hauteur de la scène), logo dans l'en-tête à 320-390 px, nav mobile.
- Purger `base.css` des règles inutiles (.exemple, .equipe, .qui-secretariat, .barre__photo).
- og.jpg est un simple recadrage de la photo du bureau.
- RAPPORT.md, `pnpm index`, push ; `pnpm-lock.yaml` à commiter avec le lot (partagé entre agents).

## Décisions et hypothèses
- LinkedIn non repris (URL non vérifiée). Téléphone mobile de la BCE non affiché.
- Vie privée : renvoi à l'accueil du site du cabinet (URL exacte des conditions générales non relevée).
- Lien AVOCATS.BE : accueil avocats.be.
- Taux de 100 € repris avec toutes ses conditions, mention « indexable ».
