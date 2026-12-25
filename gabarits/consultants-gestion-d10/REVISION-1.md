# Révision 1 · consultants-gestion-d10 « Le rapport de gestion » (25/12/2026)

Entrée : verdict calculé `JURY-1.md` (A_REVISER, note stricte 6,65), `jury/p1/PREUVES.md`, `jury/p1/CRITIQUE.md`.
Sortie : build OK, `qa/controle-revision.json` (voir la fin). Preuves : script Playwright maison (`launch` de
browser.mjs), 1440×900 et 390×844, mouvement normal et réduit, mesures getBoundingClientRect / styles calculés.
Captures de travail dans le scratchpad (`consultants-gestion-d10/`), apercu.png recopié (le haut de l'accueil a changé).

## F1

| # | Correction | État | Preuve |
|---|---|---|---|
| 7 | Flèche « Sommaire » → note sans rapport | **Fait.** Entourage et flèche retirés de « Sommaire ». Au premier écran, la flèche part désormais du souligné « 28 opérations publiées en 2026 » (fin du chapô) et va jusqu'à la note 1, qui donne ce chiffre entouré, sa période et sa source. Section 3 : souligné « dossier de (re)financement » → note de la publication « invests » (inchangé, cohérent). | 1440 : souligné x 239-510, flèche x 524-828, note x 835 (même y 2694 ± 6, mesuré). |
| 8 | /cabinet note 1 « Fondé en 2009 » + FUSACQ | **Fait.** Note titrée « Classement FUSACQ 2025 », 23 entouré, libellé « transactions M&A réalisées en 2025 », « chiffre déclaré par le cabinet », puis « le registre de ce site compte, lui, 28 opérations publiées en 2026 » avec lien. La fondation reste dans la fiche (Fondation 2009). | grep dist cabinet. |
| 9 | Dossier annoté absent hors accueil | **Fait.** Fiches de transaction : note 1 = nombre d'opérations du type entouré (cession 15, acquisition 5, levée 4). Fiches de conseil : nouvelle note « Un cas du registre » (titre réel d'une transaction du type que la section appuie, étape du déroulé publié entourée) ; reporting : la section 1 qui cite « le reporting périodique », entouré. /cabinet : 23 FUSACQ entouré. /etudes-de-cas : total du premier groupe (cessions, 15) entouré. Les traits se tracent à l'ouverture (voir 21). | Captures cession, évaluation, reporting 1440/390. |
| 10 | Notes de marge illisibles | **Fait.** Notes en 16 px, encre #1A1A1A (au lieu de 15 px #5E5A52), mesure 40 ch, grille texte/notes 3fr/2fr (au lieu de 6/3) : colonne de note 318 px à 1440. | styles calculés : `16px rgb(26,26,26)` sur toutes les pages mesurées. |
| 11 | Premier écran sans pièce forte | **Fait.** h1 96 px à 1440 (38 px à 390), toujours le plus grand texte ; dans la marge droite, note 1 avec « 28 » entouré (64 px) relié au chapô par la flèche. | Capture `_-1440.png` = apercu.png. |
| 12 | 28 vs 23, lignes « 2026 » | **Fait.** Les 28 transactions du dossier sont toutes des publications de 2026 (vérifié : `annee` = 2026 pour les 28, dossier.md). Chaque mention porte sa période et sa source : « 28 opérations publiées en 2026 » (registre, site du cabinet) / « 23 sur l'année 2025, classement FUSACQ 2025, chiffre déclaré par le cabinet », côte à côte dans la note 1 de l'accueil, la note 7 de l'annexe A, la note 1 du cabinet et le chapô du registre. L'année est passée des lignes au titre du registre. | grep dist. |

## F2

