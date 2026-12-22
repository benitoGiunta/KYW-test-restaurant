# Jury 1 : entreprise-generale-d09-agrandir-a-la-main

Estimation, sans lien avec Awwwards. **Auto-notation (self-score)** : pas d'outil Agent dans cette session (leçon
commune), la critique n'a pas pu être confiée à un sous-agent neuf. Notation faite sur les captures et les mesures
seulement, sans lire le code ni DESIGN.md ni les jurys précédents ; le pitch et l'étalon de la direction ont été lus
pour les deux lectures ajoutées, après les captures du gabarit. Le 22/12/2026, 6 pages : accueil, /agrandissements/,
/realisations/, /devis/, /entreprise/, 404.html (les trois dernières et la vraie 404 capturées par ce jury, serveur
port 4517, `.shots-entreprise-generale-d09-agrandir-a-la-main-jury1/{realisations,devis,entreprise,404-vrai}/`).
Captures postérieures au dernier build (dist 21:24, captures 21:26 et après).

**L'idée, telle que lue sur les captures :** une maison dessinée en aplats isométriques sur laquelle on pose une
annexe, un garage, un carport ou une terrasse, chaque volume ayant sa couleur et menant aux photos de chantiers de
l'entreprise et à un devis.

**Note pondérée du critique : 6,7** (0,4 × 6,5 + 0,3 × 7,0 + 0,2 × 6,8 + 0,1 × 6,5, échelle stricte)
**Estimation jury : environ 7,8** (critique + 1,1, `calibration.md`)
**Bande, d'après l'estimation :** zone Site of the Day (7,2 et plus) ; **sous le seuil_jury de 8** sur la note stricte.

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 6,5 | Hero `home/d-01-hero.png` net : maison isométrique en aplats, Bungee noir, quatre couleurs de volume reprises par les boutons « Poser … » ; c'est le meilleur écran. Ensuite le soin tombe : **double puce** (disque noir + carré coloré) sur toutes les listes (`home/d-02`, `d-03`, `d-04`, `gabarits-item/d-04`, `entreprise/d-05`, `gabarits-item/m-02`) ; photos de chantier floues, agrandies depuis des vignettes (`home/d-02`, `realisations/d-01`) avec logo-filigrane visible (`realisations/d-06`) ; carré gris « Pas de photo publiée pour le carport » sur 530 px de haut (`gabarits-item/d-04`, `m-04`) ; maison coupée au bord gauche (`gabarits-item/d-04`) et toit tronqué sous la barre mobile (`gabarits-item/m-02` à `m-04`) ; cartes équipe décalées de 40 px par rapport au titre (`entreprise/d-05`) ; boutons « Appeler » et « Écrire un e-mail » décalés de 11 px en hauteur (`devis/d-01`). Le carport seul, grand format (`home/d-04`), se lit comme une table. |
| Usabilité (30 %) | 7,0 | Nav à 3 entrées + téléphone + « Devis » noir sur chaque page (`*/d-01`), barre mobile fixe Appeler/Devis (`*/m-0x`) ; 12 arrêts clavier, lien d'évitement en premier, aucun focus invisible (`report.json keyboard`) ; axe 0 sur les 5 pages réelles et la vraie 404 ; aucun débordement (`overflowX` false). Moins : le formulaire de /devis/ arrive sous la ligne de flottaison sur mobile, après coordonnées et TVA (`devis/m-01`) ; « Votre projet porte sur » reste sur « Choisir » (`devis/d-01`) alors que l'accueil dit « Le volume posé sur le plateau est déjà choisi » (`home/d-07`) ; préchargeur de ~2,5 s (bureau) à 4,1-7,8 s (mobile) avant le premier écran (`desktop.loaderMs`, `mobile.loaderMs`, `home/d-00-firstpaint.png`). |
| Créativité (20 %) | 6,8 | Le plateau à poser (`home/d-01`, `gabarits-item/d-90-transition-c` / `d-91`) est une vraie idée propre au métier, et la transition de page en quatre bandes de couleur des volumes (`*/d-90-transition-b`) la prolonge ; 404 « Pas d'accès par ici. » avec la maison (`404-vrai/d-01-hero.png`). Mais l'idée s'arrête au hero : sections volume en gabarit photo + liste classique (`home/d-02` à `d-05`), /realisations/ est une grille de photos sans aucun dessin (`realisations/d-01` à `d-06`), /devis/ un formulaire nu (`devis/d-01`). |
| Contenu (10 %) | 6,5 | Données réelles vérifiées dans `client/` (adresse, horaires 08:00-19:00, BCE 0886.342.250, depuis 2010, 25 ans, bachelier, deux ouvriers et un apprenti, services, communes) ; étapes et titres illustratifs marqués « exemple » et « * » (`home/d-06`, `realisations/d-01`). Moins : réalisations sans commune, année, type ni surface, sans avant/après ni filtres (`realisations/d-01` à `d-06`) ; 7 phrases répétées (audit WARN) ; méthode sans durées (`home/d-06`). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | h1 par page, 404 avec h1 ; robots/sitemap WARN = faux positif sous `base` (leçon commune). |
| Animations/Transitions | 7 | Transition 4 bandes (`d-90-*`), mouvement au repos sur le hero (`idleMotion: true`), curseur suiveur ; « Retirer annexe » ne change que l'ombre et « Devis pour ce garage » ne fait que se déplacer (`home/report.json hover`), liens de nav en couleur seule (`colorOnly` h-03/h-04 sur 3 pages). |
| Accessibilité | 7,5 | axe 0 violation sur 5 pages et la vraie 404 ; reduced motion sans texte caché ; étiquette « exemple » à ~9 px (`home/d-06`). |
| WPO | 6 | LCP mobile /realisations/ 4 332 ms (`realisations/report.json mobile.vitals.lcpMs`), page la plus lourde ~2,6 Mo d'images (audit) ; préchargeur 2,5 s bureau sur chaque page ; ailleurs LCP mobile < 1 s, CLS 0, 60 fps. |
| Responsive | 6,5 | Pas de débordement, barre mobile utile ; mais maison tronquée sous la barre (`gabarits-item/m-02` à `m-04`), placeholder carport plein écran (`gabarits-item/m-04`), formulaire repoussé (`devis/m-01`). |
| Markup/Meta-data | 7 | noindex et mention « Maquette KYW, certaines données sont illustratives » présents (`home/d-07`), pied KYW. |

