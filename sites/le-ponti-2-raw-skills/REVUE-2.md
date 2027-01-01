# Revue raw-skills · Le Ponti 2 · passe 2

Verdict : A_CORRIGER (0 F0, 1 F1, 1 F2, 9 F3)

Idée du site : le pont à trois arches du logo structure tout (photos en arches, séparateurs en tablier, carte en trois parties, 404 « Ce pont ne mène nulle part »).

Scores /10
- design 8 : héros net sans rectangle, tabliers complets à 390 et 1920, trois arches régulières ; haut des arches latérales encore vide.
- usabilité 7 : réservation partout, filtre qui marche, en-tête mobile à 64 px ; les ancres de la carte mobile cachent le titre visé.
- créativité 7 : le motif du pont est propre au lieu et tenu d'une page à l'autre.
- contenu 9 : 99 plats et prix sur 99 retrouvés dans donnees.json, comptes par rubrique exacts, plus de jargon ni de plan inventé.
- technique 8 : axe 0 violation (5 pages dont le vrai 404.html, 390/768/1440), 0 erreur console, 0 lien ou ancre morte, 0 débordement, CLS 0, LCP mobile 1,3 s (CPU x4, 1,6 Mbit/s).

Périmètre : QA-revue2.md et planches (dist 19:29 postérieur à src, captures 19:35), puis scripts ciblés : 5 pages x 360 à 1920, héros à 8 tailles, carte (index, ancres, filtre, en-tête), sans JS et reduced motion (accueil, carte, infos : rien de caché). Mention, logo KYW et noindex présents.

## Corrections de REVISION-1

| id | état | preuve |
|---|---|---|
| F1-1 héros | vérifié | h1 sans fond, écart photo → titre 12 à 16 px, titre dans le premier écran aux 8 tailles |
| F1-2 tablier | vérifié | trait 1,00 et cintres 0,89 à 0,91 de la largeur (révélation en cours comprise), `stroke-dasharray: none`, 390 et 1920 |
| F1-3 « lignes » | vérifié | grep 0 ; comptes affichés = nombre de `li` |
| F1-4 plan | vérifié | plan absent, photo de façade du client, itinéraire sur les coordonnées `geo` |
| F2-1 arches | vérifié | trois arches identiques à 768, 900, 1024, 1440 |
| F2-2, F2-3 textes | vérifié | « travées » absent ; « signatures » seulement dans la rubrique cocktails |
| F2-4 axe | vérifié | `tabindex="0"`, `aria-label`, axe 0 |
| F2-5 index | vérifié | hauteur 788 / 656 / 538 px à 900 / 768 / 650, lien actif dans la boîte |
| F2-6 en-tête mobile | vérifié, voir F1-5 | 64 px, navigation masquée en descente, visible en remontée |
| F2-7 arches du héros | partiel, voir F3-6 | bouton sur une ligne ; vide en haut des arches toujours présent |
| F2-8 menu | vérifié | Entrée / Plat / Dessert séparés sur la carte |
| F2-9 phrases | vérifié | deux phrases réécrites sur /maison/ |

## Findings

### F1
- **F1-5 · Carte mobile : le titre de la rubrique choisie est caché sous la barre** (`src/styles/site.css:15` et `:192`). À 390 px, un appui sur une puce de rubrique pose la cible à y=80 (`scroll-padding-top`), alors que la barre collante descend à y=123 (en descendant) ou y=171 (en remontant, navigation revenue). Testé sur 4 ancres dans les deux sens : titre masqué 8 fois sur 8 ; en remontant, le premier plat (« Margherita ») est aussi coupé. Preuve : `.shots-le-ponti-2-raw-skills-revue2/ancres-mobile-et-768.png` (deux premières vues). Défaut non relevé en passe 1. Attendu : en mobile, `scroll-margin-top` d'environ 6.5rem sur les cibles de la carte (le total doit dépasser 171 px), puis tester les ancres dans les deux sens.

### F2
- **F2-10 · Navigation cassée sur deux lignes à 768-800 px** (`site.css:47-48`). « La / carte » et « La / maison » passent à la ligne, « Infos » reste en haut, l'en-tête monte de 80 à 95 px, sur toutes les pages (iPad en portrait). Preuve : mesure 768 et 800 px (2, 2, 1 lignes) ; même capture, troisième vue. Correct à 720 et à 834. Attendu : `white-space: nowrap` sur les liens et `gap` réduit, ou passage à l'en-tête mobile jusqu'à 52rem.

### F3
- **F3-1** Pied : « 18 / h – 21 h 30 » coupé à 390 px (`data.ts:17`) : espaces insécables.
- **F3-2** Champ de recherche de 198 px à 390 px, exemple tronqué : pleine largeur.
- **F3-3** Apostrophe droite « repas d'entreprise » sur /maison/.
- **F3-4** `og.png` : rectangle d'un crème différent autour du logo.
- **F3-5** `pates.47Kb0z9s.webp` : 311 538 octets (seuil 300 Ko).
- **F3-6** Héros desktop : 283 px vides sur 452 dans l'arche bordeaux à 1440 (286 sur 455 à 1920), `site.css:80` (`heros.png`). Lisible comme un choix ; remonter ou centrer le texte.
- **F3-7** Barre de rubriques mobile : le `mask-image` fond aussi le fond de la barre, les prix et chevrons défilent en transparence sur les 15 % de droite (`site.css:192`). Masquer la liste, pas la barre.
- **F3-8** Index desktop : avec les rubriques fermées, le lien actif désigne une rubrique plus bas (à « Pizzas », il marque « Escalopes de veau non panées » à 900 px de haut).
- **F3-9** /infos/ à 1440 : depuis le retrait du plan, la moitié droite à côté de l'adresse et des horaires est vide. Y remonter la photo de façade.

## Ce qui est bien (à ne pas casser)
1. Le pont décliné en arches, tabliers (désormais complets) et 404.
2. Carte fidèle et complète, filtre avec message d'état, comptes justes, contenu visible sans JS.
3. Infos pratiques : horaires en tableau, téléphone en grand, vraies photos du lieu et des plats ; axe à zéro partout.

## Hypothèses
Faux positifs écartés : textes `sr-only` signalés « coupés », violation de contraste de la « 404 » brute de serve.mjs, photos vides d'une capture pleine page sans défilement, tirets des plages horaires. F1-5 classé F1 : il touche la navigation principale d'une carte de 99 plats sur mobile.
