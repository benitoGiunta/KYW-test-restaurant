# Jury 3 : entreprise-generale-d10-deux-etats (direction d10 « Deux états »)

Estimation seulement, sans lien avec Awwwards. **Auto-notation (`self`)** : cette session n'a pas l'outil Agent, aucun
critique neuf n'a donc pu être lancé (voir `agents/lecons/commun.md`). La note a été posée d'après les seules preuves
(captures et mesures), sans lire le code, le DESIGN.md ni les jurys 1 et 2, en partant de 6 dans chaque catégorie.
Date : 22/12/2026. Couverture : 9 pages sur 13 (accueil, réalisations, services, entreprise, devis, fiches « maison en
brique » et « garage et piscine », 404 réelle `404.html`), en bureau 1440 et en mobile 390.

Preuves :
- captures du workflow : `.shots-entreprise-generale-d10-deux-etats-jury3/{home,gabarits-item,404}/` et `summary.json`,
  résumé `QA-jury3.md` ;
- captures ajoutées par le jury (serveur `dist` sur le port 4519, arrêté) : `.shots-entreprise-generale-d10-deux-etats-jury3/extra/`
  (`d-|m-{services,entreprise,devis,fiche-maison,fiche-garage,p404}-full.png`, `d-fiche-*-v0..v4.png`,
  `m-services-renov.png`) ; journaux `.logs/d10j3-cap.log`, `.logs/d10j3-ov.log`, `.logs/d10j3-ov2.log`.

## Score card

**L'idée, telle que lue sur les captures :** chaque chantier est montré en deux états d'un même lieu, deux photos côte à
côte dont l'une prend la place de l'autre au défilement, sous un grand titre fixe ; le vocabulaire (« Votre état
actuel », « Ce qui se passe entre les deux », la 404 « Premier état : une page. Second état : rien. ») prolonge l'idée.

**Note pondérée du critique : 6,85** (0,4 × 7,0 + 0,3 × 6,5 + 0,2 × 7,0 + 0,1 × 7,0, échelle stricte)
**Estimation jury : environ 8,0** (critique + 1,1, décalage de `references/calibration.md`)
**Bande, d'après l'estimation :** zone Site of the Day (7,2 et plus), sous réserve de la casse mobile ci-dessous.

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | `home/d-01-hero.png` : affiche nette, grotesque léger en très grand corps sur 4 lignes, diptyque 3/12 + 9/12 aux cadres francs, légendes en petites capitales espacées ; palette os / taupe / noir tenue partout (`extra/d-services-full.png`, `d-entreprise-full.png`). 404 dessinée sur l'idée (`extra/d-p404-full.png`). Ce qui retient sous 8 : pages Entreprise et Services d'accueil en liste titre-gauche / filets-droite de gabarit (`home/d-06-scroll.png`, `extra/d-entreprise-full.png`), colonne gauche vide sur ~900 px dans la bande taupe du devis (`extra/d-devis-full.png`), légendes décalées dans l'état basculé (`home/d-02-scroll.png` : bas des images à 657 et 647 px, « FAÇADE ET MENUISERIES POSÉES » sur deux lignes). |
| Usabilité (30 %) | 6,5 | Nav claire et « Devis » noir en tête de chaque page (`d-01`, `m-01`, `extra/m-*-full.png`), LCP mobile 1 320 / 1 384 ms, CLS 0, aucun préchargeur, lien d'évitement premier (`keyboard.stops[0]` = « Aller au contenu »), focus visible (`home/k-02-focus.png`), mouvement réduit complet (`home/r-02-mid.png`, diptyque 50/50). Mais la page Services casse au téléphone : débordement horizontal de 58 px (`scrollWidth` 448 pour 390, `.etat__cadre` de 432 px, `.logs/d10j3-ov.log`) et image absente avec texte alt affiché (`extra/m-services-renov.png`). |
| Créativité (20 %) | 7,0 | Le diptyque à bascule 9/12 ↔ 3/12 (`home/d-01` → `d-02`, `extra/d-fiche-maison-v0/v1`) porte l'accueil, les fiches, les réalisations, la 404 et la copie du devis : idée propre au métier (avant / après d'un chantier). Mécanique de défilement connue, pas encore un moment que la profession n'a jamais vu. |
| Contenu (10 %) | 7,0 | Photos réelles des albums du client, légendées par ce qu'elles montrent (`extra/d-fiche-maison-full.png`), faits prouvés (BCE 0886.342.250, capacités depuis 2010, 25 ans, 2 ouvriers + 1 apprenti, zone Namur / Hainaut / Brabant wallon, horaires 08:00-19:00, tous retrouvés dans `client/donnees.json` et `site-actuel/infos.json`). Retenu par : photos de téléphone de qualité inégale, fiches sans commune / année / durée, plusieurs titres et étapes « d'exemple ». |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique / SEO | 7 | un `h1` et un `title` propres sur chaque page capturée (`.logs/d10j3-cap.log`), vraie 404 « Page introuvable » ; audit 0 FAIL, WARN robots / sitemap = faux positif connu sous `base` ; phrase répétée « Voir la fiche Un état comparable chez vous ? » (WARN). |
| Animations / transitions | 7 | rideau continu entre pages (`home/d-90-transition-a/b/c`, `d-91`, `d-92`), bascule au défilement, survols en balayage `backgroundSize` (h-02, h-05, h-06, h-07) ; h-04 (lien de service) ne change que couleur et filet ; FPS 58 / 57 (accueil), 60 / 47 (réalisations, mobile). |
| Accessibilité | 7 | 0 violation axe sur accueil et réalisations ; skip link premier ; focus visible sans défaut ; `reduced.hiddenText` 0, rien ne bouge en mouvement réduit. La 404 brute du crawl (contraste 4,36:1, cible 20 px) n'est pas celle du gabarit (faux positif connu). |
| WPO | 7 | LCP mobile 1,3 s, CLS 0, `loaderMs` null ; une variante de photo manquante (404 réseau) sur Services ; FPS mobile 47 sur Réalisations. |
| Responsive | 5 | accueil, réalisations, devis, entreprise et fiches composés au téléphone (`extra/m-devis-full.png`, `m-fiche-maison-full.png`) ; Services déborde de 58 px et montre un cadre vide (`extra/m-services-full.png`, `m-services-renov.png`). |
| Markup / méta | 7 | audit 0 FAIL ; viewport, titres, alt présents ; OG non revérifié dans cette passe. |

