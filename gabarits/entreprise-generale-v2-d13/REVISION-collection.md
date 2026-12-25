# Révision finale d13 « Une question à la fois » (revue de collection, 24/12/2026)

Source : section « d13 » de `data/portfolio-entreprise-generale-v2/REVUE-COLLECTION.md` et défauts communs 1, 2 et 8.
Mesures : script Playwright `mesure.mjs` (scratchpad de la révision) sur le port 6344 ; planches
`qa/revision-collection/planche1.png` (parcours) et `planche2.png` (premiers écrans 1440, mouvement réduit, 390).

| Niveau | Correction | État | Preuve |
|---|---|---|---|
| F0 design | Légende de la vignette du devis (1440) imprimée sur la tuile « Toiture, isolation et façade » | fait | Le timbre de la question 1 (photo absolue de 240 px à droite, ≥ 1280 px) est supprimé : les photos sont maintenant dans les blocs. Chevauchement légende / tuile mesuré : 0 sur accueil et devis, à 1440 et 390. |
| F0 contenu | « Photos : N, chacune légendée » (méta-discours) | fait | Ligne retirée de `realisations/[slug].astro` ; `grep « chacune légendée »` sur dist : 0 page. |
| F1 technique | Débordement de 11 à 12 px des services et réalisations à 390 et 360 | fait | Cause : le glissement latéral d'entrée de la question (`translateX(28px)`) élargissait le document pendant ~1 s au chargement, puis plus rien (0 écart mesuré à 3 s, d'où le silence du contrôle). Amplitude ramenée à 12 px sous 1024 px (sous la marge de page) et `main { overflow-x: clip }`. Mesure au chargement (t = 0) sur 9 pages × 360 et 390 : 18 écarts avant (y compris les nouveaux blocs à vignette), 0 après. |
| F1 design | Premier écran sans photo | fait | Chaque bloc de la question 1 porte la photo de son type (6 photos, `photoService`, posées dans le bloc du socle au chargement, `alt=""` : le libellé nomme le choix) ; « Autre » reste un aplat. Les photos sont en tête du bloc, jamais en fond (règle du DESIGN). 1440 × 900 : 6 vignettes chargées, rangée 1 de 468 à 649 px, rangée 2 jusqu'à 813 px (accueil) ; devis 412-757. 390 × 844 : rangée 1 de 393 à 544 (accueil), 255 à 405 (devis). Mêmes mesures en mouvement réduit. |
| F1 usabilité | Fin en mailto ; budget et échéance en champs texte vides | fait | Budget et échéance passent en tuiles (`radio`) avec les fourchettes du socle (`charger.ts` → `champ('budget')`, `champ('echeance')`), deux par rangée, un clic choisit et avance. Fin : le succès du socle (« Merci, votre demande est envoyée. », résumé, « Modifier ma demande »), puis la méthode, les horaires et l'adresse pour les plans et photos ; plus d'ouverture de messagerie, plus de « Copier la demande ». Parcours à 1440 et 390 : 6 questions, succès affiché, URL inchangée, 0 erreur console. |
| F1 créativité | Même photo de grange immobile de q2 à q6 | fait | L'encart suit maintenant un chantier réel du type choisi, de la question 2 à la question 6 (`SERIE_PAR_SERVICE` dans `demande.ts`, ordre des phases lu dans les sujets d'`actifs.json`) ; chaque nouvelle vue entre avec le rideau existant. Rénovation, mesuré à 1440 et 390 : q2 transformation-01 (avant travaux) → q3 01 → q4 transformation-02 (isolation) → q5 02 → q6 transformation-03 (grange rénovée). Fiches : les photos du chantier dans l'ordre avant / chantier / fini ; services : la série du type sans les photos déjà sur la page. |

## Non fait, et pourquoi
- Envoi vers une vraie boîte de réception : la maquette n'a pas de point de réception ; le succès est celui du socle
  (simulé, événement `formulaire:succes` prêt pour l'outil du client). Rien n'est promis sur un délai de réponse.
- Vignette « Aménagements intérieurs » (sanitaire-08 recadrée, surtout le miroir) : peu lisible à 314 px de large,
  laissée telle quelle (une ligne `object-position` à essayer si une revue la relève).

## Contrôle
`controle-gabarit` (après le rebuild par `scripts/build-site.mjs`) : 21 pages, **0 FAIL**, 20 WARN (page-pauvre 16, cliche-metier 3, image-surdimensionnee 1), `qa/controle-revision.json`. Avant : 0 FAIL, 25 WARN.
