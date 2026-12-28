# Révision 1 · be-belge raw-skills (28/12/2026)

Aucun F0. F3 hors périmètre (non traités). Build `pnpm build:site` réussi (5 pages). Mesures Playwright à 320/360/390/768/1024/1440 sur accueil, carte, maison, infos.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | assis 15 à 34, walking dinner 20 à 40 (`maison.astro`) | capture 390 ; grep « de 15 à 40 » : 0 |
| F1-2 | corrigé | procédures supprimées, « à confirmer par téléphone » (`data.ts`, `carte.astro`) | grep : 0 |
| F1-3 | corrigé | bloc signatures retiré (`carte.astro`, `data.ts`, `site.css`) | grep : 0 |
| F1-4 | corrigé | « Menu du Chef en trois ou quatre services » (`index.astro`) | grep ancien titre : 0 |
| F1-5 | corrigé | créneaux repliables sous 360 px (`site.css`) | aucun débordement, 6 largeurs |
| F1-6 | corrigé | `openingHoursSpecification` depuis `donnees.json` (`Base.astro`) | 7 plages dans `dist/` |
| F2-1 | corrigé | cartouche au-dessus du point, textes agrandis (`infos.astro`) | capture du plan à 390 |
| F2-2 | corrigé | H2 en `titre-section` (`infos.astro`) | capture 390 |
| F2-3 | corrigé | phrase exacte de la maison citée, « Venir à Wépion », mention des fenêtres sur le jardin retirée | grep : 0 |
| F2-4 | corrigé | titres informatifs (`maison.astro`, `infos.astro`) | grep : 0 |
| F2-5 | impossible | Wikimedia Commons et Openverse refusent les requêtes (429, limite de débit) : aucune photo libre de plat à licence vérifiée | journaux `.logs/rev-wm.log`, `rev-ov.log` |
| F2-6 | corrigé | navigation non collante sur mobile, logo 140 px sous 360 (`site.css`) | 59 px collés à 320, 360, 390 |
| F2-7 | corrigé | H1 et plaque réduits, `object-position` 38% 30% (`site.css`) | H1 sur 2 lignes à 1440, miroir visible |
| F2-8 | corrigé | « prix à confirmer » près des prix et dans la meta de la carte | capture 390 |