Non noté : le ressenti du mouvement (fluidité de la bascule, du rideau) que des captures fixes ne montrent pas.

## Lecture étalon

Planche : `home/d-01-hero.png` et `home/d-02-scroll.png` (frame la plus forte) face à
`data/portfolio-entreprise-generale/captures/zzdp/desktop-frame-5.png` (zzdp.nl, 7,7). À égaler : « deux temps d'un même
lieu mis en relation par la composition seule, cadres nets, écart de taille franc entre les deux images, titre fixe qui
tient la page ».

**Réponse : `proche`.** Le gabarit tient la mécanique : deux temps du même lieu (coffrage de l'arche / façade posée),
cadres nets sans effet, écart franc (210 px contre 630 px en `d-01`, inversé en `d-02`), titre fixe en grand corps qui
tient la colonne. Il reste en dessous sur deux points visibles : zzdp met les deux temps en *registre* (l'archive noir et
blanc posée exactement sur la vue actuelle, le titre en capitales larges traversant les deux), alors que d10 les
juxtapose seulement ; et le soin du détail flanche dans l'état basculé (bas d'images et légendes désalignés en `d-02`)
et sur Services au téléphone.

## Lecture métier

- **Parcours principal V2 (demande de devis)** : trouvable en moins de 3 s, bouton « Devis » noir en haut à droite de
  chaque page, bureau et mobile, à 1 clic (`d-01`, `m-01`, `extra/d-p404-full.png`, fiches, services). Le formulaire a
  photos, type de travaux, commune, surface, budget, échéance, projet, nom, téléphone ; téléphone cliquable et e-mail en
  tête de page ; mention « Formulaire de démonstration ». Aucun délai de réponse affiché : à ajouter seulement s'il est
  confirmé par le client.
- **V5 (réalisations)** : « Réalisations » à 1 clic partout, filtres par type (Tout, Extension, Construction neuve,
  Rénovation, Intérieur) ; pas de filtre par commune (communes non connues, pas inventées).
