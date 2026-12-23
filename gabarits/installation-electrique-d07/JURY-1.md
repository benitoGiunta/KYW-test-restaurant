# JURY 1 : installation-electrique-d07 (« Quel symptôme ? »)

Estimation, sans lien avec Awwwards. **Auto-évaluation aveugle** (`self`) : le rôle n'avait pas d'outil Agent, donc pas de
critique neuf possible. Notes tirées des captures et des mesures seulement : ni `src/`, ni DESIGN.md, ni FICHE, ni jury
précédent lus. 23/12/2026, passe 1, seuil 8.

Preuves :
- QA-jury1.md : accueil, dépannage, 404 racine (`.shots-installation-electrique-d07-jury1/`).
- Captures du jury pour les 13 types de page restants, en 1440, 390, 360 et 1024. Fichiers : `/tmp/claude-0/s/467410499116/scratchpad/ie-d07-jury1/shots/`
  (`<page>-{d,m}-{top,full}.png`, `mesures-<page>.json`, tranches `cols/`).
- Vérifications ciblées : `v-tile-*`, `v-lien-*`, `v-trans-*`, `v-hero-{t,s}`, `v-chaud-m`.
- Planche étalon : `JURY-1-etalon.png`.

## Score card

**L'idée, telle que lue :** un électricien de garde qui répond d'abord à la question « qu'est-ce qui ne marche plus ? ». Le
visiteur choisit un symptôme, la page dit quoi vérifier, quoi ne pas faire et combien coûte le dépannage, et le bouton
d'appel porte les horaires réels. Le tout en capitales condensées blanc et orange sur noir.

**Note stricte du critique : 7,15** (0,4 × 7,0 + 0,3 × 7,5 + 0,2 × 7,0 + 0,1 × 7,0)
**Estimation jury : environ 8,25** (note stricte + 1,1)
**Bande :** Site of the Day (7,2 et plus), selon l'estimation.

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | Points forts : `home/d-01-hero` est une affiche typographique. Le titre condensé bicolore occupe 60 % de la largeur, le CTA orange est calé sur la ligne de base de « ÇA AVEC VOUS. », les six tuiles ont des filets fins. Le système est cohérent sur toutes les pages : H1 bicolore, listes à filets, prix orange en capitales, grand mot « DÉPANNAGE » dans le pied de page, rail vertical Appeler/Devis. Ce qui retient la note : les queues des Q de « QU'EST-CE QUI » touchent le M et le U de la ligne suivante (d-01, `v-hero-t`, m-01). Après le hero, l'accueil n'est que du texte : liste de liens, aucune photo, aucune réalisation (d-03, d-05). Les pages intérieures reprennent toutes le même gabarit court, avec une moitié droite vide (conformité, garanties, zone `*-d-full`). Le formulaire de devis garde ses champs natifs (« Choose File », `devis-d-full`). |
| Usabilité (30 %) | 7,5 | On s'oriente tout de suite : question, six symptômes et appel visibles sans défiler (d-01, m-01). L'appel est persistant : rail en bureau, barre Appeler/Devis en bas sur mobile, sur toutes les pages. LCP mobile 1,46 s, CLS 0, FPS mobile 58. Aucun débordement à 360 ni à 390 sur les 13 pages (`mesures-*.json` : `off` vide). Le lien d'évitement est le premier arrêt. La tuile répond au survol (fond gris et filet orange à gauche, `v-tile-hover`) et le panneau s'ouvre sur place (`v-trans-*`). Points faibles : un devis d'un seul bloc aux champs bruts, des liens secondaires qui ne changent que la couleur du soulignement (`v-lien-hover`), et sur mobile les six puces avant le H1 de la page symptôme (`v-chaud-m`). |
| Créativité (20 %) | 7,0 | Le sélecteur de symptômes est propre au métier et va jusqu'au bout : six pages symptôme avec consignes, et une 404 « Symptôme inconnu. Appelez, on cherchera ensemble. » (`404-d-full`). Mais aucun moment de mouvement ne porte l'idée : le panneau apparaît en fondu court. Le reste est un catalogue classique (services, réalisations en grille 3 colonnes). |
| Contenu (10 %) | 7,0 | Le contenu est réel et sourcé : tarifs de départ HTVA (55, 75, 150, 99 €), horaires, communes de l'axe E411, délai de 18 mois, contrôle tous les 25 ans, marques posées, témoignage cité « Site de l'entreprise ». Les consignes sont marquées « Consignes d'exemple, à valider par l'électricien », les certifications « Illustratif ». Faiblesses : les légendes des réalisations répètent leur titre (« Tableau électrique. »), et le parcours RGIE se limite à trois intitulés génériques (`conformite-d-full`). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 8 | Audit : 0 FAIL. Un H1 par page et un titre unique (`mesures-*.json` : 13 titres distincts). Vraie 404 du gabarit avec H1 (`404.html`). WARN robots/sitemap : faux positifs connus sous `base`. |
| Animations/Transitions | 6,5 | Pas de transition entre pages (d-90 : coupe franche). Le panneau symptôme apparaît en fondu, `idleMotion` false. Les survols de tuile sont traités ; ceux des liens secondaires ne changent que la couleur. |
| Accessibilité | 8 | axe : 0 violation sérieuse sur les pages du gabarit. La violation de la 404 vient de la racine du dépôt, pas du gabarit. Lien d'évitement en premier, fixé hors écran à -64 px (vérifié à 5 défilements). `reduced` : rien ne bouge, 0 texte caché. `invisibleFocus` « input » = radios masquées des tuiles, à vérifier. |
| WPO | 8 | LCP mobile 1,46 s (accueil) et 1,33 s (dépannage), CLS 0, pas de loader. Page la plus lourde : réalisations, 2,5 Mo (sous 3 Mo). |
| Responsive | 8 | Aucun élément hors écran à 360 ni à 390 sur 13 pages, aucun titre rogné à 1440 ni à 1024. Téléphone composé : barre d'appel fixe, puces en grille, 0 petite cible sur les pages du gabarit. |
| Markup/Méta | 7,5 | `noindex, nofollow`, mention de maquette, titres et H1 présents partout, 0 FAIL d'audit. OG non vérifié en détail. |

