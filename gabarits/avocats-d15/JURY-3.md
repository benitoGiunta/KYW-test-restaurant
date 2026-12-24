# Jury 3 — gabarits/avocats-d15 (direction d15 « Nom en mémos »)

Estimation, sans lien avec Awwwards. **Auto-notation (`self`)** : pas d'outil Agent dans cette session, donc pas de
critique neuf. Notation faite à l'aveugle autant que possible : captures et mesures seulement, ni code source, ni
DESIGN.md, ni jurys ou révisions précédents (seul le DOM construit a été lu pour viser les sélecteurs des scripts de
preuve). 10 types de page notés le 23/12/2026 : accueil, Questions, Matières, une matière (Famille), Avocats, Honoraires,
Rendez-vous, Contact, Mentions, 404 du gabarit.

Preuves : `.shots-avocats-d15-jury3/` (agent captures : accueil, Questions, 404 racine) ; compléments du jury dans
`/tmp/claude-0/s/467410499116/scratchpad/jury-d15-p3/` : `pages/` (haut de fenêtre et pleine page, 1440 et 390, pour 10
pages, `mesures.json`), `inter/` (hero rechargé 6 fois, filtres, ouverture d'une réponse, transition), `tt/` (transition
image par image) ; planche étalon `gabarits/avocats-d15/etalon-jury3.png`. Serveur sur le port 4529, arrêté.

**L'idée, telle que lue :** le nom HEGER est composé de pavés noirs, chacun portant une vraie question traitée par le
cabinet ; la page se déplie ensuite en mosaïque de questions qui s'ouvrent sur place, et chaque page intérieure porte sa
lettre faite des mêmes pavés.

