# Révision de collection : installation-electrique-d01 « Différentiel relevé »

Date : 23/12/2026. Entrée : section « d01 » de `data/portfolio-installation-electrique/REVUE-COLLECTION.md` (3 × F2,
aucune F0/F1) et défauts communs 1, 2, 3, 4. Rebuild : `scripts/q.sh d01-rev-build node scripts/build-site.mjs
gabarits/installation-electrique-d01` (11 pages, OK). Preuves : `.revision-collection/` (captures 1440, 1024, 390,
planche 320 px d01 avant / après / d07), mesures Playwright (journal `.logs/d01-rev-mesure.log`).

| # | Correction | État | Preuve |
|---|---|---|---|
| 1 | F2 design : agrandir la scène (≥ 60 % du hero bureau, ≥ 45 % mobile), pièce éteinte devinée à 10–15 % | **fait** | levier `svg` 518 / 836 px = **62 %** à 1440 × 900, 430 / 704 = **61 %** à 1024 × 768 ; 380 px = **45 %** de 844 à 390 (46 % de la scène). Voile 0,94 → **0,86** : luminance moyenne de la zone photo coupée **12,4 %** (`d-coupe.png`). Levier recentré colonnes 5-9 (à cheval sur la limite photo à 600 px) ; écart au texte : titre 392 / svg 572 (1440), titre 279, numéro 345 / svg 389 (1024). `scrollWidth - innerWidth` = 0 à 1440, 1024, 390, 360. |
| 2 | F2 design : témoin #E5483A réservé au voyant, numéro en encre claire #F4F0E6 | **fait** | numéro coupé `rgb(244, 240, 230)` aux 4 largeurs ; en état allumé, numéro en encre #1B1C18 (plus de #B0301F dans le hero). Part de pixels rouge-orangé sur la vignette 320 px : d01 avant 0,35 %, **après 0,07 %** (voyant seul, ≤ 2 %), d07 6,95 % (`planche-d01-d07-320.png` : d01 lit noir + crème + objet, d07 noir + orange). |
| 3 | F2 créativité : état allumé sur une photo qu'aucun gabarit n'ouvre, recadrée nette ; `photo_ouverture` à jour | **fait** | `eclairage-cuisine.jpg` (4608 × 3456) recadré sur la niche inox éclairée et les spots, hors ouvriers et plastique du plan de travail : `public/photos/cuisine-niche.webp` 2000 × 1617 (+ 960, 640 ; masque flou léger), servie à l'accueil (`currentSrc` = cuisine-niche-960 à 1440). Aucun `photo_ouverture` des 15 directions n'utilise `eclairage-cuisine` ni `eclairage-miroir`. `strip-led-cuisine` passe sur Tarifs (page intérieure) ; Tarifs n'emploie plus la même source que l'accueil. `directions.json` d01 → `eclairage-cuisine.jpg` (JSON validé). |
| C | Contrainte : numéro cliquable dans le premier écran | **tenu** | bas du lien numéro : 579 px (1440 × 900), 487 (1024 × 768), **826 < 844** (390 × 844 ; photo mobile ramenée à `max(26rem, 53svh)` pour compenser le levier). À 360 × 640, le numéro est à 783 (déjà hors écran avant la révision, ~767) : inchangé en nature. |
| D2 | Défaut commun 2 : survol en couleur seule | **fait (d01)** | `.btn` : le plein gagne de gauche à droite (`background-size` 0 → 100 %, courbe de la lumière 0,45 s), comme le voile ; plein = `--texte` de la scène (juste aussi en état coupé et sur la 404). Mesure au survol : 66 % à 200 ms, 100 % à 700 ms ; sans transition en mouvement réduit. Le bouton du socle n'est pas modifié ici (hors périmètre du gabarit). |
| D1 | Défaut commun 1 : ouvertures en double | **fait (d01)** | voir n° 3 ; la règle de méthode est rendue en amendement. |
| D3 | Défaut commun 3 : interlettrage display | **sans objet** | d01 : -0,02 em (titres, phrase), au plancher de la règle. |
| D4 | Défaut commun 4 : aperçu périmé | **non fait** | `apercu.png` est à régénérer par la clôture (règle de la revue) ; `public/og.jpg` montre encore l'ancienne photo (F3, non demandé). |

Vérifications annexes : mouvement réduit servi allumé (`courant = 1`) ; pages intérieures inchangées (levier
centré à 720 px, svg 198 px à 1440 ; Tarifs, 404, Services 390 sans débordement).

Après révision, la revue demande de rejouer la planche entière des heros bureau et mobile (pas seulement d01 / d07) :
à faire par la clôture avec les nouveaux aperçus.
