# avocats-d01 « Fardes tirées » : jury, passe 2

Estimation, sans lien avec Awwwards. **Auto-notation (`self`)** : l'outil Agent n'est pas disponible dans cette
session, donc pas de critique neuf. La note vient du juré lui-même, à partir des preuves seulement : captures, mesures,
texte des pages servies. Je n'ai lu ni le code source, ni DESIGN.md, ni JURY-1, ni REVISION-1. 11 pages, le 2026-12-23.

Preuves :
- `QA-jury2.md` et `.shots-avocats-d01-jury2/{home,gabarits-item,404}/` (shoot --crawl --nav) ;
- pleines pages bureau 1440 et mobile 390 que j'ai prises sur le port 4501 :
  `.shots-avocats-d01-jury2/pages/{d,m}-{avocats,contact,exposer,honoraires,mentions,matieres_famille,memos_…}.png`
  et `d-404-gabarit.png` ;
- mesure des débordements sur mobile (`.logs/jury2-d01-ov.log`) ;
- planche étalon : `.shots-avocats-d01-jury2/etalon-d01-stripe.png`.

**L'idée, telle que je la lis :** un tiroir de dossiers suspendus vu en plongée. Chaque onglet est une vraie question de
client, une cote de couleur par matière permet de changer de tiroir, et le visiteur « tire un dossier » pour lire
l'extrait ou exposer sa situation.

