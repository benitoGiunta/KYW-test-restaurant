# ETAT (phase 1 sur 3, 24/12/2026)

## Fait
- Gabarit avocats-d07 copié et adapté (voir DESIGN.md) ; contenu dans `src/data/site.ts` et `situations.ts`.
- 38 pages : accueil, 24 situations, matières (index et 6), cabinet, honoraires, rendez-vous, contact, mentions, 404.
- Photos en WebP, og.jpg, logo et favicon. Build OK (`scripts/q.sh yppf-build pnpm build:site sites/yves-printz-portfolio`).
- Grep déontologie : restent « 21 % » (TVA publiée) et « expertise » (débours), justifiés.

## Fait (phase 2 sur 3, 24/12/2026)
- Motion du gabarit vérifiée avec les 24 crans : entrée, glisser, flèches, boutons, transition entre pages, étapes empilées.
- Roue moins haute (boutons visibles à 1440 x 900) ; téléphone : actions du panneau avant la présentation de la matière.
- Mouvement réduit : la liste suit le choix (défilement de la boîte, pas de la page).
- 320 px : « Rendez-vous » sur une ligne, « Situations » masqué à 360 px et moins ; cibles 44 px ; états du formulaire.
- CSS inutile purgée ; og.jpg = capture 1200 x 630 de l'ouverture (boutons de la roue masqués). Build OK.
- Contrôles ciblés : liens d'en-tête au clic réel OK, préremplissage du rendez-vous OK, 10 pages sans débordement ni
  image cassée, 0 erreur console, pied KYW visible.

## Reste (phase 3)
- Shoot complet et audit (agent captures), puis corrections.
- RAPPORT.md, `pnpm index`, push ; `pnpm-lock.yaml` à commiter avec le lot (partagé entre agents).
- Piège : les captures pleine page montrent le lien d'évitement et l'en-tête au milieu de l'image (artefact).

## Décisions et hypothèses
- LinkedIn non repris (URL non vérifiée). Téléphone mobile de la BCE non affiché.
- Vie privée : renvoi à l'accueil du site du cabinet (URL exacte des conditions générales non relevée).
- Lien AVOCATS.BE : accueil avocats.be.
- Taux de 100 € repris avec toutes ses conditions, mention « indexable ».