## Lecture étalon (lupinelights, 7,6) : `proche`

Planche `JURY-1-etalon.png` : à gauche le hero d07, à droite lupinelights. Les deux cas demandés sont là : un titre
condensé bicolore (blanc puis couleur), une seule action, un premier écran nocturne, sans photo de banque ni éclair. La
composition est aussi tranchée et le titre d07 est même plus puissant (quatre lignes à ~120 px, contre deux chez Lupine).
Ce qui manque pour `egal` :
- la profondeur. Lupine pose son titre sur une lumière photographiée et l'accompagne d'une micro-typographie (étiquette
  mono, sous-titre italique) ; d07 est un aplat noir dont le quart haut droit est vide ;
- le soin du détail : les queues des Q qui touchent la ligne suivante n'existent pas chez Lupine.

## Lecture métier

- **Parcours principal (V3, urgence) :** trouvable en 3 s depuis chaque page. Numéro cliquable visible sans défiler sur
  mobile (m-01, `v-chaud-m`, barre Appeler fixe sur les 13 pages). Horaires réels écrits à côté du bouton. Accessible en
  1 clic depuis toutes les pages : rail en bureau, barre sur mobile, bandeau « Qu'est-ce qui ne marche plus ? » avant le
  pied de page. On y trouve aussi les consignes d'attente (à vérifier, à ne pas faire, 112 en cas de flamme), le tarif
  « à partir de 55 € HTVA » et la zone (Namur, Gembloux, Louvain-la-Neuve, Wavre, E411, communes listées).
- **Contenus obligatoires de la fiche :**

  | Contenu | État |
  |---|---|
  | Services par besoin | Présent : « Vous rénovez une habitation », « Vous roulez à l'électrique », etc. |
  | Réalisations | Présentes, filtrables. Commune et année sont `null` dans les données sauf Annevoie : pas d'invention. |
  | Urgence et contact direct | Présent. |
  | Zone | Présente. |
  | Certifications et garanties | Présentes, avec « Illustratif » et « organisme, numéro et lien à confirmer ». |
  | Devis qualifiant | Champs conformes : type de travaux, type et année du bâtiment, commune, PV, photo du tableau, échéance. Mais un seul bloc au lieu de 2 à 4 étapes, sans délai de réponse ni mention de la visite technique. |
  | Parcours RGIE | Partiel : 3 intitulés, délai de 18 mois, documents utiles. Il manque la lecture du PV, la visite de l'organisme agréé et le partage des rôles électricien/organisme. |

- **Données d'exemple marquées :** oui, là où elles s'affichent. Consignes : cadre pointillé « Consignes d'exemple, à
  valider par l'électricien » sur chaque page symptôme et dans le panneau d'accueil. Certifications : « Illustratif ».
  Mention de maquette sur chaque page. Les chiffres vérifiés (55, 75, 150, 99 €, 18 mois, 25 ans, E411, Elisabeth D.,
  Annevoie, TEKNA, WhatsApp) sont tous dans `client/donnees.json` ou `site-actuel/`.

## Corrections, les plus rentables d'abord

1. **F2 design** : les queues des Q de « QU'EST-CE QUI » touchent le M de « MARCHE » et le U de « PLUS » (d-01, `v-hero-t`,
   m-01). La même collision peut se produire sur tout H1 dont la première ligne porte un Q. Correction : ouvrir l'interlignage
   entre la ligne 1 et la ligne 2 (~0,98 au lieu de ~0,9), ou décaler la ligne 2 de 0,06 em.
