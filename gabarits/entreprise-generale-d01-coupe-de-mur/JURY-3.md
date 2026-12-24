# Jury 3 : entreprise-generale-d01-coupe-de-mur (passe 3, seuil 8)

Estimation, sans lien avec Awwwards. **Auto-notation (`self`)** : la session n'a pas d'outil Agent, aucun sous-agent
neuf n'a pu être lancé (leçon commune). Note tirée des preuves seules, sans lecture du code source ni des jurys
précédents. 7 types de page le 22/12/2026 : home et services (captures complètes de `QA-jury3.md`, à jour : reports
22:50 > build 22:47) ; réalisations, fiche réalisation, entreprise, devis et vraie 404 (`404.html`) capturées par moi
en pleine page bureau 1440 et téléphone 390 (`.shots-entreprise-generale-d01-coupe-de-mur-jury3/x/<page>-<d|m>-full.png`,
serveur 4501 arrêté). La « 404 » de QA-jury3 est la réponse brute de `serve.mjs`, pas celle du gabarit : non notée.

**L'idée, telle que lue :** la maison racontée en coupe de mur, couche par couche de la semelle à la toiture, chaque
couche reliée au métier qui la pose, et le même dessin repris comme fil sur toutes les pages (« Couche introuvable »).
Conforme au pitch de la direction.