| # | Correction | État | Preuve |
|---|---|---|---|
| 1 / 13 | /proposition, biographie de T. Dehout sous « Confidentialité » | **Fait.** La note « Confidentialité » ne garde que l'avertissement, le téléphone et l'entretien. Nouvelle note titrée « Aide publique : chèques-entreprises » (« pour la dernière question du formulaire »), posée en bas de colonne à hauteur des champs facultatifs. | 1440 : bouton de dépli y 1452, note y 1478. |
| 2 | Note 1 du cabinet | Fait (voir 8). | |
| 3 | /cabinet 390 : mot coupé, colonne étroite | **Fait.** `hyphens: auto` (lang fr-BE) sur les parcours ; sous 600 px le portrait passe au-dessus du texte (une colonne pleine largeur) ; parcours repliés (voir 18). | Capture `_cabinet_-390-pleine.png`, scrollWidth 390. |
| 4 | Signature partielle sur image fixe | **Fait.** 50 % : la note 6 des transactions porte le 15 (cessions) entouré, collante à côté de la liste ≥ 900 px. Annexe : chiffres 88 px à 1440 (au lieu de 72), total au même corps, h1 96 px reste au-dessus. 0 % : flèche + 28 entouré. | Capture `_-1440-p50.png` (15 entouré à droite). |
| 14 | Liste des cinq qualités répétée sur les fiches | **Fait.** Note des atouts retirée des fiches ; remplacée par la note propre à la section (cas du registre ou renvoi). Les atouts restent sur /cabinet. | grep « Ce que le cabinet met en avant » dist/expertises : 0. |
| 15 | Fiches de conseil pauvres | **Fait en partie.** Nouvelle section « Ce que la section remet » (reformulation du résumé publié) et « À réunir pour le premier entretien » (conseil rédigé, aucun fait sur le cabinet, « rien n'est à envoyer avant »), plus l'exemple du registre. **Durée non affichée** : absente du dossier (règle 2) ; ajoutée à `client/a-demander-au-client.md`. Mots : reporting 267 (WARN page-pauvre restant), les trois autres au-dessus de 300. | controle-revision.json. |
| 16 | « Page 1 » sur les fiches | **Fait.** Folio retiré des fiches ; il ne reste qu'à l'accueil, où il compte en continu (Page 1 à 8). | 0 `.folio` hors accueil (mesuré). |
| 17 | Portraits en vignettes délavées | **Fait.** 120 × 160 px (au lieu de 72), cadrage `object-position: 50% 22%`, `contrast(1.15)`, sources 240/360 w. | Mesure `.vignette` 120×160 accueil et cabinet. |
| 18 | Douze biographies intégrales | **Fait.** Tableau d'équipe (nom → ancre, rôle, téléphone) en tête, puis chaque parcours réduit à sa première phrase + dépli « Lire le parcours complet » (`details`). | Capture cabinet 390. |
| 19 | Registre à plat | **Fait.** Registre groupé par type en lignes dépliables (cession ouverte), compte de chaque groupe, ligne de total en filet double. | Captures études de cas 1440/390. |
| 20 | Dix champs pour « quelques phrases » | **Fait.** Les 4 champs facultatifs (téléphone, fonction, échéance, aide publique) sont repliés derrière un bouton « Ajouter des précisions (4 champs facultatifs) » inséré à leur place par un script de page (aria-expanded, focus au premier champ à l'ouverture) ; sans script, tout reste visible. Formulaire du socle inchangé. | 4 champs masqués mesurés à 1440 et 390. |
| 21 | Aucun mouvement ni survol | **Fait, dans M0 (« quasi statique »).** Entourages et flèches se tracent une fois à l'ouverture (balayage `clip-path`, 0,75 s), soulignés par `background-size` ; CSS seul, aucun script ; en mouvement réduit tout est posé d'emblée. Survol au stylo étendu aux liens `.lien`, liens des notes et des tableaux, boutons secondaires. Pas de déclenchement au défilement : une capture pleine page montrerait des traits non tracés. | Captures normal / réduit identiques après la pose (accueil 1440 et 390). |

## F3

| # | Correction | État |
|---|---|---|
| 5 | Équipe en tableau | Fait (voir 18). |
| 6 | Téléphones en formats différents | Fait : tous en « +32 4xx xx xx xx » (insécables) sur /cabinet. |
| 22 | Appels de note absents à 1024/1440 | Fait : renvois visibles à toutes les largeurs, sauf là où une flèche relie déjà le texte à sa note (premier écran, section 3, ≥ 900 px). |
| 23 | Fil d'Ariane à 360/390 | Fait : sous 480 px, le dernier maillon d'un fil à trois niveaux (déjà le h1) n'est pas affiché. |
| 24 | Bande kraft sous le pied en réduit | Non traité : c'est le liseré kraft du feuillet (`margin-bottom: var(--lisere)` du pied), présent dans les deux états ; aucune différence de code entre normal et réduit. |
| 25 | « linkedin » | Fait : libellé du réseau normalisé dans le pied (LinkedIn). |

## Contrôle
`scripts/q.sh consultants-gestion-d10r1-ctl2 node scripts/controle-gabarit.mjs consultants-gestion-d10 --port 5498 --data data/portfolio-consultants-gestion/ --json gabarits/consultants-gestion-d10/qa/controle-revision.json`
→ **15 pages, 0 FAIL, 1 WARN** (page-pauvre /expertises/reporting/ 267 mots : fiche de conseil peu documentée, aucune donnée de plus au dossier ; 4 WARN page-pauvre avant la révision). Les WARN intermédiaires (lexique « exemple », cibles de 22 px dans le tableau d'équipe) ont été corrigés (« Un cas du registre », liens de tableau à 24 px).