2. **F2 design / créativité** : après le hero, l'accueil n'est que du texte (d-03 à d-06). Aucune photo de chantier n'y
   figure, alors que la page réalisations en a 12. Correction : poser entre « Ce que fait Dyvelec » et « Horaires et zone »
   une bande de 3 réalisations (photo, titre condensé, segment). Sortir les liens « Et aussi » de la liste soulignée pour
   les ranger par situation, comme sur `services/`.
3. **F2 design** : les pages intérieures sont toutes coupées sur le même patron et courtes (~900 px en bureau), avec une
   moitié droite vide (`garanties` : la colonne « Certifications » tient en une ligne ; `zone`, `conformite`). Donner à
   chacune un élément propre : sur `conformite/`, une frise PV négatif → visite favorable ; sur `zone/`, les communes en
   anneaux par distance depuis Boninne ; sur `garanties/`, les engagements en deux colonnes équilibrées.
4. **F2 contenu** : le parcours RGIE de `conformite/` ne compte que 3 intitulés génériques. Correction : 5 étapes
   numérotées (lecture du PV, devis, travaux et schémas, visite de l'organisme agréé, PV favorable), avec pour chacune
   « ce que fait l'électricien / ce que fait l'organisme ». Garder le délai de 18 mois et la liste des documents.
5. **F2 usabilité** : `devis/` est un seul bloc aux champs natifs (« Choose File / No file chosen », date « mm/dd/yyyy »,
   listes déroulantes par défaut sur fond crème). Correction : 2 ou 3 étapes (travaux et bâtiment → pièces jointes →
   coordonnées), des boutons de pièce jointe stylés en français (« Joindre le PV », « Photo du tableau »), et le délai de
   réponse et la visite technique écrits s'ils sont prouvés, sinon « à préciser par l'entreprise ».
6. **F3 créativité** : l'ouverture du panneau symptôme sur l'accueil est un fondu court (`v-trans-80` à `v-trans-200`).
   Faire partir le panneau du filet orange de la tuile choisie (balayage horizontal de 250 ms) pour que le geste porte le
   concept. Ajouter une transition entre pages : une coupe franche en d-90.
7. **F3 design** : les liens soulignés (services « Et aussi », pied de page) et le logo ne changent que de couleur au
   survol (`v-lien-hover`, `h-03`). Faire courir le soulignement orange de gauche à droite, dans le même geste que le filet
   des tuiles.
8. **F3 contenu** : les légendes des réalisations répètent le titre (« Tableau électrique » / « Tableau électrique. »,
   « Rack informatique. »). Si la donnée manque, ne rien écrire sous le segment ; ne garder une phrase que si elle ajoute
   un matériel ou une contrainte.
9. **F3 usabilité** : sur mobile, la page symptôme commence par les 6 puces, et le H1 n'arrive qu'à ~400 px (`v-chaud-m`).
   Passer les puces sous le panneau de consignes, ou les réduire à une ligne défilante.
10. **F3 technique** : `keyboard.invisibleFocus` signale les radios masquées des tuiles d'accueil. Vérifier par Tab +
    capture que le cadre de focus est porté par la tuile (label), sinon ajouter un `:focus-visible` sur
    `.sx:focus-visible + label`.

Hors gabarit, ne rien corriger ici : la violation axe de contraste (4,36:1) et la cible de 128 × 20 px viennent de la 404
racine du dépôt (`dist/404.html`), pas de `gabarits/installation-electrique-d07/404.html`.

## Mesures

- Mobile : LCP 1,46 s (accueil), 1,33 s (dépannage) ; CLS 0 ; pas de loader ; FPS de défilement 58 et 53.
- Bureau : LCP 164 ms.
- axe : 0 violation sérieuse sur les pages du gabarit.
- Débordement : 0 à 360, 390, 1024 et 1440 sur les 13 pages ; aucun titre rogné.
- Survol : `noHoverChange` = « Réparation et rénovation » (en fait un changement de couleur du soulignement, `v-lien`) et
  le numéro du pied de page. `colorOnly` = logo.
- Mouvement : `idleMotion` false ; rien ne bouge en mouvement réduit.
- Audit : 0 FAIL, 9 WARN (7 phrases répétées, robots et sitemap sous `base`).
- Console : 0 erreur, 0 requête en échec sur les 13 pages.

Non noté : la sensation du mouvement (fondu du panneau, rail).

## Verdict

**ACCEPTE.** Estimation jury 8,25 ≥ 8, étalon `proche`, 0 F0, 0 F1. Les F2 (1 à 5) restent à traiter pour la passe
suivante ou la finition.