## Lecture étalon (palaraiffeisen.ch, `captures/palaraiffeisen/desktop-frame-1.png`)

Planche à deux : `home/d-01-hero.png` (frame la plus forte du gabarit) / `desktop-frame-1.png`.
Verdict : **proche**.
- Composition : l'étalon met la maquette plein cadre, seule, avec une consigne centrée (« Trascina per muoverti nello
  spazio ») ; le gabarit range la maison au centre d'une composition en trois colonnes (titre / dessin / boutons),
  dessin à ~35 % de la largeur. Le geste est aussi simple et aussi lisible sans légende (boutons « Poser … » +
  « Ou glissez un bloc contre la maison »), mais l'objet ne domine pas l'écran.
- Dessin : aplats propres, trois valeurs par face, couleur franche par volume : l'objectif « aplats au lieu du trait »
  est tenu. Moins fin que l'étalon : le sol en trois losanges gris clair flotte sans logique (`home/d-01`), le carport
  isolé ressemble à une table (`home/d-04`), la maison sert ensuite d'ornement coupé (`gabarits-item/d-04`).
- Soin du détail : l'étalon est homogène partout ; le gabarit tombe sous la barre dès la deuxième section (double
  puce, photos floues, décalages). Le hero tient la comparaison, le reste non.

## Lecture métier (fiche-metier.json)

- **Parcours principal V2 (devis)** : trouvable en moins de 3 s et à 1 clic de chaque page (bouton noir « Devis » de
  l'en-tête sur les 6 pages, barre mobile « Devis », CTA « Devis pour ce … » par volume). Le formulaire qualifie
  (type, commune, surface, budget, échéance, message, nom, téléphone) ; manquent le délai de réponse annoncé et le
  type pré-rempli depuis le volume posé. **V5 (réalisations)** : « Réalisations » dans la nav, 1 clic.
- **Contenus obligatoires** : services par type (accueil + /agrandissements/ + « Aussi chez nous ») oui ; méthode en
  5 étapes oui, sans durées ; demande de devis oui ; zone d'intervention oui (« Où nous allons », provinces, sans
  rayon) ; garanties et conformité oui dans la limite du prouvé (BCE, accès à la profession) ; **réalisations
  partielles** : 5 à 6 groupes de photos titrés, sans fiche (commune, année, type, surface, durée), sans avant/après
  ni filtre type/commune.
