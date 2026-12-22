# Révision finale (revue de collection) : d15-maison-par-maison

Source : `data/portfolio-entreprise-generale/REVUE-COLLECTION.md`, § 7 « d15-maison-par-maison » (1 F1, 2 F2) et § 9
(défauts communs). Build : `scripts/q.sh rev15-build pnpm build:site gabarits/entreprise-generale-d15-maison-par-maison`,
exit 0, 13 pages (`.logs/rev15-build.log`).

Preuves : captures `/tmp/claude-0/s/467410499116/scratchpad/rev3/out/` (1440 × 900, 1024 × 768, 390 × 844 : accueil,
rangée, contact ; planches `p1.png`, `p2.png`, `p3.png`) ; mesures Playwright dans `.logs/d15-rev3-verif.log`
(script `…/rev3/verif.mjs`, serveur port 4533 arrêté en fin de script, 0 erreur console). `apercu.png` régénéré
depuis la nouvelle capture 1440 de l'accueil.

| # | Correction | État | Ce qui a été fait | Preuve |
|---|---|---|---|---|
| 1a | F1 · design : changer la maison à la une (plus `neuf-01`) et renuméroter | **fait** | Couverture du numéro à la une : `neuf-07` (façade en brique, baies en retrait, 1600 × 1200 ; recadrage 4:5 `40% 50%`), variante mobile `neuf-07-une.webp` 720 × 900 (66 Ko) ; `neuf-01-une.webp` supprimé. Le numéro passe en tête du tableau `numeros` : N° 01 sur la plaque de l'accueil, dans le sommaire, la rangée et `/numeros/` (première couverture). Chapeau réécrit pour couvrir les deux faces (arche d'un côté, baies en retrait de l'autre). `neuf-01` reste dans les photos de l'article (c'est la même maison). | `.logs/d15-rev3-verif.log` : `img` = `neuf-07.webp` (1440, 1024) et `neuf-07-une.webp` (390) ; archive « N° 01 · Construction neuve » ; première image de `index.html` : `photos/neuf-07-une.webp`, aucun autre gabarit n'ouvre sur `neuf-07` (grep des 15 `dist/…/index.html`). |
| 1b | F1 · design : couverture de revue (titre de tête pleine largeur, photo 4:5 centrée ≥ 50 %, sommaire étroit à gauche, numéro / date / appel étroit à droite) | **fait** | `index.astro` + `.couv` (`base.css`) : sous la plaque « Maison par maison » (inchangée, pleine largeur), grille 1fr · 2,4fr · 1fr (`subgrid` pour la zone feuilleter). Gauche : « Au sommaire », 7 numéros (N° + titre en Boska `--t-m`, filets, filet tracé au survol, numéro courant en italique). Centre : photo 4:5. Droite : grand numéro « 01 », « N° 01 · Construction neuve », titre h1, chapeau, « Lire le numéro » et « Parler de votre maison » (dans le premier écran à 1440 × 900), note d'exemple. Date : aucune date connue (`annee: null`), rien d'inventé ; l'année s'affiche seule si la donnée existe. Feuilleter conservé sur la photo et le titre seulement : les liens du sommaire n'emmènent pas la photo de la une. < 1024 px : sommaire sous la une en 2 colonnes ; < 768 px : photo, appel, sommaire en une colonne. | Mesures : photo 698 px sur 1344 (0,52) à 1440, 502 / 972 (0,52) à 1024 ; sommaire 291 px à gauche, appel 291 px à droite, tous à y = 342 ; bouton visible dans `1440-home.png`. `vtLire` : `feuille-titre, feuille-photo` ; `vtSommaire` : aucun nom. Débordement 0 à 1440, 1024, 390. |
| 2 | F2 · design : rangée « Tous les numéros » trop petite | **fait** | 4 par rangée sur 2 lignes (7 numéros + couverture vide N° 08, nouveau composant `CouvertureVide.astro` partagé avec `/numeros/`), papier 4:5 commun, légende sur une ligne (≥ 768 px, ellipse) ; < 768 px : 2 colonnes, titre et N° sur 2 lignes réservées (hauteur fixe). | `rangee` : 8 × 287 × 253 px (photo) à 1440, 8 × 206 × 177 à 1024, 8 × 157 × 100 à 390 : toutes les photos à la même hauteur (avant : 151 px de large, hauteurs 122 / 104 / 107). `1440-rangee.png`, `390-rangee.png`. |
| 3 | F2 · design : contact, téléphone lu comme 3e ligne de titre | **fait** | `contact.astro` : `<dl class="coordonnees">` sous un filet encre (margin 3u), étiquettes « Téléphone » et « E-mail » (`--t-s`, muted), téléphone en Synonym 500 `--t-m` (au lieu de Boska `--t-xl`). | `contact` : titre 74 px, téléphone 26 px Synonym, filet 1 px (1440) ; 40 / 20 px (390). `1440-contact.png`, `390-contact.png`. |

## Défauts communs (§ 9) qui concernent d15

| Défaut | État | Note |
|---|---|---|
| 1. Même photo d'ouverture | **fait** | Voir 1a : d15 ouvre sur `neuf-07`, seule ouverture de cette photo dans la collection (`neuf-01` reste à d10, `exterieur-08` laissé à d05). |
| 2. Engagement « Transparence du devis à la fin de chantier » | **sans objet** | `grep -ri "transparence du devis"` dans `src/` et `dist/` de d15 : 0 (la revue le note : d15 ne publie pas le contresens). |
| 3. Pages intérieures au niveau du socle | **non fait** | Méthode / socle, hors d'une révision ciblée ; d15 avait déjà porté la revue dans `services`, `entreprise` et `contact` (révision 1). |
| 4. Images sans variante mobile | **sans objet** | d15 non cité ; la nouvelle une a sa variante mobile (`neuf-07-une.webp`). |
| 5. Débordement horizontal | **vérifié** | `scrollWidth - innerWidth` = 0 sur accueil, contact et `/numeros/` à 1440, 1024 et 390. |

Fichiers modifiés : `src/data/site.ts` (ordre, couverture, chapeau), `src/pages/index.astro`, `src/pages/contact.astro`,
`src/pages/numeros/index.astro`, `src/components/CouvertureVide.astro` (nouveau), `src/styles/base.css`,
`src/pages/entreprise.astro` (commentaire), `public/photos/neuf-07-une.webp` (nouveau, `neuf-01-une.webp` supprimé),
`DESIGN.md`, `apercu.png`.