**Note pondérée stricte : 7,08** (0,4 × 7,0 + 0,3 × 6,8 + 0,2 × 7,6 + 0,1 × 7,2)
**Estimation jury : environ 8,2** (note stricte + 1,1)
**Bande (selon l'estimation) :** Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | `home/d-01-hero` : le tiroir en perspective est une image forte à lui seul. Le titrage est un serif display, les onglets sont en serif italique, les cotes en grotesque capitales. Palette noir, kraft et 9 couleurs de cotes, tenue sur toutes les pages (`pages/d-memos_…` : la carte du mémo prend la couleur de sa matière). Juste sous le hero, la page retombe dans le gabarit courant : `home/d-03-scroll` montre un bloc de 4 colonnes « Exigence, Expertise, Performance, Formation » sans composition. Dans `home/d-06-scroll`, la moitié droite de la bande Honoraires est vide. `pages/d-avocats`, `d-contact` et `d-mentions` sont plates. Le pied de page fait 11 px, très dense. |
| Usabilité (30 %) | 6,8 | Navigation claire, CTA jaune dans l'en-tête sur toutes les pages, barre « Appeler · Exposer ma situation » collante sur mobile. LCP mobile 988 ms (accueil) et 840 ms (matières), CLS 0, 60 fps, lien d'évitement en premier (`keyboard.stops[0]` = « Aller au contenu »), focus visibles, `reduced.hiddenText` 0. **Mais sur mobile, `pages/m-exposer` est rognée à droite** : `.farde` mesure 421 px dans un écran de 390, et le `overflow-x: clip` du body coupe environ 47 px. Cela coupe l'avis de secret professionnel, le libellé « Partie adverse », les champs et les étapes de « Comment cela se passe », sur la page du parcours principal. Sur bureau, 8 onglets du fond (BV 12 à 19) font 20 à 23 px de haut. |
| Créativité (20 %) | 7,6 | L'idée tient au métier et va jusqu'au bout. Le tiroir se retrouve sur chaque matière (`pages/d-matieres_famille`), le mémo est un dossier tiré avec « Retour au tiroir » et « Dans le même tiroir », le formulaire est un « Nouveau dossier » à onglet (`pages/d-exposer`) et la 404 dit « Ce dossier n'est pas au classement » (`pages/d-404-gabarit`). Les sections secondaires de l'accueil (piliers, équipe, honoraires) n'en portent rien. |
| Contenu (10 %) | 7,2 | Les 107 vraies questions du cabinet, la vraie équipe avec ses années, le barème réel (125 € HTVA, honoraires proportionnels de 15 à 6 %, frais à l'unité). Les données d'exemple sont marquées (« FORMULAIRE D'EXEMPLE », « EXEMPLE »). En revanche, les textes de « Situations » sont repris mot pour mot dans « Dans cette matière » (`pages/d-matieres_famille`), le bloc des piliers est une prose d'entreprise générique, et l'audit trouve « site du cabinet ↗ (nouvel onglet) » répété 64 fois sur l'accueil. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | Un h1 par page, titres uniques. 26 titres dépassent 70 caractères (jusqu'à 130). La vraie 404 du gabarit existe. robots.txt et sitemap sont présents dans le dossier du gabarit, mais l'audit ne les trouve pas à la racine. |
| Animations/Transitions | 7 | Sur les cibles principales, le survol déplace l'objet (`hover.targets` : translate, et ombre sur les onglets) ; `noHoverChange` et `colorOnly` sont vides. Le téléphone de l'en-tête ne réagit pas au survol (`changed: []`). `d-90-transition-a` est un écran vide : coupe sèche entre les pages. |
| Accessibilité | 7,5 | axe : 0 violation sur les pages du gabarit (le contraste signalé vient de la 404 du dépôt, pas de celle du gabarit). Lien d'évitement, focus visibles, mouvement réduit propre. Petites cibles sur bureau. |
| WPO | 9 | Page la plus lourde 186 Ko, JS 6 Ko gzip, LCP mobile sous 1 s, pas de loader. |
| Responsive | 6 | Pas d'`overflowX` mesuré, mais le contenu est rogné (clip) sur `m-exposer`. Le reste est composé pour le téléphone (`home/m-01`, `pages/m-matieres_famille` : les feuillets empilés). |
| Markup/Méta | 7,5 | 0 FAIL à l'audit, og.jpg et favicon présents. |

## Lecture étalon (stripe.press, `desktop-haut`) : **proche**

Planche : `.shots-avocats-d01-jury2/etalon-d01-stripe.png`. La composition répond à la demande : une collection
matérielle en plongée de biais, onglets au premier plan, le titre porté par l'onglet lui-même. Elle est vraie dans les
données (les onglets sont les 107 questions). L'objet est toutefois en dessous de stripe sur deux points :
- **matière** : le papier kraft est en aplat avec un dégradé. Pas d'épaisseur de feuillet, pas de texture, pas
  d'ombre portée entre les rangs, là où stripe montre de vraies tranches de livres ;
- **plein écran** : le tiroir n'occupe que 55 % de la première vue. Le titre et le chapô prennent les 270 px du haut et
  la bande de cotes le bas, quand stripe donne tout l'écran à l'objet.

Les onglets du fond (11 px, tronqués à « Quelles sont les obligatio… ») se lisent comme une texture, pas comme des
titres. L'écart est réel mais le cadre tient la comparaison : proche, pas égal.

## Lecture métier

- **Parcours principal V2 « Exposer ma situation »** : trouvable en 3 s et à 1 clic de chaque page (CTA jaune de
  l'en-tête sur bureau, barre collante sur mobile, boutons en fin de mémo et dans Honoraires). Le formulaire qualifie la
  demande : particulier ou entreprise, matière, urgence, date d'audience, partie adverse, protection juridique,
  disponibilités, avec un avertissement de secret. **Sur mobile, cette page est rognée : voir C1.**
- **Contenus obligatoires** : Matières (9 cotes, situations, avocats référents, questions) ; Avocats (grille et fiches
  individuelles, monogrammes PC et IP faute de portrait : juste) ; Honoraires (mode de calcul, barème, frais, débours,
  TVA 21 %, protection juridique) ; Premier rendez-vous (3 étapes et documents à apporter, marqués EXEMPLE) ; Contact
  (téléphone, fax, courriel, adresse, horaires, juridictions, lien vers le plan) ; Mentions (barreau, BCE, TVA,
  déontologie AVOCATS.BE, confidentialité, avertissement sur les réponses). Il manque l'aide juridique, la provision,
  l'indemnité de procédure, la médiation des litiges d'honoraires, la RC pro, le parking et le PMR : `donnees.json` les
  met à `null`, donc les taire est honnête. Le cadre légal général (indemnité de procédure, contestation auprès de
  l'Ordre) pourrait être dit sans chiffre inventé.
- **Données d'exemple marquées** là où elles s'affichent : oui (formulaire, étapes, documents). Mention
  « Maquette KYW, certaines données sont illustratives » et `noindex` sur les pages.

## Corrections, les plus rentables d'abord

| # | Niveau | Nature | Correction |
|---|---|---|---|
| C1 | F1 | usabilite | `pages/m-exposer` : à 390 px, `.farde` fait 421 px (right 437) et le formulaire 381 px à partir de x≈36. Le `overflow-x: clip` du body coupe ~47 px : texte de secret, libellés, champs, étapes « Comment cela se passe ». Ramener la farde à `max-width: 100%` (marges internes incluses) et contrôler que plus aucun élément de `exposer/` ne dépasse 390 px. |
| C2 | F2 | design | `home/d-03-scroll` : le bloc de 4 colonnes « Exigence, Expertise, Performance, Formation » est un gabarit courant. Le composer dans le langage du tiroir (fiches de classement, cotes, intercalaires) ou le resserrer en une phrase et une ligne de chiffres (30 ans, 90 années cumulées, 15 pôles, Eurojuris). |
| C3 | F2 | design | Étalon, matière du tiroir (`home/d-01-hero`) : donner de l'épaisseur aux feuillets (tranche de 2 à 3 px, ombre portée entre les rangs, grain de papier léger) et grandir les onglets du fond (≥ 13 px, moins tronqués) pour approcher la présence matérielle de stripe. |
| C4 | F2 | contenu | `pages/d-matieres_famille` : « Dans cette matière » reprend mot pour mot les textes de « Situations ». Garder une seule des deux sections, ou donner à la seconde les sous-domaines sans répéter les phrases. |
| C5 | F2 | design | `home/d-06-scroll` et `pages/d-honoraires` : moitié droite de la bande Honoraires vide sur bureau. Y placer le barème proportionnel ou un exemple de calcul, pour que la bande ait une composition. |
| C6 | F3 | design | `pages/d-avocats`, `d-contact`, `d-mentions` : pages plates, très courtes, pied de page à 11 px. Reprendre un détail de la farde : onglet de titre, cote de couleur, carte « fiche » pour les coordonnées. |
| C7 | F3 | usabilite | Desktop `home` : les onglets BV 12 à 19 font 20 à 23 px de haut. Porter la zone cliquable à 24 px au moins (padding vertical). |
| C8 | F3 | contenu | `audit` : « site du cabinet ↗ (nouvel onglet) » est répété 64 fois. Donner à chaque lien un nom accessible qui inclut la question. Raccourcir les titres de page de plus de 70 caractères (balise `title` seulement). |
| C9 | F3 | technique | Transition entre pages : `d-90-transition-a` vide, coupe sèche. Ajouter une transition de vue (onglet qui monte, puis la page). Le lien téléphone de l'en-tête ne réagit pas au survol. |
| C10 | F3 | contenu | Honoraires et Mentions : dire le cadre général sans chiffre inventé (indemnité de procédure fixée par la loi, contestation d'honoraires auprès de l'Ordre, médiation). |

## Verdict : **A_REVISER**

Estimation jury 8,2, au-dessus du seuil de 8. Étalon proche, 0 F0, mais **1 F1** : le formulaire « Exposer ma
situation » est rogné sur mobile (C1). Corriger C1 suffit pour remplir les conditions d'acceptation. C2 à C5 sont les
corrections qui feraient le plus monter la note.
