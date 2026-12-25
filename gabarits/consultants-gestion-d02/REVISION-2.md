# REVISION-2 · consultants-gestion-d02 (verdict JURY-2 : A_REVISER, 6,75)

Build : `pnpm build:site gabarits/consultants-gestion-d02` OK (15 pages). Contrôle : `qa/controle-revision.json` :
**0 FAIL**, 7 WARN (page-pauvre ×4, phrases-copiees-accueil ×3). Un passage intermédiaire avait 4 FAIL
(secteur des onglets en ellipse = texte-hors-ecran, et un chevauchement à 1440) : corrigés (secteur à la ligne, onglets rehaussés).
Preuves : `qa/revision-2/` (captures 1440 / 1024 / 768 / 390 / 360, bascule figée à 170 ms, mesures du script Playwright).
`apercu.png` n'est pas recopié : le haut de l'accueil a changé (H1, onglets). À reprendre depuis `qa/revision-2/accueil-1440.png` à la prochaine passe de captures.

| # | Niv. | Fait ? | Ce qui a été fait · preuve |
|---|---|---|---|
| 11 | F1 | fait | Une seule nature par dossier : celle du registre quand le dossier y figure (`nature()` dans `data/metier.ts`), sinon l'expertise. Solidfog = « Rapprochement », Omega Group = « Rachat par la direction » dans le tiroir, la fenêtre, l'index et les fiches. Ils restent liés à la fiche Cession (côté cédant). Les comptes du registre (15 cessions, 3 rapprochements, 1 rachat par la direction) sont inchangés et concordent. Grep dist : `data-nature` donne 4 cession, 1 rapprochement, 1 rachat, 2 levée, 1 acquisition. |
| 12 | F1 | fait | Fiches sous 768 px : une seule rangée d'intercalaires qui défile (`nowrap`, `overflow-x`, `scroll-snap`). Un script amène l'onglet courant en vue. Mesures à 390 et 360 : écart onglet actif / chemise = 0 px, actif visible, `scrollWidth` égal à la largeur. `fiche-390.png`. |
| 13 | F1 | fait | Fenêtre au téléphone : barre kraft sur toute la largeur (onglet du client et Fermer), Précédent / Suivant fixés en bas en deux moitiés. Mesure : barre de 390 px, bas de Précédent à 900 = bas de l'écran. `signature-390-100.png`. |
| 1 | F1 | fait | Portraits de /cabinet : 200 px d'image (+ 2 × 10 px de cadre de tirage), soit la largeur servie (mesure : 220 px de boîte). |
| 14, 6 | F2/F3 | fait | Pendant la bascule, la feuille porte le titre, le secteur et l'année, puis la première phrase du contexte. `.tiroir__boite { overflow: clip }` : la chemise reste dans les parois. `signature-1440-50.png`, `signature-390-50.png`. |
| 15 | F2 | partiel | Second geste du classeur : /etudes-de-cas a maintenant des onglets-filtres par opération et un index collant. Les fiches peu documentées gagnent des « chemises voisines », et la fin de fiche est une chemise. Non fait : registre de l'accueil en intercalaires filtrables et méthode en cinq chemises (plafond de réponses). |
| 16 | F2 | fait | Intertitres sous 28 px (feuilles, h3, titres des chemises) : Fraunces 600, `opsz` 18, approche +0,005 em. Le H1 garde sa finesse. |
| 17 | F2 | partiel | Fiches sans dossier (évaluation, reporting, montage, conseil stratégique) : bloc « Les autres chemises de la famille » avec les résumés réels, puis fin en chemise avec phrase complète et Appels (plus de ligne nue). Pas d'associé référent : la donnée est absente, ajoutée à `client/a-demander-au-client.md`. Le déroulé n'existe pas pour ces expertises : rien d'inventé. |
| 18 | F2 | fait | /etudes-de-cas : filtres Tous (9) / Cession (4) / Rachat par la direction (1) / Levée de fonds (2) / Acquisition (1) / Rapprochement (1), en CSS seul (radio + `:has`). Chaque résumé est la première phrase entière du résultat (0 texte coupé mesuré). Aucun dossier déplié d'office (le lien `#id` déplie toujours). |
| 2, 19 | F2 | fait | /etudes-de-cas à 1024 px et plus : chemises sur 80 → 1048 et index collant des neuf dossiers sur 1088 → 1360 (mesure à 1440). Plus de tiers vide. `etudes-1440.png`. |
| 20 | F2 | fait | Héros : `grid-template-rows: auto 1fr`. Les actions suivent le chapô (écart mesuré : 67 px, contre environ 200 avant). |
| 21 | F2 | fait | H1 : « Cabinet de conseil en transmission d'entreprise à Namur ». Le chapô garde « Neuf dossiers accompagnés par Closing » (une seule fois). |
| 22 | F2 | fait | Menu à 390 : onglets kraft, page courante marquée (chant brun et graisse, `aria-current`), Appeler et Demander un entretien en bas du panneau (mesure : bas à 804 px). `menu-390.png`. |
| 23 | F2 | fait | Entre 1024 et 1199 px, le tiroir prend toute la largeur sous le texte. Onglets réorganisés en deux lignes (client, puis nature · secteur) et rehaussés (78 / 84 / 100 px). Mesure à 360, 390, 768, 1024 et 1440 : 0 client coupé, 0 onglet qui déborde. `accueil-1024.png`. |
| 3 | F2 | fait | /proposition : les trois parties du formulaire sont portées par de vrais onglets de chemise (kraft, coins hauts, chant sous l'onglet), sans faux onglets de navigation. `proposition-1440.png`. |
| 4, 24 | F3 | fait | La cote de façade devient un simple intertitre en capitales discrètes : plus de plaque ni de poignée. |
| 25 | F3 | fait | Yvelec reste levé au repos, sans chant brun. Le chant est réservé au survol, au focus et au dossier ouvert. |
| 26 | F3 | fait | « Thierry Dehout, fondateur, expert externe » avant la preuve (grep dist). |
| 8, 27 | F3 | non fait | Parcours de Bethume et Pirotte, parcours et e-mail de Peters : données absentes. Demandés au client. |
| 5 | F3 | non fait | Équilibre de la double page Cession : non repris (plafond de réponses). |
| 7 | F3 | non fait | Inclinaison du tiroir : refusée par la règle « aucun texte sous transformation 3D au repos » (DESIGN.md). |
| 9 | F3 | non fait | « valeur ajoutée » vient du texte client. Le conflit sur la mention FUSACQ n'est pas arbitré. |
| 10 | F3 | non fait | Longueur des fiches admise par le cahier. Questions « Avant d'en parler » ajoutées à la liste à faire valider. |
| 28 | F3 | non fait | phrases-copiees-accueil reste en WARN (registres par type, repris par construction). |
