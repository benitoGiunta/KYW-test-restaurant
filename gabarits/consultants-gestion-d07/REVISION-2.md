# Révision 2 · consultants-gestion-d07 (verdict A_REVISER, note stricte 6.95, étalon en dessous)

Mesures : scripts maison dans le scratchpad (`cap.mjs`, `cap2.mjs` : captures ciblées accueil / bande cession ouverte
à 1440×900, 1024×768, 390×844, normal et réduit ; études de cas, cabinet, fiches, contact, proposition ; `m390.mjs` :
hauteurs du panneau ouvert à 390). Build OK. controle-gabarit : **0 FAIL**, 12 WARN (phrases-copiees-accueil 12 ;
image-surdimensionnee disparue) → `qa/controle-revision.json`. `apercu.png` recopié (signe « + » sur les bandes).

Étalon « en dessous » : la signature est prolongée sous le héros avec ses propres aplats (bandes d'encre du conseil,
histoires en aplats de leur couleur, bande d'encre du chiffre), sans effet ajouté ni changement de direction.

| # | Niv. | Correction | État | Preuve / pourquoi |
|---|---|---|---|---|
| 1, 11 | F0 | Liens « Lire le cas » faux au registre | fait | `casDe` lie par égalité exacte du titre de l'opération et du titre du cas (`references[].titre` = `transactions[].titre`), plus aucun mot du nom. dist : cession → Entreprises Denis, Synaco, Yvelec, Fidusud (chacun sur sa propre ligne) ; Trivium, Loicq, GFS sans lien ; acquisition → seule « JM Stassart rejoint le Groupe SI-HBEL » mène au cas, SOTRAGI sans lien. |
| 2 | F1 | « Au total : 23 transactions » | fait | « Au total » retiré ; même libellé qu'à l'accueil (« 23 transactions M&A réalisées » + source FUSACQ 2025 en légende), en grand. |
| 12 | F1 | Accueil : la page redevient un gabarit sous les bandes | fait | Conseil financier en quatre bandes d'encre pleine largeur, question en grand corps (46 px à 1440, sous le h1 de 72 px), nom souligné à gauche ; histoires en aplats de leur couleur (3 colonnes ≥ 900 px) ; bande d'encre « 23 transactions M&A réalisées », chiffre à 68 px à 1440 (sous le h1) ; associés : titre à gauche, trois portraits sur 9 colonnes. |
| 13 | F1 | Histoires d'une ligne (/etudes-de-cas) | fait | Cas dépliés (plus de `details`) : client + secteur à gauche, puis « La situation / Ce que Closing a fait / L'issue » tirés de `contexte`, `intervention`, `resultat` (rien d'ajouté ; R-Medic sans issue publiée : deux blocs). Aucun cas trop mince pour une ligne de registre (contexte ≥ 203 caractères pour tous). |
| 14 | F2 | Bandes sans signe d'ouverture | fait | « + » en Clash Display à droite de chaque bande (accueil), « − » sur la bande ouverte ; idem sur les bandes dépliables de /expertises (`summary::after`). Pas de flèche (consigne 20). Filets : signe masqué. |
| 15 | F2 | /cabinet : vignettes, noms coupés, fiches vides | fait | Grille de portraits (6 colonnes ≥ 1200 px : 6 + 5 ; 2 colonnes à 390), même largeur pour tous (200 px, plus petite `largeur_max`), nom (18 px, une ligne) et fonction sous l'image, puis première phrase du parcours, parcours replié, liens. Les trois personnes sans bio : portrait + nom + fonction + liens, fiche compacte. |
| 16 | F2 | Titres de fiche sur 3 à 5 lignes | fait | Mesure du h1 portée à 30 ch, pleine largeur ; repères en rangée dessous (auto-fit 15 rem). h1 sur 2 lignes à 1440 (cession, levée de fonds, transmission). |
| 17 | F2 | Filet des repères collé au bouton (768, 390) | fait | Repères 40 px sous le bouton (marge 5u) : écart mesuré 64 px à 1440, 41 px à 390. « Sans engagement » n'a plus de filet dessous (correction 25 réglée du même coup). |
| 18 | F2 | « 15 opérations au registre » sans suite (390) | fait | Le titre est un lien vers `/expertises/<id>/#registre` à toutes les largeurs. |
| 19 | F2 | Radios qui semblent toutes cochées | fait | Cercle vide (bord 2 px, couleur du texte) au repos, point plein + cadre de 4 px sur l'option choisie (blanc sur le bleu) ; capture /contact 1440 et /proposition 390. |
| 20 | F2 | Moitiés droites vides (cas, portraits) | fait | Cas : récit en deux colonnes ≥ 1200 px (situation à gauche, action + issue à droite) ; portraits des associés étendus sur 9 colonnes. |
| 21 | F2 | Colonne « Rôle du cabinet » vide (levée de fonds) | fait | Colonnes Rôle et Histoire masquées quand aucune ligne n'a de valeur (levée de fonds : Opération / Secteur / Histoire). |
| 22 | F2 | Carte « Votre histoire, peut-être » | fait | Sortie de la grille : une ligne sous les trois histoires, « Transmission familiale : aucun cas publié à ce jour. Voir comment ce dossier se mène ». |
| 3 | F3 | Articles et élision | fait | « Tout sur la cession / l'acquisition / la transmission familiale / la levée de fonds » ; « Lire l'histoire d'Yvelec » (`de()`). |
| 4 | F3 | Histoires 3 + 1 à 1024 | fait | Trois histoires sur trois colonnes (la quatrième est la ligne de la correction 22). |
| 5 | F3 | Bande ouverte à 1024×768 dépasse | fait | Sous 1200 px et sous 800 px de haut, les étiquettes de secteurs sont masquées (le titre mène au registre) : bas du dernier filet 739 ≤ 768 (825 avant). 390×844 : interligne du panneau ramené à 16 px, panneau 34 px plus court. |
| 6, 26 | F3 | Numéro « 0476767600 », « linkedin » | fait | Affiché « 0476 76 76 00 » (lien `tel:` inchangé) ; pied : nom du réseau avec sa graphie (« LinkedIn »), table `RESEAUX` dans PiedSite.astro. |
| 7 | F3 | Vides : associés à 1440, formulaires | fait en partie | Associés : réglé (12). Blanc à côté des formulaires de /contact et /proposition : non fait (aucune donnée supplémentaire à y poser sans redite). |
| 8 | F3 | Numéro remplacé par « Appeler » sous 1280 | non fait | En-tête du socle trop serré à 1024 (déjà écrit en révision 1). |
| 9 | F3 | Cas repliés / phrases copiées | fait / non fait | Cas dépliés (13). 12 WARN phrases copiées : questions mot pour mot voulues par le cahier. |
| 10, 27 | F3 | Portraits surdimensionnés à 390 | fait | Portraits des associés agrandis (sizes 22vw / 30vw) : WARN image-surdimensionnee disparu au contrôle. |
| 23 | F3 | Aplat vide sous le dossier ouvert (768, 1024) | fait en partie | Hauteur réduite à 1024 (5) ; composition à 1440 différente gardée (le formulaire n'entre dans la bande qu'à partir de 1200 px, choix de la révision 1). |
| 24 | F3 | « , Synaco » en début de ligne | fait | Virgule dans un `span` insécable avec le nom qui la précède. |
| 25 | F3 | Habits de commande | fait | « Sans engagement » sans filet dessous (17) ; avertissement de /proposition en filet gauche de 6 px au lieu d'un cadre. |

Vérifications : scrollWidth = largeur à 1440, 1024, 390 sur toutes les pages capturées ; bande ouverte identique en mouvement
normal et réduit (bas des filets 722/766/810/854 à 1440×900 dans les deux cas).