- **Contenus obligatoires** : services (6 métiers avec listes, `extra/d-services-full.png`), réalisations et fiches,
  méthode (5 étapes), demande de devis, zone d'intervention (page Entreprise et FAQ), garanties prouvées (BCE, accès à
  la profession) : tous présents. Les fiches n'affichent ni commune, ni année, ni durée.
- **Données d'exemple marquées là où elles s'affichent** : oui. Badges « exemple », « titre d'exemple », « texte
  d'exemple », « Paire(s) à confirmer par le client », « Formulaire de démonstration », mention de pied de page sur
  chaque page. Aucun chiffre ni fait non prouvé repéré (contrôle par grep du dossier client).

## Corrections, les plus rentables d'abord

1. **F1 · technique** : `services/` au téléphone, `photos/transformation-02-cadre-m.webp` est cité dans le `srcset`
   (640w) mais absent de `dist/` (seule référence manquante sur les 73 photos citées) : en 390 px DPR 1 le cadre
   « Isolation de façade » montre le texte alt sur un aplat taupe (`extra/m-services-renov.png`). Générer la variante
   `-m` (et vérifier l'ordre des descripteurs : `-m` 640w, `-s` 960w).
2. **F1 · usabilite** : `services/` déborde de 58 px en 390 px (`scrollWidth` 448, `.etat__cadre` + `img` + `figcaption`
   de 432 px, `.logs/d10j3-ov.log`), page qui glisse sur le côté (`scrollX` 58). Corriger après le point 1 (l'image
   cassée sans dimensions peut en être la cause), puis donner `min-width: 0` / `max-width: 100%` aux cadres du
   diptyque et contrôler `scrollWidth` sur les 13 pages en 390.
3. **F2 · design** : état basculé (`home/d-02-scroll.png`, `extra/d-fiche-maison-v1.png`) : le cadre étroit finit 10 px
   plus haut que le large et sa légende passe sur deux lignes ; caler les deux cadres sur le même bas et les légendes
   sur une même ligne de base (légende sur une ligne ou hauteur réservée).
4. **F2 · design** : `devis/` bureau (`extra/d-devis-full.png`) : sous « Demande de devis », la colonne gauche reste vide
   sur ~900 px dans la bande taupe ; y placer téléphone, adresse, horaires (ou la FAQ) pour composer la bande.
5. **F2 · contenu** : fiches (`extra/d-fiche-maison-full.png`, `d-fiche-garage-full.png`) : aucune ligne de faits
   (commune, année, durée, type) ; ajouter une ligne type + « commune, année : à confirmer » marquée, sans inventer.
6. **F2 · design** : Entreprise et Services d'accueil en liste titre-gauche / filets-droite répétée (`home/d-06-scroll.png`,
   `extra/d-entreprise-full.png`) ; donner à la page Entreprise un diptyque d'état (équipe au travail / dalle coulée y
   est déjà) en tête plutôt qu'après la liste.
7. **F3 · usabilite** : h-04 (liens de service de l'accueil) : seul le texte change de couleur avec le filet ; leur donner
   le même balayage souligné que les autres liens.
8. **F3 · design** : `home/d-07-scroll.png` / `extra/d-devis-full.png` : le `select` « Type de travaux » (48 px) est
   plus bas que les champs voisins (51 px) ; égaliser les hauteurs.
9. **F3 · contenu** : WARN audit, « Voir la fiche / Un état comparable chez vous ? » répété 2 et 3 fois ; varier le
   second lien selon le chantier (« Une grange à transformer ? », « Une annexe en vue ? »), sans promesse.
10. **F3 · technique** : FPS mobile 47 sur Réalisations (`gabarits-item/report.json`) ; alléger la bascule (transform
    seulement, pas de `width`) si c'est elle qui anime au défilement.

## Verdict

**A_REVISER.** Note pondérée du critique 6,85 (auto-notation), sous le seuil de 8 ; étalon `proche` ; 0 F0, mais 2 F1
(image manquante et débordement horizontal de Services au téléphone). Les corrections 1 et 2 lèvent les F1 ; 3 à 6
portent Design et Usabilité vers 7,5.
