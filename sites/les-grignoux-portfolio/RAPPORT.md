# RAPPORT, les-grignoux · portfolio (QA, phase 3, 18/12/2026)

## QA
- Source : QA-build.md (shoot + audit par l'agent captures), planche de l'accueil relue, sondes ciblées.
- Build : exit 0, 7 pages, `dist/les-grignoux/portfolio/`. Console 0 erreur, 0 requête en échec, axe 0 violation sur accueil et carte, aucun débordement horizontal (320 à 1440), CLS < 0,01, 0 élément caché.
- Corrigé : la nav mobile en bas (6 liens) débordait et coupait « Cinéma » (et « Venir » invisible) à 390 px. Le lien « Venir » y est masqué (le bouton « Venir » de l'en-tête le remplace), police et marges réduites ; à 320 px, padding réduit. Vérifié par sonde Playwright : `scrollWidth == clientWidth` à 320, 390, 767, et capture à 390.
- Faux positifs (leçons communes) : « 404 » du shoot = réponse brute de serve.mjs ; `/404.html` réel a title, h1, liens corrects. Skip link / robots / sitemap : WARN attendus sous base.
- Phrases répétées (WARN) : « Horaires du jour… » et « 11:00 à 23:00 » = marquee et bloc horaires, doublon voulu.
- Non corrigé : contraste 4,36:1 de `.kyw-footer__note` (#6b787d sur #fbfaf8), dans `packages/kyw-footer` partagé : hors périmètre, à traiter par la session mère. Contrastes « needs review » (24 sur l'accueil) non tranchés.

## Placeholders
- Aucune donnée inventée (avis, équipe, histoire) ; horaires, carte, téléphone tirés de donnees.json.
- Photos de plats et de terrasse absentes (pas de substitut). Trois tirages « Caféo » = autre établissement, légendés.
- Fermeture « 24:00 » affichée 00:00.

## Points ouverts
- `gabarits/UTILISATION.md` (guinguette → les-grignoux) à mettre à jour par la session mère.
- Pied de page KYW : contraste de la note.
