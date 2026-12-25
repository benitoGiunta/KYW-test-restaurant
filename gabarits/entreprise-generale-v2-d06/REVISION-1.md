# REVISION-1 · entreprise-generale-v2-d06 (24/12/2026)

Verdict traité : `JURY-1.md` (A_REVISER, note stricte 6.6). Contrôle final : **0 FAIL**, 24 WARN
(`qa/controle-revision.json` : page-pauvre 17, cliche-metier 4 « devis gratuit » donnée du client,
epinglage-trop-long 2 justifiés, phrases-copiees-accueil 1 sur /devis/).
Preuves : script Playwright maison (`launch` de browser.mjs), captures 1440×900, 1024×768, 768, 390, mouvement réduit ;
grep sur `dist/gabarits/entreprise-generale-v2-d06/`.

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 12, 13, 8 | F1/F3 | Pile de l'accueil et de /realisations/ : un **palier de lecture** (`--palier` 18 vh) avant chaque aplat entrant, puis montée en 30 vh, repos 12 vh ; contenu calé en haut de l'aplat (`align-content: start`), réserve d'un onglet en bas pour l'onglet entrant ; pas du script de clic = pas + palier. | fait | h1 « lisible » (elementFromPoint, 3 coins) à 0, 10 et 17 % d'écran à 1440 et 1024 ; aplats 02 à 05 posés et leur phrase lisible à 50, 100, 150, 200 % ; débord des aplats 0 (pas de repli en flux). Course 204 vh (accueil) / 156 vh (index) : WARN gardé, le contenu change tous les 48 vh (exception 250 vh). |
| 1, 15 | F1 | /devis/ « Ce qui suit votre message » : étapes 1 et 3 = `methode[].texte` ; étape 2 = « Devis gratuit : nous vous conseillons et établissons un devis gratuit, clair et détaillé. » (réponse de FAQ sans le « Oui. Parlez-nous… »). | fait | grep « Oui. Parlez » dans /devis/ : 0. WARN phrases-copiees-accueil (3 phrases de la méthode, aussi à l'accueil) accepté : le jury demande ces textes. |
| 2, 16, 4, 5 | F1/F2 | Pages de service : la liste des capacités BCE et sa source sont retirées ; sous l'onglet de l'engagement, sa phrase, un chantier de ce service (« Sur nos chantiers : … », lien) et une photo de ce chantier différente de la liste. Source retirée aussi de /entreprise/ (le registre reste en bas, en une ligne). | fait | grep « KBO Public » dans dist : 0 fichier. Capture services/renovation 1440. |
| 17, 7 | F1/F2 | /devis/ : l'étape numérotée « 3 Photos et plans » est supprimée ; la phrase « Photos ou plans : envoyez-les à … » reste juste au-dessus du bouton, hors numérotation. | fait (forme « note ») | Le socle n'a aucun champ fichier (Formulaire : garantie du socle, maquette sans réception de fichiers) : option « note » du critique appliquée. |
| 14, 21 | F1/F2 | Fiches : première photo pleine largeur (16/9), les suivantes en 2 colonnes dès 600 px qui remplissent la rangée (dernière paire incomplète en pleine largeur). Bâtiment en pierre : avant / pendant / après en grand et légendés. | fait | Capture 768 : photo 1 sur toute la largeur, 2 + 2 photos ; 0 débord. La demande, la commune : absentes du dossier (null), non inventées. |
| 3 | F2 | Légende « Avant travaux : … en cours » : « en cours » n'est plus ajouté quand le sujet dit déjà l'état (avant, rénové, terminé, posé, en construction). | fait | grep « Avant travaux[^<]*en cours » : 0 ; « Grange rénovée : parement en pierre » sans « en cours ». |
| 22 | F2 | Légendes courtes (sujet jusqu'à la 1re virgule / parenthèse / point-virgule, le reste dans l'alt) ; sous-titre de l'accueil réécrit pour le visiteur ; chapeau « Cinq engagements… puis qui fait les travaux… » retiré de /entreprise/. | fait | Captures accueil, /realisations/. |
| 18 | F2 | Règle de couleur unique : une teinte = un engagement ; chaque service et son type de réalisation prennent la teinte de l'engagement qu'ils portent (extensions → ocre/04, toiture-façade → sapin/01). Écrite dans DESIGN.md. | fait | Capture /realisations/ réduit (extension en ocre). Sapin partagé par toiture-façade et extérieur, tous deux liés à l'engagement 01, lien affiché. |
| 19 | F2 | Héros : H1 jusqu'à 84 px (69 à 1440 dans sa colonne), la longère saigne sur la moitié droite, toute la hauteur de l'aplat (cover, source 1600 px, pas d'agrandissement), légende sur bandeau sapin. | fait | Captures 1440 et 1024 (y = 0) ; 390 inchangé (flux). `apercu.png` recopié. |
| 20 | F2 | Accueil, services : liste à filets remplacée par six cartes à onglet coloré (teinte de l'engagement), photo du service, inclus, « Engagement 0n : … ». | fait | Capture accueil réduit 1440. |
| 23 | F2 | /entreprise/ : photo de l'équipe au travail (deux ouvriers sur les fondations) à côté des lignes de l'équipe ; capacités en une ligne courte, sans source. Les cinq phrases d'engagement restent : le cahier les exige mot à mot sur cette page. | fait (en partie) | Capture /entreprise/ 1440. |
| 24 | F2 | Mouvement réduit : vignettes en `auto-fit` (les familles de deux chantiers remplissent la largeur). | fait | Capture /realisations/ réduit 1440. |
| 25 | F2 | Libellés d'onglets à 18 px, numéro en Literata 28 px. | fait | Captures pile. |
| 6 | F2 | /devis/ : chaque groupe est un onglet d'intercalaire (teinte, numéro 01/02, titre) posé sur un filet de 6 px de la même teinte. | fait | Capture /devis/ 1440. |
| 9, 26 | F3 | Accueil 640 à 1279 : quatre chantiers en 2 × 2. | fait | 1024 : tops 3449, 3449, 3921, 3921. |
| 10, 28 | F3 | Horaires une seule fois (pied de page) : retirés du contact de l'accueil, de /devis/ et de /zone/. | fait | « lundi au vendredi » : 1 occurrence sur /devis/ et /zone/. |
| 27 | F3 | Onglet tranché sous l'en-tête à 100 % : c'est la sortie de la scène collante. | non fait | Coût > une ligne. |
| 11 | F3 | Vignette « Annexe bardée de bois » (détail de sous-face). | non fait | F3 hors budget ; `autreVue` à revoir pour ce chantier. |

## Mots visibles
Fiches 117 à 145 mots (légendes raccourcies), services 145 à 206, /entreprise/ 198, /zone/ 145 : WARN page-pauvre, aucun
sous le seuil de FAIL ; pas de texte inventé pour compenser.