**Note stricte du critique : 7,5** (0,4 × 7,5 Design + 0,3 × 7,5 Usabilité + 0,2 × 7,5 Créativité + 0,1 × 7,5 Contenu)
**Estimation jury : environ 8,6** (note stricte + 1,1, `calibration.md`)
**Bande, d'après l'estimation :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,5 | `home/d-01-hero` : 5 lettres en grille de pavés noirs sur fond cassé, titres lisibles dans chaque pavé, nom sur deux lignes (HEG / ER) ; système tenu partout : lettre-glyphe en pavés en tête de chaque page (`pages/*-d-top` : M, A, C, ? …), palette noir / menthe / gris / jaune, grotesque unique. 404 du gabarit très soignée (`pages/404.html-d-top` : HEGER dont le G n'a plus de titres, « Il manque des titres à une lettre »). Survols en aplat jaune d'une seule voix (`hover.png`, h-02 à h-06). Ce qui retient sous 8 : mosaïque à 4 colonnes égales et hauteurs uniformes sur 6 062 px (Questions) et 8 875 px (accueil bureau), 11 526 px au téléphone ; sections hors système en colonnes de texte et puces (`inter/mat.png` « Services », Avocats « Le cabinet ») ; tuile référent orpheline collée au bord gauche sur Famille (`inter/fam.png`, x = 0 alors que la colonne est à 70 px) ; glyphe M de Mentions qui se lit H. |
| Usabilité (30 %) | 7,5 | Orientation immédiate : nav 5 entrées + bouton jaune « Rendez-vous » sur chaque page bureau, barre collante « Rendez-vous / Appeler » au téléphone (`pages/*-m-top`) ; filtres de Questions fonctionnels avec compteur (« Indemnisation des dommages corporels : 10 questions », 16/10/4/8/11/17/19/13/4 tuiles visibles selon le filtre, `inter/filtre-2`, `filtre-9`) ; réponse ouverte sur place avec « Le mémo entier » et « Rendez-vous » (`inter/rep-400`). Pertes : transition de page de ~1,3 s dont ~0,6 s d'écran entièrement noir (`tt/` : 94-100 % de pixels noirs de 516 à 1 154 ms) ; LCP mobile accueil 3 144 ms (img) ; 46 img/s au téléphone sur l'accueil ; CTA « Prendre rendez-vous » de la bande basse sans survol (`hover.noHoverChange` h-07). |
| Créativité (20 %) | 7,5 | Idée propre au sujet et tenue : le nom du cabinet fait de ses propres questions, la même brique sert de glyphe de page, de tuile de mosaïque, de 404. Hero identique sur 6 chargements neufs (`heros.png`). Non prouvé par les images fixes : le détachement des pavés vers la mosaïque (aucun cadre intermédiaire entre `d-01` et `d-02`). La transition de page est un rideau noir générique, sans lien avec les pavés ; l'ouverture d'une réponse est une coupe sèche (cadres à 150, 400 et 1 200 ms identiques). |
| Contenu (10 %) | 7,5 | Titres réels des mémos du cabinet, 5 avocats avec parcours, publications, honoraires détaillés (convention, 125 € HTVA, abonnement, TVA 21 %, frais, débours, protection juridique, barème proportionnel 15 % à 6 %), formulaire qualifiant (matière, urgence, date d'audience, partie adverse, assurance PJ), mentions déontologiques. Faiblesses : « Au forfait » réduit à une puce (`inter/hon.png`), biographies quasi identiques de Perrine Colot et Inès Pierard (audit : 4 phrases répétées sur /avocats/), libellé « Au barreau de Namur, collaboration » pour une avocate inscrite depuis 1989, « assistante administrative et comptable » en minuscules à côté de « Avocat associé ». |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique / SEO | 8 | Un h1 par page, titres uniques (`mesures.json`), robots.txt et sitemap présents dans le gabarit (le WARN de l'audit vient de la racine servie), 404 du gabarit dédiée. |
| Animations / transitions | 7 | Survols en aplat cohérents ; transition continue mais longue et noire ; réponse ouverte sans mouvement ; 60 img/s bureau. |
| Accessibilité | 8 | 0 violation grave sur les pages du gabarit (la violation de contraste de QA vient de la 404 racine du dépôt) ; premier arrêt clavier « Aller au contenu » (`keyboard.stops[0]`, faux négatif connu de `skipLinkFirst`) ; focus visibles ; mouvement réduit sans texte caché. 4 contrastes « à vérifier » sur Questions. Échap ne referme pas une réponse ouverte. |
| WPO | 7 | Page la plus lourde 179 Ko, JS 5 Ko gz ; CLS ≤ 0,011 ; LCP mobile 3 144 ms sur l'accueil (1 060 ms sur Questions). |
| Responsive | 8 | Aucun débordement sur 10 pages à 390 (`mesures.json`, `sw` = 390) ; rangée de filtres en défilement horizontal voulu (`overflow-x: auto`) ; hero mobile recomposé (HEGER en pavés pleins + liste H-E-G-E-R) ; cibles tactiles ≥ 24 px. |
| Balisage / métadonnées | 8 | Audit : 0 FAIL ; og.jpg, favicon, noindex et mention « Maquette KYW, certaines données sont illustratives » sur toutes les pages ; pied KYW présent partout. |

## Lecture étalon (dnco, `desktop-haut`) : `proche`

Planche `gabarits/avocats-d15/etalon-jury3.png` (hero du gabarit à gauche, dnco à droite). dnco pose quatre lettres
pleines qui tiennent toute la largeur et se lisent d'un coup. Ici le nom tient aussi toute la première fenêtre et la
construction est nette (grille régulière, gouttières égales, texte réel lisible de près), au même niveau de soin du
détail. Mais les lettres, dessinées sur une grille de 3 × 4 avec des cases vides internes, se lisent moins vite que
celles de dnco : il faut une seconde pour reconnaître HEG / ER, et la seconde ligne laisse le tiers droit vide. La 404 du
gabarit et le hero mobile, aux pavés pleins, prouvent que la lecture peut être immédiate. Tient la comparaison en
composition et en soin, un cran en dessous en évidence typographique.

## Lecture métier

- **Parcours principal en 3 s et à 1 clic de chaque page** : oui. Bouton « Rendez-vous » jaune dans l'en-tête bureau de
  toutes les pages (`rdv` ≥ 2 sur chaque page, `mesures.json`), barre collante « Rendez-vous / Appeler » au téléphone
  sur toutes les pages, lien tel: partout. Le V5 de la direction (parcourir les mémos puis contacter) passe par la
  mosaïque : chaque réponse ouverte porte « Rendez-vous ».
- **Contenus obligatoires** : Matières (10, situations « Votre situation », référent « Au cabinet pour cette matière »,
  questions par matière), Avocats (fiches, parcours, matières préférentielles, publications), Honoraires et frais,
  Premier rendez-vous (« Comment cela se passe », « Le premier rendez-vous », « À apporter », vérification du conflit
  d'intérêts), Contact et accès (adresse, heures, accès, juridictions), Mentions déontologiques (Barreau de Namur,
  AVOCATS.BE, BCE, TVA) : tous présents. Manque mineur : délai de réponse non annoncé.
- **Données d'exemple marquées** : oui là où elles s'affichent (étiquettes « exemple » sur Rendez-vous, « à confirmer avec
  le cabinet » sur Contact, formulaire « de démonstration sans serveur »). Honoraires et barème proviennent du client
  (`donnees.json`). Rien d'inventé non marqué relevé.

## Corrections, les plus rentables d'abord

1. **F2 · usabilite** — Transition de page ~1,3 s dont ~0,6 s d'écran entièrement noir (`tt/`, 516 à 1 154 ms) : la
   ramener sous 600 ms au total, sans plage noire pleine ; idéalement le rideau fait des pavés de la page (même brique
   que le hero) plutôt qu'un aplat.
2. **F2 · technique** — LCP mobile de l'accueil 3 144 ms (élément `img`, le portrait de la mosaïque visible en bas de
   `m-01`) : servir une variante 390/640 px en srcset et `fetchpriority="high"` sur cette image, ou la sortir de la
   première fenêtre mobile pour que le texte reste le LCP (Questions : 1 060 ms).