**Note pondérée du critique : 7,6** (0,4 × 7,5 + 0,3 × 7,5 + 0,2 × 8,0 + 0,1 × 7,5, échelle stricte)
**Estimation jury : environ 8,7** (critique + 1,1, décalage mesuré sur deux Sites of the Day)
**Bande, sur l'estimation :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,5 | `home/d-01-hero` : coupe au trait sur fond brun, serif display ample en colonne droite, très tenu. `home/d-03`, `d-04` : couches colorées hachurées, repères numérotés, chiffre « 1,5 cm » en display, finition de dessin technique. Pertes : la colonne droite du chapitre flotte (texte en haut à y=135 en `d-04`, centré à y=265 en `d-03`, ~350 px vides dessous) ; photos de chantier au téléphone (`home/d-06`, `x/real-d-full` : « Abords et marches » flou) sans traitement commun à côté d'un dessin très soigné ; apostrophes droites partout (« l'enduit », « d'exemple », « L'équipe ») ; listes Équipe/Engagements/Zone décalées de ~34 px de la grille des titres (`x/ent-d-full`). |
| Usabilité (30 %) | 7,5 | Nav 3 entrées + « Demander un devis » sur chaque page (`d-01`, `x/*-d-full`), barre « Demander un devis » fixe au téléphone (`home/m-0x`), téléphone cliquable, devis à 1 clic partout, liens « pour ce métier » avec aria-label distincts. Pertes : au téléphone le dessin collant prend ~55 % de l'écran et le texte passe dessous, coupé (`home/m-02` : « sa forme. » tronqué, puis ~300 px vides) ; FAQ du devis en `<details>` sans marqueur visible (`x/devis-d-full`) ; « Appeler le 0479… » (h-05) et pastilles du pager (h-02) sans retour au survol. |
| Créativité (20 %) | 8,0 | Concept propre au métier et filé : chapitre 7 couches (`d-02` à `d-05`, pager 1–7), coupes colorées « les couches que le métier touche » (`gabarits-item/d-91`), pastilles de couches sur les réalisations et filtres (`x/real-d-full`), accès à la profession BCE reliés aux couches (`x/ent-d-full`), 404 « Couche introuvable · couche 0/7 » (`x/e404-d-full`), devis « la coupe de votre projet reste à tracer ». Pas de mouvement au repos (`idleMotion: false`) : non pénalisé. |
| Contenu (10 %) | 7,5 | Données vérifiées dans `client/` (2010, 25 ans, bachelier, deux ouvriers et un apprenti, engagements, zones Namur/Hainaut/Brabant wallon, 08:00-19:00, BCE 0886.342.250, accès à la profession) ; vraies photos du client avec légendes « pendant / terminé » (`x/item-d-full`) ; épaisseurs marquées « épaisseur d'exemple », titres « exemple / titre et texte à confirmer », TVA 6 % « à vérifier ». Pertes : photos amateurs, peu de texte par réalisation. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 8,0 | un h1 par page, titres distincts (`cap` : « Réalisations \| Entreprise Depasse »…), canonical, og:* complets ; WARN robots/sitemap = faux positif (`robots.txt` et `sitemap-index.xml` présents sous la base). |
| Animations/Transitions | 7,0 | couches posées au défilement (`d-02`→`d-05`), transition de page (`d-90` a/b/c) ; 2 cibles primaires sans survol, 3 en couleur seule (report `hover`). |
| Accessibilité | 7,5 | axe 0 sérieuse sur home et services ; lien d'évitement en premier arrêt (« Aller au contenu ») ; focus visible 0 manquant ; `stuck` des services = 3 liens distincts (aria-label par métier), faux positif ; 10 contrastes à revoir. |
| WPO | 8,0 | LCP mobile 1424 ms, CLS 0, page la plus lourde ~960 Ko (images 871 Ko) ; FPS headless logiciel non représentatif. |
| Responsive | 7,5 | aucun débordement sur 7 pages × 2 largeurs ; chapitre des couches serré au téléphone (`m-02`). |
| Markup/Méta | 8,0 | `noindex, nofollow` et mention « Maquette KYW, certaines données sont illustratives » sur les 7 pages, pied KYW unique. |

## Lecture étalon : `proche`

Planche `gabarits/entreprise-generale-d01-coupe-de-mur/etalon-jury3.png` (à gauche `home/d-01-hero` et `home/d-04`,
à droite dwell `molette-4.png`). Composition : même schéma (un seul objet décalé à gauche qui tient l'écran pendant
tout le chapitre, serif ample à droite) ; la coupe a la présence de la photo de dwell et plus de détail. Typographie :
équivalente, la serif display du gabarit est même plus affirmée. Ce qui manque pour `egal` : dwell laisse plus d'air
et n'a aucune interface dans le cadre, le gabarit ajoute le pager 1–7 et l'étiquette « 6/7 · Enduit » en bas de
dessin, et sa colonne droite n'a pas de position stable d'une couche à l'autre.

## Lecture métier

- **Parcours principal (devis)** : trouvable en moins de 3 s (bouton plein en haut à droite sur chaque page, CTA du
  hero, barre fixe au téléphone) et à 1 clic de chaque page, 404 comprise. Formulaire métier (type de travaux,
  commune, surface, budget, échéance) qui prépare un e-mail et explique comment joindre photos et plans. Conforme.
- **Contenus obligatoires** : services (6 métiers), réalisations (7 chantiers, filtres, fiches avant/après),
  entreprise (BCE, accès à la profession, équipe, engagements, zone), coordonnées, horaires, TVA, FAQ. Présents.
- **Données d'exemple marquées là où elles s'affichent** : épaisseurs, titres de réalisations, TVA 6 % marqués ;
  le reste est prouvé par `data/portfolio-entreprise-generale/client/`. Aucune invention non marquée trouvée.

## Corrections, les plus rentables d'abord

1. **F2 · design** · `home/d-03`, `d-04` : la colonne droite du chapitre change de hauteur d'une couche à l'autre
   et laisse ~350 px vides sous le texte. Fixer le bloc (numéro, nom, épaisseur, phrase, métier) à une même hauteur,
   alignée sur le milieu du dessin, et retirer le filet orphelin en bas de colonne.
2. **F2 · usabilite** · `home/m-02` : au téléphone, ramener le dessin collant à ~35 vh et donner un fond plein à la
   zone texte pour qu'aucune phrase ne passe tronquée sous le dessin ; réduire les vides entre couches.
3. **F2 · design** · `home/d-06`, `x/real-d-full`, `x/item-d-full` : photos de chantier sans traitement commun ;
   leur donner un étalonnage unique (balance chaude, contraste doux, léger grain) et un ratio constant par grille.
4. **F2 · design** (interaction) · report `hover` home : « Appeler le 0479 25 26 16 » (h-05) et pastilles du pager
   (h-02) sans changement ; liens « Construction neuve… », « Source officielle », téléphone en couleur de soulignement
   seule. Donner un traitement réel (soulignement qui se trace, fond de la pastille qui se remplit).
5. **F3 · design** · tout le site : apostrophes droites `'` → `’` (« l’enduit », « d’exemple », « L’équipe »,
   « d’un bâtiment »).
6. **F3 · design** · `x/ent-d-full`, `x/ent-m-full` : listes Équipe, Engagements et Zone décalées de ~34 px par
   rapport aux titres ; les remettre sur la grille ; au téléphone, puces de « La zone » cohérentes (Malonne sans puce).
7. **F3 · usabilite** · `x/devis-d-full` : FAQ en `<details>` sans indicateur ; ajouter un « + » ou un chevron qui
   pivote.

## Verdict : A_REVISER

Note pondérée du critique 7,6 < seuil 8 (auto-notation). Étalon `proche`, 0 F0, 0 F1 : le gabarit est sain et
publiable comme maquette ; ce qui le sépare du seuil tient aux corrections 1 à 4 (design et usabilité mobile).
