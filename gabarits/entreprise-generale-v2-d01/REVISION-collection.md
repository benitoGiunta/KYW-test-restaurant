# Révision finale d01 « Numéro direct » (revue de collection, 24/12/2026)

Source : section « d01 » de `data/portfolio-entreprise-generale-v2/REVUE-COLLECTION.md` et défauts communs 1, 4, 5, 8.
Mesures : script Playwright (`launch` de browser.mjs) sur `dist/gabarits/entreprise-generale-v2-d01/`, port 6320.

| # | Niveau | Correction | État | Preuve (avant → après) |
|---|---|---|---|---|
| 1 | F0 technique | Débordement de /realisations/ à 390 et 360 px | fait | `scrollWidth` 548 → 390 (390 px) et 548 → 360 (360 px). Cause : le radio masqué (`position: absolute`) de chaque puce du filtre n'avait pas d'ancêtre positionné et sortait de la rangée défilante ; `position: relative` sur `.filtre label` (le `min-width: 0` était déjà posé). Accueil, /services/exterieur/, fiche : scrollWidth = largeur. |
| 2 | F0 contenu | Méta-discours « N photos sur M prises pendant le chantier » | fait | 11 occurrences → 0 (`grep -r 'prises pendant' dist/…` vide). Le fait « État » de la colonne de la fiche, la phrase sous la galerie et « Photos prises pendant les chantiers. » des services sont retirés (variable `etat` / `etatGalerie` supprimée). |
| 3 | F0 contenu | « Les travaux dans ces photos » déroulait tout le catalogue | fait | Titre « Services liés à ce chantier » ; sous chaque service, seuls les postes qu'une photo du chantier montre (`montrePoste`, table poste → sujet dans `metier.ts`), rien sinon. Ex. garage-et-piscine : Extérieur = « Terrasse en pierre, klinkers ou bois · Abords de piscine » (au lieu des 5 postes). |
| 4 | F1 contenu | Vignettes de services qui ne montrent pas le poste | fait | Le cas photographié d'un poste n'est plus trouvé par le premier mot du libellé mais par le début du sujet (`montrePoste`). Extérieur : « Abords de piscine » muret → piscine enterrée ; « Terrasse » façade d'annexe → terrasse en grandes dalles ; « Murets » muret côté rue → murets en pierre bleue. « Toiture plate » (longère en tuiles) n'a plus de vignette : aucune photo de toiture plate. Construction neuve : « Maçonnerie » gagne le mur en blocs en élévation. |
| 5a | F1 design | Une seule image pour 9 chantiers en bureau sur /realisations/ | fait | `ListeLiee --large` en bureau : grille de 3 colonnes, photo au-dessus de chaque titre (filet de ligne active conservé) ; images visibles à 1440 : 1 → 9. Sous 1024 px, la photo par ligne est inchangée. `sizes` ramené à 440 px. |
| 5b | F1 design | Photo principale entière au premier écran des fiches | fait | Ouverture de fiche en deux colonnes (titre, texte, numéro et faits à gauche ; photo principale à droite, hauteur ≤ 100svh − 12rem, jamais agrandie au-delà de `largeur_max`). Part visible à 1440×900 : 0,19 à 0,58 → 1,00 sur les 9 fiches (haut de l'image à 163 px ; grange : bascule avant/après à 346 px). La galerie suit avec les autres photos. Capture 390 : photo sous le titre. |
| 6 | F1 contenu | « 3 photos » contre 2 affichées sur batiment-en-pierre | fait | `photosAffichees(r)` dans `metier.ts` (la grange ne montre que ses deux états) sert de source unique : index « Rénovation, 2 photos », listes des services, total de l'index, services liés de la fiche. |

Chapeau de l'index ajusté (« Chaque chantier s'ouvre sur ses photos légendées et les services liés »), le texte
précédent promettait « les travaux qu'elles montrent ».

## Contrôle

Rebuild (`scripts/build-site.mjs gabarits/entreprise-generale-v2-d01`) puis `controle-gabarit` →
`qa/controle-revision.json` : **0 FAIL**, 15 WARN (avant : 0 FAIL, 14 WARN ; le débordement de 548 px passait en
`erreur-controle`). WARN : cliché ×2 (« devis gratuit », « 25 ans », faits du client) ; page-pauvre ×13 : les 9 fiches
perdent ~50 mots chacune (catalogue des postes retiré à la demande de la revue) et tombent à 171-230 mots, services
et zone inchangés. Aucun remplissage : récit, commune et année des chantiers sont déjà demandés au client
(`client/a-demander-au-client.md`). `apercu.png` inchangé (haut de l'accueil non touché).