3. **F2 · design** — Mosaïque monotone : 4 colonnes égales, tuiles de hauteur uniforme sur 6 000 à 11 500 px. Varier les
   portées (têtes de matière et portraits sur 2 × 2, mémos ouverts sur 2 × 1) et écourter la mosaïque de l'accueil (une
   sélection par matière, le reste sur Questions).
4. **F2 · design** — Famille, « Au cabinet pour cette matière » (`inter/fam.png`) : tuile référent seule, collée à x = 0
   quand le contenu est à 70 px, grand noir presque vide ; l'aligner sur la colonne et la présenter comme les fiches
   (nom, statut, lien vers sa fiche).
5. **F2 · design** — Sections hors système : Matières « Services » (`inter/mat.png`, 4 colonnes de puces longues) et
   Avocats « Le cabinet » : les remettre dans la grille de pavés (un pavé par service ou valeur, titres en display) ou
   les raccourcir.
6. **F2 · usabilite** — Bouton « Prendre rendez-vous » de la bande basse de l'accueil sans réaction au survol
   (`hover.noHoverChange` h-07) ; lui donner l'inversion jaune / noir des autres CTA. Idem logo (h-04 Questions).
7. **F3 · creativite** — Ouverture d'une réponse en coupe sèche (`inter/rep-150` = `rep-1200`) : faire grandir le pavé
   (largeur puis hauteur, ~250 ms) ; Échap devrait refermer.
8. **F3 · contenu** — « Au forfait » réduit à une puce ; « Au barreau de Namur, collaboration » à remplacer par
   « Avocate collaboratrice » ; biographies Colot / Pierard à différencier ; majuscule au rôle de Cécile Vranckx ;
   annoncer le délai de réponse.
9. **F3 · design** — Glyphe de Mentions (`pages/mentions-d-top`) qui se lit H : redessiner un M (diagonales en
   escalier) ou utiliser la lettre de la page.
10. **F3 · technique** — 4 contrastes « à vérifier » sur Questions (petits textes « avocatsheger.be ↗ » sur menthe) :
    mesurer et foncer si < 4,5:1.

## Mesuré

LCP mobile : accueil 3 144 ms, Questions 1 060 ms ; CLS mobile 0,011 / 0 ; pas de préchargeur ; FPS mobile 46 (accueil)
et 60 (Questions), bureau 60 ; 0 violation axe grave sur les pages du gabarit (1 sur la 404 racine du dépôt, hors
gabarit) ; aucun débordement à 1440 et 390 sur 10 pages ; `noHoverChange` : h-07 « Prendre rendez-vous » (accueil),
logo et « Questions » (page active) ; `colorOnly` : 3 + 3 cibles, toutes en aplat jaune plein à l'ouverture des paires
(traitement réel) ; mouvement réduit respecté, 0 texte caché ; audit : 0 FAIL, 7 WARN (phrases répétées sur /avocats/
et /matieres/circulation/, robots et sitemap absents à la racine servie mais présents dans le gabarit). Hero complet
sur 6 chargements neufs ; filtres de Questions fonctionnels (tuiles visibles = tuiles retenues pour les 10 filtres).

Non noté : ce que des images fixes ne montrent pas (sensation du mouvement des pavés vers la mosaïque).

## Verdict : **ACCEPTE**

Estimation jury environ 8,6 ≥ seuil 8 ; étalon `proche` ; 0 F0, 0 F1 (6 F2, 4 F3 laissés à la discrétion de la
correction).