- **Données d'exemple marquées** : oui là où elles s'affichent (badges « exemple » sur les étapes, la TVA et
  l'intro des réalisations, astérisque sur chaque titre de réalisation, note « Formulaire de démonstration »). Rien
  d'inventé non marqué relevé (contrôle grep des chiffres et faits dans `client/`).

## Corrections, les plus rentables d'abord

| # | Niveau | Nature | Correction |
|---|---|---|---|
| 1 | F1 | design | Supprimer la double puce de toutes les listes (`list-style: none` sur les `ul` qui portent le carré coloré) : `home/d-02` à `d-05`, `gabarits-item/d-02` à `d-05`, `entreprise/d-05`, toutes les vues mobiles. Défaut vu sur chaque page, il signe « pas fini ». |
| 2 | F1 | creativite | Porter le plateau au-delà du hero : chaque section volume de l'accueil et chaque groupe de /realisations/ doit montrer la maison avec le volume posé (même dessin, même couleur) à côté des photos, et /devis/ doit afficher le volume choisi ; aujourd'hui l'idée disparaît après le premier écran (`home/d-02`, `realisations/d-01`, `devis/d-01`). |
| 3 | F1 | design | Photos : servir les originaux les plus grands disponibles en `srcset`, ne jamais agrandir une vignette au-delà de sa taille (flou visible `home/d-02`, `realisations/d-01`) ; recadrer pour masquer le filigrane (`realisations/d-06`). |
| 4 | F2 | usabilite | /devis/ : pré-remplir « Votre projet porte sur » avec le volume posé (paramètre d'URL des CTA « Devis pour ce … ») ; sur mobile, placer le formulaire avant coordonnées et TVA (`devis/m-01`) ; annoncer le délai de réponse s'il est prouvé, sinon le marquer « exemple ». |
| 5 | F2 | design | Carport sans photo : remplacer le carré gris de 530 px (`gabarits-item/d-04`, `m-04`) par le dessin du carport posé contre la maison, à la taille de la colonne. |
| 6 | F2 | design | /agrandissements/ : ne plus couper la maison au bord gauche (`gabarits-item/d-04`) ni sous la barre mobile (`gabarits-item/m-02` à `m-04`) : dessin entier dans sa colonne, ou masqué sur mobile. |
| 7 | F2 | technique | Préchargeur de 2,5 s (bureau) et 4,1 à 7,8 s (mobile) avant le premier écran (`loaderMs`, `home/d-00-firstpaint.png`) : le limiter à la première visite et à < 1 s, ou le supprimer ; LCP mobile /realisations/ 4,3 s : `loading="lazy"` hors premier écran, images ≤ 900 px de large sur mobile. |
| 8 | F2 | contenu | /realisations/ : donner à chaque groupe la fiche disponible (type de volume au minimum, commune si connue, sinon champ absent) et un filtre par type (annexe, garage, carport, terrasse) relié aux couleurs du plateau ; avant/après si `photos/index.json` en contient. |
| 9 | F2 | design | Hero : agrandir la maison (≥ 50 % de la largeur) et revoir le sol en trois losanges gris qui flottent (`home/d-01`) ; dessiner le carport isolé avec un toit qui se lit comme un abri, pas une table (`home/d-04`). |
| 10 | F3 | design | Aligner les cartes équipe sur le titre (décalage 40 px, `entreprise/d-05`) et les deux boutons de /devis/ (décalage 11 px, `devis/d-01`). |
| 11 | F3 | design | Survol : donner un vrai traitement à « Retirer annexe » (ombre seule) et aux liens de nav (couleur seule, `colorOnly` sur 3 pages) ; le numéro de téléphone de l'en-tête ne change pas au survol. |
| 12 | F3 | contenu | Réduire les 7 phrases répétées de l'accueil (audit WARN) : l'accroche de chaque volume ne doit apparaître qu'une fois par page. |
| 13 | F3 | usabilite | Badge « exemple » à ~9 px (`home/d-06`) : le passer à 11-12 px. |

## Mesures

LCP mobile : accueil 980 ms, /agrandissements/ 944 ms, /realisations/ 4 332 ms, /devis/ 956 ms, /entreprise/ 932 ms,
404 892 ms. CLS 0 partout. Préchargeur : bureau ~2,5 s, mobile 4,1 à 7,8 s ; stabilisation du premier écran accueil
4,3 s bureau / 6,8 s mobile. FPS 59-61. axe : 0 violation sur les 5 pages et la vraie 404 (la violation de contraste
de la « 404 » brute de l'agent captures est un faux positif : réponse de serve.mjs). Débordement : aucun.
`noHoverChange` : aucun ; `colorOnly` : logo et nav sur 3 pages. Audit : 0 FAIL, 9 WARN (7 phrases répétées,
robots/sitemap faux positifs sous `base`). Non noté : la sensation du glisser-déposer et du mouvement (images fixes).

## Verdict

**A_REVISER** : note pondérée stricte 6,7 < seuil_jury 8, 3 F1 (double puce, idée limitée au hero, photos floues) ;
étalon `proche` ; 0 F0.
