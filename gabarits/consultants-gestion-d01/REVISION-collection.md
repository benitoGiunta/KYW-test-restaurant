# Révision finale (revue de collection) · consultants-gestion-d01 · 25/12/2026

Entrée : section « d01 » de `data/portfolio-consultants-gestion/REVUE-COLLECTION.md` (§ 7) et défaut commun 3.1
(méta-discours sur l'origine des chiffres). Mesures : script Playwright ciblé (scratchpad
`consultants-gestion-d01r/mesure.mjs`), à 1440×900, 1024×768 et 390×844, en mouvement normal et réduit, port 5480.

| # | Niv. | Correction | État | Preuve |
|---|------|------------|------|--------|
| 1 | F0 contenu | Chapô de l'accueil sans méta-discours ; légende d'une ligne « Opérations 2026 » au lieu des explications sur 23 et 28 | **fait** : le chapô devient « Closing, conseil en transmission et finance d'entreprise depuis 2009. » ; « Chiffre déclaré par le cabinet. » et le paragraphe `chiffre__ecart` (23 contre 28) sont retirés ; la barre du registre porte « Opérations 2026 · 28 opérations » (légende visible à l'accueil, `caption` = « Opérations 2026 ») ; « Source : FUSACQ 2025 » reste sous le 23. Même nettoyage pour la meta description (« Les 28 opérations 2026 de Closing… »), la 404 (« opérations publiées ») et la note des fiches sans registre (« étapes publiées ») | grep des 13 formules interdites (3.1 b) sur tout `dist/gabarits/consultants-gestion-d01/` : 0 page ; « Source : FUSACQ 2025 » : 1 fois à l'accueil |
| 2 | F0 design | Ouvrir une ligne ne doit plus rétrécir les colonnes | **fait** : cause = `colspan` de 5 (et 4 en fiche) pour 4 (et 3) `<col>` depuis le retrait de l'année ; en `table-layout: fixed` la colonne fantôme prenait ~1/3 de la largeur. `colonnes = avecOp ? 4 : 3` (`components/Registre.astro` l. 18). Le panneau était déjà dans une cellule `colspan`, largeurs fixes du `colgroup` inchangées | Somme des cellules de la ligne 01, ouverte : avant 923/1360 px à 1440 (68 %), 679/962 à 1024 (71 %) ; après 1360/1360 et 962/962, en normal et réduit ; panneau 1352 et 954 px (inchangé) |
| 3 | F1 contenu | /proposition/ : chapeaux « Transactions » et « Conseil financier » sans rien dessous | **fait** : chaque famille liste ses expertises en liens (même liste que l'accueil, f° 02) | capture 1440 : 4 + 4 liens sous les deux chapeaux |
| 4 | F1 contenu | Paragraphe d'expertise doublé (reporting, montage-financier, conseil-financier-strategique, evaluation) | **fait** : (a) le résumé d'une expertise voisine déjà cité dans « Dans les autres missions du cabinet » n'est plus répété dans la liste des voisines ; (b) la question du dirigeant (`problemes[0]`), déjà en tête de fiche, n'est plus recopiée dans « Votre dossier » | phrases de plus de 40 caractères répétées dans le HTML : reporting 2 → 0, montage 2 → 0, conseil stratégique 2 → 0, évaluation 0 → 0 (sa question de 40 caractères pile, doublée, est retirée aussi) |
| 5 | F1 design | Ligne surlignée en chartreuse visible au premier écran à 1440 et 390 (cahier) | **fait**, en conciliant le jury p2 (pas de ligne « sélectionnée » au repos) : la première ligne retenue porte un trait de surligneur (bande chartreuse à mi-hauteur, pleine longueur ; sous 860 px, la cellule de l'intitulé seule), distinct du fond plein de la ligne ouverte, du survol et du focus. Après un filtre, le trait passe sur la nouvelle première ligne et se retrace (0,55 s, coupé en mouvement réduit). Vaut aussi pour le registre des fiches | bas de la ligne marquée : 372 px à 1440×900, 434 à 1024×768, 567 à 390×844 (premier écran) ; filtre « cession » : 15 lignes, 1 seule marque, sur la n° 03 = première retenue ; 0 erreur console, scrollWidth = largeur partout |

## Contrôle

- Build OK (`scripts/build-site.mjs gabarits/consultants-gestion-d01`, 15 pages).
- `controle-gabarit` : **0 FAIL**, 7 WARN (`qa/controle-revision.json`, recopié dans `controle.json`) : `page-pauvre` 6
  (fiches à 240-296 mots pour un seuil de 300 ; avant : 2), `phrases-copiees-accueil` 1 (cession, inchangé). La hausse
  vient du retrait des doublons demandés (correction 4, environ 6 à 40 mots par fiche). Non compensé : le défaut commun 3
  interdit de remplir sans donnée, et le dossier n'a pas d'autre matière pour ces expertises.
- `apercu.png` recopié (haut de l'accueil changé : chapô et légende).
