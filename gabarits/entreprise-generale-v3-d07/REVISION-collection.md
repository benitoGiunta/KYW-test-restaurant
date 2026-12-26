# Révision finale (revue de collection) · entreprise-generale-v3-d07 « Maison en coupe », 26/12/2026

Entrée : section « d07 » de `data/portfolio-entreprise-generale-v3/REVUE-COLLECTION.md` (6,20) et défaut commun 2
(mots coupés). Contrôle final : **0 FAIL**, 12 WARN (11 page-pauvre, 1 cliche-metier : mêmes que la révision 2),
`qa/controle-revision.json`. Mesures : scripts du scratchpad `entreprise-generale-v3-d07/` (journaux
`.logs/entreprise-generale-v3-d07-avant.log`, `-apres2.log`, `-toucher4.log`, `-io2.log`).

## Arbitrages
- **Fiche combles sans photo de tête (F1) contre la consigne du cahier** « les actifs flous ne passent jamais en grand
  format » : les quatre vues de `combles-amenages` sont `nettete: floue` (600 et 200 px). L'intention (une tête qui
  montre le chantier) est gardée avec ce que le cahier permet : la coupe zoomée sur la partie du service (signature,
  `Maison zoom`) et, dessous, les quatre vues en bande basse de 135 px (96 px sous 640), vue finie d'abord. Aucune
  vue floue en grand. La section « En photos » ne les répète plus ; le petit repère sous le service est retiré (une
  seule coupe).
- **R2 contre l'appel du héros** : l'en-tête porte déjà « Demander un devis » (« Devis » sous 1024 px) ; le héros n'a
  plus de boutons. « Nos services » pointait sur la liste placée juste dessous : retiré. Un seul CTA primaire au
  premier écran.
- **Trois colonnes de catégories (jury 2, panneau dans 1366×768) contre les mots coupés** : les trois colonnes sont
  gardées à partir de 1366 px ; de 1200 à 1365 px, catégorie en marge et deux services côte à côte ; de 900 à
  1199 px, catégorie au-dessus de ses deux services.

## Corrections
| Niveau | Correction | Fait | Preuve |
|---|---|---|---|
| F0 design | Mots coupés à 1024 (accueil : « Construction », « Aménagements », « transformations » ; H1 « Transformation » de la grange) | Fait. `overflow-wrap: normal; hyphens: manual` sur h1-h4, `[class*=titre]`, noms de service et de panneau (`base.css`) ; liste en deux colonnes sous 1366 px (voir arbitrages) ; fiche : deux moitiés et h1 borné à `min(--t-xxl, 4,4vw)` de 900 à 1365 px | Mesure `Range.getClientRects` mot par mot sur 20 pages × 8 largeurs (1440, 1366, 1280, 1024, 900, 768, 390, 360) : avant, 12 mots coupés (1280, 1024, 900 : accueil ; 1024, 900 : grange) ; après, **0 mot coupé, 0 mot qui déborde de son titre**, scrollWidth = largeur partout. Épinglage gardé à 1024×768, 1280×720, 1366×768, 1440×900, 6/6 noms visibles, lien du panneau dans l'écran (692/768, 626/720, 640/768, 647/900) |
| F0 technique | Toucher la toiture aboutit à un autre service (390, 768) | Fait. Deux causes : (1) la partie choisie se détache (`translate`), le focus et le clic émulés qui suivent le toucher tombent sur la voisine revenue sous le doigt ; (2) le défilement de mise en vue réveillait le pilotage par la ligne du milieu. Choix au `pointerup` sur la zone touchée, focus et clic émulés ignorés 900 ms ; un choix du visiteur verrouille le pilotage au défilement 1,5 s ; sous 900 px le défilement ne pilote plus (le détail est dans la ligne) ; le rapport initial de l'observateur ne remplace plus la partie de départ | Avant : toiture → « Aménagements intérieurs » (390) et « Extensions » (768), dalle → intérieur, terrasse → rénovation (768). Après : 6 zones × 2 largeurs, **12/12** ; toiture 390 répétée 10 fois : **10/10** ; toiture puis deux défilements de 500 px : le choix tient. Paliers épinglés à 1440 inchangés |
| F0 design | Bande grise sous la photo de tête (annexe-bois-terrasse, annexe-brique-foncee, garage-et-piscine, abords) | Fait. Le cadre de tête suit le ratio de la photo (`.realisation__cadre { aspect-ratio: auto; background: none }`, le socle imposait 4:3) | Hauteur du cadre − hauteur de l'image, 9 fiches × 1440/1024/390 : avant 20 à 80 px à 390 (73 annexe bois, 80 garage) ; après **0 px partout** |
| F1 usabilité | À 390 et 768, la coupe et la carte séparées par toute la liste | Fait. Sous 900 px, le panneau actif est déplacé dans la ligne active de la liste (même aplat, nom non répété, phrase de la ligne masquée) ; il revient dans sa case au-dessus de 900 px (redimensionnement) | Panneau dans la ligne active pour les 12 touchers ; à 390, écart coupe → carte 150 à 740 px selon le rang du service (avant : 760 px pour tous, liste entière entre les deux) ; capture `accueil-390-toiture` |
| F1 design | Fiche combles-amenages sans photo de tête | Fait dans la forme permise (voir arbitrages) | Tête 672×652 à 1440, 467×640 à 1024, 357×474 à 390 : coupe zoomée + 4 vues en une rangée (1440) ; captures 1440 et 390 relues |
| F1 usabilité (R2) | « Demander un devis » deux fois à 150 px, « Nos services » au-dessus des services | Fait. Boutons du héros retirés | Liens « devis / services » visibles au premier écran : avant 4 (1440, 1366) et 3 (390) ; après 2 (« Services » du menu, « Demander un devis » de l'en-tête) et 1 (« Devis ») ; `apercu.png` recopié |

## Non fait
- Rien dans la liste. Restes connus des révisions précédentes (déroulé par service, envoi réel du formulaire,
  WARN page-pauvre faute de matière) : inchangés, hors de cette liste.
