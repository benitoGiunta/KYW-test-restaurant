# Révision final 3 · entreprise-generale-v3-d06 (jury final 3, 26/12/2026)

Entrée : verdict calculé (`JURY-final3.md`, A_REVISER, note stricte 6,55), `jury/final2/PREUVES.md`, `jury/final2/CRITIQUE.md`.
Contrôle final (`qa/controle-revision.json`, port 6370, après `build-site.mjs` + élagage) : **0 FAIL**, 6 WARN
(page-pauvre 5, phrases-copiees-accueil 1 : socle), identique à final 2.
Preuves : script `cap.mjs` (scratchpad `entreprise-generale-v3-d06-rev3/`), planche 1366 / 1280×720 / 390 / services.

## Arbitrages
- **Héros (F1 #10) contre `photo_ouverture` du cahier** : le cahier (`directions.json` d06 : transformation-08) a été
  rétabli par la revue de collection et porte la matrice de diversité ; changer la photo relancerait la planche des
  héros. Gardée à la place majeure de la signature, mais recadrée sur sa partie finie (`object-position: 88%` : toiture
  à lucarnes, châssis neufs, plus de mur rapiécé au centre ; `cadre-45--haut` coupe le sol) et avivée (table `AVIVER`).
- **Engagements (F1 #1) contre « preuves » demandées en final 2** : le cahier impose le composant Engagements ; les
  cinq engagements du dossier reviennent tels quels, les données de registre (BCE, TVA, capacités) quittent l'accueil
  et les pages service (F1 #11, F2 #4) ; la TVA reste au pied de page.
- **Envoi réel (F2 #19, F3 #8)** : aucun point d'envoi au dossier, Formulaire du socle ; non fait, ajouté à
  `client/a-demander-au-client.md`. Même chose pour besoin / commune / durée / résultat des fiches et la photo finie
  de l'annexe en brique foncée (F2 #15, F3 #9 : données `null`, rien inventé).

## Corrections
| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F1 contenu | Engagements disparus | Fait : `Engagements.astro` liste les 5 engagements (surtitre « Nos engagements, après 25 ans de métier », `experience_annees`). | innerText accueil : « finitions soignées », « La passion du métier » présents ; 0 « Capacités », « BCE », « assujettie », « Accès à la profession ». |
| 2 | F2 contenu | Galerie terrasses titrée « ordre du chantier » | Fait : titre « En photos, des chantiers de ce type » quand les vues viennent de plusieurs `chantier` (actifs.json). | build ; règle dans `[slug].astro` (`nbChantiers`). |
| 3, 12 | F2 contenu | Équipe dite deux fois | Fait : le point « Le fondateur sur chaque chantier » est retiré ; l'équipe n'est dite que dans le chapeau. | idem #1. |
| 4, 11 | F2/F1 contenu | Capacités de registre | Fait : retirées de l'accueil et de « Pour quels projets » (pages service). | renovation : « sans caps ». |
| 5 | F3 contenu | « Au départ… » dans les travaux | Fait : ligne retirée de `travaux.ts` (bâtiment en pierre). | grep. |
| 6 | F3 design | « À l'arrivée » collé | Fait : `p + .fiche__sous` à 3 unités. Zone vide des combles : non fait. | CSS. |
| 7 | F3 design | renovation-03 sombre | Non fait (seule vue finie des combles, déjà éclaircie). | — |
| 8, 19 | F3/F2 | Envoi réel | Non fait (Arbitrages). | — |
| 9 | F3 contenu | page-pauvre ×5 | Non fait (données null). | 5 WARN. |
| 10 | F1 design | Héros et photos faibles | Fait en partie (Arbitrages) : recadrage + avivage du héros ; terrasses déjà avivées. | capture 1366 : toit, lucarnes et châssis. |
| 13 | F2 design | Tranche qui répète les liens | Fait : les liens de la tranche disparaissent dès que l'aplat se lève (`steps(1)`, 12 % du pas) ; le nom de famille reste. | 1280×720 posé : liens de tranche `visibility: hidden`. |
| 14 | F2 design | Photo Construire coupée / sans toit | Fait : largeur des photos des aplats recouverts bornée par la hauteur restante (tranche + réserve) ; en bande mobile, `object-position: 40% 0` pour les photos recadrées par le haut. | 390 : toit et pignon visibles, scrollWidth 390. |
| 15 | F2 contenu | « Pendant le chantier » ×4, douche ×3 | Fait : l'étape n'est écrite que sur la première vue de chaque étape ; un sujet déjà dit (récit, vue précédente) n'est pas redit. Besoin/commune/durée : données null. | terrasses : 0 « Pendant le chantier ». |
| 16 | F2 design | « Pour quels projets » liste nue, rangée à un tiers vide | Fait : tuiles à filet de famille et ombre, corps réduit à `--t-m`, vue finie d'un chantier du service à côté quand il y en a une ; rangée à 2 colonnes quand il n'y a que 2 chantiers (`rangee--deux`). | capture renovation 1440. |
| 17 | F2 usab. | Pas de nom de métier au 1er écran de /services/ | Fait : nom (h2) au-dessus de la photo, photo 16:9, famille en `<p>` (pas de h2/h3 au premier écran), bande plus mince. | 1440×900 : 2 noms au premier écran. |
| 18 | F2 usab. | Sept filtres empilés (390) | Fait : rangée défilante sous 640 px (`min-width: 0`, `position: relative`). | 390 : hauteur des filtres 52 px, scrollWidth 390. |
| 20 | F3 contenu | Combles dans la rénovation | Non fait (F3). | — |
| 21 | F3 design | Titres tranchés pendant le glissement | Non fait (F3). | — |
| 22 | F3 design | Devis dans chaque aplat | Fait : retiré des aplats 2 et 3. | 0 `.aplat + .aplat .aplat__devis`. |
| 23 | F3 contenu | « pour vos travaux » | Fait : h1 « Entreprise générale à Malonne, le fondateur sur chaque chantier » (FAQ du dossier). | capture 1366. |
| 24 | F3 design | Logotype sur deux lignes à 390 | Non fait (F3, en-tête du socle). | — |
| 25 | F1 design | R8 site cru | Fait en partie : relief par la structure (tuiles ombrées à filet de famille sur les pages service, photo encadrée, bande de famille resserrée), sans effet ajouté. | captures. |
| 26 | F2 design | R2 trop par écran | Fait en partie : moins de redites (liens de tranche, devis des aplats, légendes d'étape, doublon équipe, capacités). | — |
