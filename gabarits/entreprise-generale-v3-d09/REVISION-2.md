# Révision p2 · d09 « Triptyque » (26/12/2026)

Entrée : verdict calculé `JURY-2.md` (A_REVISER, note stricte 6,6), `jury/p2/PREUVES.md`, `jury/p2/CRITIQUE.md`.
Contrôle final : `qa/controle-revision.json`, **0 FAIL**, 23 WARN (page-pauvre 15, cliche-metier 8), comme avant. Mesures : script Playwright maison
(`launch` de browser.mjs), 14 pages × 1440 / 1024 / 768 / 390, journal `.logs/entreprise-generale-v3-d09-r2-mesure.log`.

## Arbitrages
- **Photo de tête des combles** (F1 n° 10) contre la consigne « actifs flous jamais en grand » : les quatre vues des
  combles sont floues. La couverture (renovation-03) ouvre la fiche en **vignette** de 480 px au plus (boîte bornée en
  largeur et en hauteur, posée dans l'aplat aubergine), jamais en grand format.
- **Résumés au repos** (F2 n° 14) contre R4 (un survol qui ne fait que surligner est interdit) et le cahier (1 → 1,7) :
  R4 et le cahier d'abord. Les résumés restent la révélation du survol, mais la bande ne bouge plus : ils montent en
  panneau sur le pied de la photo, et les noms gardent la largeur d'un volet étroit. Le défaut décrit (noms sur deux
  lignes, photos qui perdent de la hauteur) disparaît.
- **Envoi réel du formulaire** (F1 n° 11) : maquette statique, pas de serveur d'envoi. Le Formulaire du socle reste
  intact ; un bloc séparé (`CopierDemande.astro`) rejoint son écran de confirmation : « Copier ma demande »
  (presse-papiers, repli `execCommand`), puis « Appeler le 0479 25 26 16 » (bouton du socle, déjà présent).
- **Vue finie au héros** (F2 n° 13) : aucune vue finie de construction neuve au dossier (neuf-* tous `en_cours`) ;
  annexe-05, seule extension finie, est déjà la couverture d'une carte de l'accueil (photo jamais répétée). Construire
  garde neuf-08, recadré plus haut (`50% 30%`) pour sortir le sol nu ; Aménager garde terrasse-02 (`photo_ouverture`).
- **Fiches > 250 mots, problème/solution/résultat** (F2 n° 12), **déroulé et questions propres à chaque service**
  (F2 n° 18) : données absentes (une phrase par chantier, une seule `methode`, déjà demandées au client dans
  `client/a-demander-au-client.md`). Rien n'est inventé.

## Corrections

| # | Niv. | Correction | Statut | Preuve |
|---|---|---|---|---|
| 9 | F1 | Galeries à pavés sombres vides | fait : plus de fond sombre sous la grille, charnière portée par chaque case ; un nombre impair de vues ouvre sur une vue en largeur (16:9) dès 560 px ; petit format en rangée souple, chaque vue à son format (hauteur ~300 px, ≤ largeur_max) | surface vide sous les images = 0 px² sur combles, annexe-bois-terrasse, terrasses-et-allees, abords, salle de bain à 1440 / 1024 / 768 / 390 ; `combles-768.png` |
| 10 | F1 | Fiches sans photo de tête | fait : première vue nette en tête (annexe-05 pour annexe-bois-terrasse, 840×576 à 1440) ; combles en vignette (444×320 à 1440, 480×287 à 768) | mesure `dip` ; `annexe-bois-1440.png` |
| 11 | F1 | Formulaire = brouillon perdu | fait (voir Arbitrages) : « Copier ma demande » + appel | `.formulaire__succes [data-copier]` présent (contact et accueil) |
| 24 | F1 | R8 site cru | traité par la structure : galeries pleines, têtes de fiche photographiques, diptyque recentré, cartes 3:2 nettes | — |
| 1 | F2 | Cartes portrait agrandies | fait : cartes en 3:2 partout, `sizes` 40vw dès 1024 | /realisations/ 1440 : aucune carte agrandie > 1,15 |
| 2 | F2 | largeur_max dépassée | fait pour les têtes et séquences : `Photo.astro` pose `data-lmax`, `--lmax`, `--hmax` ; diptyque borné (transformation-03 : 500×333, sanitaire-08 : 700×467) ; vues de séquence bornées et centrées (garage-piscine-04 : 603 px à 1024) | mesure `cw ≤ lmax`. Reste : cartes à deux par rangée (transformation-03 et renovation-03 à 637 px sur les pages service) |
| 12 | F2 | Étapes de l'annexe sans texte | fait : `ETAPES_FICHE`, cinq textes propres à la fiche (autres phrases que l'accueil, tirés des sujets). 250 mots : non (Arbitrages) | build |
| 13 | F2 | Héros voilé, maison en chantier | en partie (Arbitrages) : Construire recadré | — |
| 14 | F2 | Reflux au survol | fait (Arbitrages) | 1440 : photos 414 px et noms 32/54 px identiques au repos et au survol des trois volets ; `accueil-survol-1440.png` |
| 15 | F2 | Héros coupé en deux, bande à 1024 | fait : 7/12 – 5/12 à toutes les largeurs ≥ 900, hauteur min(64svh, 40rem), texte centré en hauteur ; photo 597×576 à 1024 (avant : bande verticale) | `renov-1024.png`, scrollWidth = 1024 |
| 16 | F2 | Filtres empilés à 390 | fait : une rangée défilante (55 px) | 390 : haut de la première carte à 379 px |
| 17 | F2 | Bandes du triptyque trop basses | fait : max(26svh, 200px, 36vw), plafond 46svh ; cadrage Construire relevé | 390 : volets de 219 px, haut à 345 / 769 / 1218 (troisième dans le 2e écran) ; 768 : 276 px |
| 18 | F2 | Déroulé et « Bon à savoir » identiques | non fait : données (Arbitrages) | — |
| 19 | F2 | Idée qui s'arrête après l'accueil | non fait : faute de réponses (plafond). L'avant/après du bâtiment en pierre est exclu par le cahier (pas de série vérifiée du même point de vue) | — |
| 3 | F3 | Ligne « Chantier suivi par Eric Depasse » ×9 | fait : retirée des fiches (inexacte au passé) | grep dist : 0 |
| 7 | F3 | Volets bas à 390/768 | fait (n° 17) | — |
| 4, 5, 6, 8, 20–23 | F3 | Variantes de signature, h1, rangée filtrée à 2, page-pauvre, logotype, téléphone, séquence plus courte, vignette du contact | non faits (F3, coût) | — |

Non traité, hors verdict : la séquence du socle sert ses vues avec un `sizes` trop bas pour son cadre presque carré
(recadrage cover), à reprendre dans `Sequence.astro` (socle).

Captures : `/tmp/claude-0/s/467410499116/scratchpad/entreprise-generale-v3-d09/` (temporaire).
