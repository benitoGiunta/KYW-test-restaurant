# avocats-d15 « Nom en mémos » : jury, passe 2

Estimation, sans lien avec Awwwards. **Auto-notation** : pas d'outil Agent dans cette session, donc pas de critique indépendant. Notation faite d'après les preuves seules, sans lire le code, DESIGN.md ni JURY-1, chaque catégorie partant de 6. Couverture : 11 types de page (accueil, questions, équipe, matières, famille, circulation, honoraires, rendez-vous, contact, mentions, 404 du gabarit), en 1440 et en 390, le 23/12/2026.

Preuves : captures de l'agent captures `.shots-avocats-d15-jury2/` (accueil, questions, 404 du dépôt ; elles suivent le dernier build) ; captures ciblées du jury dans `/tmp/claude-0/s/467410499116/scratchpad/jury2-d15/` (`shots/` pleines pages et hauts de page, `sig/` signature au défilement, filtres, chargements répétés, `pl/` planches).

**L'idée, telle que je la lis :** le nom HEGER est fait de pavés qui portent chacun une vraie question du cabinet ; au défilement, ils se défont en une mosaïque de questions classées par matière, qu'on ouvre sur place ; chaque page intérieure reprend son initiale construite de la même façon.

**Note pondérée stricte : 7,38** (0,4 × 7,3 + 0,3 × 7,4 + 0,2 × 7,6 + 0,1 × 7,2)
**Estimation jury : environ 8,5** (note stricte + 1,1)
**Fourchette, d'après l'estimation :** Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,3 | `sig/hero-t3000.png` : le nom « HEG / ER » sur toute la largeur, construction nette, palette tenue (noir, menthe, gris, jaune). `pl/tops-d1.png` et `pl/tops-d2.png` : l'initiale de chaque page (F, C, M, R, ?) est faite des mêmes pavés, un système cohérent. Points perdus : sur 2 des 6 chargements, le nom arrive incomplet (`sig/d-scroll-0000.png`, `.shots-avocats-d15-jury2/home/d-01-hero.png` : il manque des pavés au E et au R, qui ne se lisent plus) ; texte des pavés en ~10 px gris sur noir dans les initiales intérieures (`pl/tops-d2.png`). |
| Usabilité (30 %) | 7,4 | Rendez-vous dans l'en-tête de chaque page en 1440, barre fixe « Rendez-vous / Appeler » en 390 (`pl/tops-m.png`) ; les filtres de Questions marchent (`pl/q.png` : « Droit de la circulation routière : 16 questions », grille remplie, pas de vide) ; une réponse s'ouvre sur place avec « Le mémo entier » et « Prendre rendez-vous » (`sig/q-ouverte.png`). Points perdus : la rangée de filtres déborde de la page sans repère (« Bail, voisi » coupé, boutons jusqu'à x = 2298 en 1440) ; environ la moitié des tuiles sort du site (avocatsheger.be ↗). |
| Créativité (20 %) | 7,6 | Le nom fait de vraies questions (`sig/hero-t3000.png`), qui se défait en mosaïque au défilement (`pl/sig-d.png`, cadres à 400 et 600 px) ; initiales par page ; 404 « Il manque des titres à une lettre » avec un HEGER troué (`shots/d-404-top.png`). En 390, le nom n'est plus qu'une grille de carrés sans texte (`sig/m-scroll-0000.png`) : la moitié de l'idée disparaît sur téléphone. |
| Contenu (10 %) | 7,2 | Mémos réels du cabinet, 37 réponses, 10 matières avec « Votre situation », fiches avocats (inscription au barreau, formations), honoraires (125 € HTVA, TVA 21 %, convention, abonnement), mentions (BCE 0463.855.780, barreau de Namur). Points perdus : le paragraphe « Dans le détail » de Famille recopie mot pour mot le chapeau du hero (`pl/full-d-matieres_famille.png`) ; audit : environ 50 WARN de phrases répétées sur les pages matières. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | Un h1 par page, titres propres (mesures.json) ; `noindex, nofollow` voulu ; pas de sitemap (WARN connu sous base). |
| Animations/Transitions | 7 | Les pavés quittent les lettres pour la mosaïque (`pl/sig-d.png`) ; transition de page (`home/d-90-transition-*.png`). Le nom incomplet sur 1 chargement sur 3 coûte des points. |
| Accessibilité | 7 | axe : 0 violation sur l'accueil et Questions (la violation de la 404 vient de la 404 du dépôt) ; focus visible ; cibles tactiles de 21 px de haut en 390 (8 par page). |
| WPO | 7,5 | LCP 1 568 ms (accueil, mobile ralenti), CLS 0,019, page la plus lourde 179 Ko. |
| Responsive | 7 | Pas de débordement en 390 sur 11 pages ; en 1440, le h2 « Coordonnées » de Contact déborde de sa colonne (scrollWidth > clientWidth). |
| Balisage/Métadonnées | 7 | Titres et robots présents sur les 11 pages ; mention « Maquette KYW, certaines données sont illustratives » dans chaque pied de page. |

## Lecture étalon (dnco.com, `data/portfolio-avocats/captures/dnco/desktop-haut.png`)

Planche : `sig/hero-t3000.png` (nom complet) et `sig/d-scroll-0000.png` (nom incomplet), à comparer à dnco desktop-haut.
Quand il est complet, le nom tient toute la largeur et commande l'écran, avec une construction aussi nette que celle de dnco. Les pavés portent du vrai texte qu'on peut lire de près, ce que dnco n'a pas. La typographie (grotesque grasse pour les titres, corps léger) tient la comparaison. En revanche, sur un chargement sur trois le nom perd des pavés, et le E et le R du bas ne se lisent plus : là, la comparaison tombe. **Verdict étalon : `proche`**, sous réserve que le nom arrive toujours complet.

## Lecture métier

- **Parcours principal (V1, rendez-vous)** : trouvable en moins de 3 s et à 1 clic depuis chaque page (bouton jaune dans l'en-tête en 1440, barre fixe en 390, 3 à 43 liens vers rendez-vous par page). La page Rendez-vous a téléphone, e-mail et un formulaire « Exposer votre situation » (qualité, matière, urgence, date d'audience), marqué « formulaire de démonstration sans serveur ».
- **Contenus obligatoires** : matières avec situations concrètes ✔, avocats (statut, inscription, formations, portraits réels ou monogramme) ✔, honoraires (mode de calcul, taux, TVA 21 %, convention) ✔, premier rendez-vous ✔ (le déroulé en étapes n'est pas visible), contact et accès (adresse, horaires, accès, juridictions) ✔, mentions déontologiques (barreau, BCE, AVOCATS.BE) ✔. Pas de téléphone dans l'en-tête en 1440 (V3 n'est pas essentiel ici).
- **Données d'exemple marquées** : mention illustrative dans chaque pied de page ; « les montants et les règles sont à vérifier avec un avocat » (Questions) ; « portraits repris du site du cabinet, droits à confirmer » (Mentions) ; formulaire marqué démonstration. Je n'ai pas vu de chiffre inventé sans marque.

## Corrections, les plus rentables d'abord

1. **F1 · design** : le nom du hero arrive incomplet sur 2 des 6 chargements en 1440. Il manque 8 à 10 pavés (E et R de la ligne du bas, barre basse du G) et le nom ne se lit plus ; mesure de la part de pixels sombres dans la zone du nom : 0,35 au lieu de 0,475 (`sig/repro-*.png`, `sig/d-scroll-0000.png`, `home/d-01-hero.png` de l'agent captures). Rendre le placement déterministe, ou vérifier après l'animation d'entrée que chaque cellule de lettre a son pavé (repli : pavé plein sans texte), puis contrôler 10 chargements de suite.
2. **F2 · design** : les initiales des pages intérieures portent leurs questions en ~10 px gris sur noir, illisibles à distance normale (`pl/tops-d2.png`), alors que l'idée promet des titres « entiers et lisibles ». Monter à 12-13 px et éclaircir l'encre, ou n'afficher que 2 ou 3 questions plus grandes par initiale.
3. **F2 · creativite** : en 390, le nom n'est qu'une grille de carrés sans texte (`sig/m-scroll-0000.png`). Garder au moins quelques pavés lisibles (une question par lettre), ou un geste qui montre que chaque carré est une question.
4. **F2 · contenu** : le texte « Dans le détail » des pages matières répète mot pour mot le chapeau du hero (Famille : « Une situation familiale difficile… ») ; audit : environ 50 WARN de phrases répétées, dont « Le mémo entier sur avocatsheger.be ↗ Une question proche ? » 4 à 5 fois par page. Garder le chapeau à un seul endroit et réduire le bloc répété à un lien.
5. **F3 · usabilite** : la rangée de filtres de Questions déborde à droite sans repère (« Bail, voisi » coupé en 1440). Ajouter un fondu ou une flèche en bord, ou passer à la ligne en bureau.
6. **F3 · design** : pas de survol sur « Prendre rendez-vous » (accueil) ni sur le filtre « Toutes » (QA-jury2 : noHoverChange). Donner à ces boutons le même remplissage que les pavés (jaune au survol).
7. **F3 · technique** : le h2 « Coordonnées » de Contact déborde de sa colonne en 1440 et touche « Heures ». Réduire sa taille dans cette grille à 4 colonnes.
8. **F3 · usabilite** : 8 cibles tactiles de 21 px de haut en 390 (liens des pieds de tuiles) : les monter à 44 px de zone active.

## Mesures

LCP mobile 1 568 ms (accueil), 1 184 ms (Questions) ; CLS 0,019 au plus ; FPS au défilement 60 en 1440, 40 à 57 en 390 ; axe sérieux : 0 sur le gabarit (1 sur la 404 du dépôt, hors gabarit) ; débordement : aucun en 390 sur 11 pages ; noHoverChange : 3 cibles sur l'accueil, 3 sur Questions ; mouvement au repos : non ; audit 0 FAIL, 54 WARN.
Non noté : la sensation du mouvement (les images fixes ne la montrent pas).

## Verdict

Estimation jury 8,5 ≥ seuil 8, étalon `proche`, 0 F0, mais **1 F1** (nom du hero incomplet sur 1 chargement sur 3) : **A_REVISER**.
