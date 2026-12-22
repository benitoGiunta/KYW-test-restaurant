# Révision finale (revue de collection) : d11-carnet-de-chantier

Source : `data/portfolio-entreprise-generale/REVUE-COLLECTION.md`, § 7 « d11-carnet-de-chantier » (4 corrections) et
§ 9 défauts communs qui concernent d11 (n° 1, 2, 4, 5). Build final OK (`scripts/q.sh d11-rev-build3 …`, 11 pages).
Preuves visuelles : `REVISION-collection-planche.jpg` (accueil 390, Le patron 390, Transformations 1440, faits de
Le patron 1440). Mesures faites sur `dist/` servi en local (Playwright, Chromium préinstallé).

| # | Niveau | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F1 technique | « Transformations » déborde (h1 album, h2 accueil à 360) | **fait** | 44 mesures (11 pages × 1440, 1024, 390, 360) : 0 débordement de page, 0 h1/h2 dont le texte sort de sa boîte |
| 2 | F2 design | Ouverture sur `neuf-04` (partagée avec d10) | **fait** | couverture = Pl. 01 `neuf-05` (maison en construction, échafaudage) ; `neuf-04` devient la maîtresse de l'album « Construction neuve » sur l'accueil ; `og.jpg` refait depuis `neuf-05` |
| 3 | F2 usabilité | Au téléphone, téléphone + horaires + « Planches » avant le titre | **fait** | ordre mesuré `h1 > marge` sur les 11 pages à 390 et 360 ; capture `m-patron-top` : le titre est le premier élément |
| 4 | F2 technique | Pages lourdes, planche à moitié peinte en 4G lente | **fait** | 50 variantes `-640.webp` (1,7 Mo au total) ; `srcset` 640/960/original ; `sizes` juste pour la 1re vignette d'une rangée de 3 au téléphone ; page la plus lourde à 390 DPR 2, défilement complet : 1,35 Mo (accueil 1 335 Ko dont 12 images en 640 ; abords 1 349 Ko), contre 2,5 Mo au jury 3 |
| C2 | commun | Engagement faux « Transparence du devis à la fin de chantier » | **fait** | `site.ts` → `engagements: {titre, texte}[]` repris mot pour mot du site client (5 engagements avec leur phrase de preuve) ; `grep "Transparence du devis" src dist` = 0 |
| C5 | commun | Débordement sur titre display en 390/360 | **fait (en plus)** | le titre de couverture « ENTREPRISE » sortait de son cadre de 2 px (390) et 8 px (360) : taille plafonnée à (100vw − 2 gouttières) / 9,4 sous 860 px ; 0 écart ensuite |

## Détail

1. **Débordement.** `.contenu` devient conteneur (`container-type: inline-size`) ; h1 de page, h1 `.bloc__titre` et h2
   d'intertitre : `font-size: min(<clamp existant>, 100cqi / 13,6)` (Martian Mono, chasse ≈ 0,87 em × 15 signes). Le
   titre « Transformations » garde sa taille partout où il tient et ne réduit que là où il débordait.
   Piège : `documentElement.scrollWidth` restait égal à la fenêtre parce que le socle pose `overflow-x: clip` ; la
   mesure doit porter sur le texte de chaque titre (Range des nœuds texte comparé à la boîte), comme ici.
2. **Ouverture.** `couverture = 1` et `selectionAccueil.neuf = [4, 3, 7]` (neuf-04 en maîtresse, neuf-03 et neuf-02 en
   vignettes ; neuf-05 n'est plus répété). Même ratio 4:3, cadre de la planche 01 déjà calé.
3. **Marge au téléphone.** Sous 860 px (point de rupture de la grille du gabarit), `.page > .marge { order: 2 }` : la
   marge (téléphone, horaires, index) passe sous le contenu, comme le jury le permettait (« ou au pied de page ») ; la
   nav garde « Albums », le pied garde le téléphone, l'accueil garde son index dans la couverture.
4. **Images.** Variantes 640 générées par PIL (webp q72, méthode 6) dans `public/photos/` ; `Planche.astro` construit le
   `srcset` sans doublon (pas de 960 quand l'original fait 677 ou 900 px). `loading="lazy"` était déjà en place hors
   premier écran (`critical` seulement pour la couverture et la 1re planche d'un album). FPS mobile non remesuré.
5. **Engagements.** Rendu en titre gras + phrase en gris (`.faits__texte`) dans Le patron.

## Non fait / reste
- `data/portfolio-entreprise-generale/client/donnees.json` garde l'engagement faux : sa correction (`{titre, texte}`)
  est commune aux 15 gabarits et revient à la clôture (d11 n'en dépend plus, ses données sont dans `site.ts`).
- `apercu.png` non refait (il montre encore l'ancienne couverture) : à refaire avec les planches de la revue
  (`revue-collection/planches.py`) au contrôle final.
