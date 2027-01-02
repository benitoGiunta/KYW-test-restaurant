# Revue raw-skills · La Cittadella Pizzeria · passe 2

Verdict : A_CORRIGER (0 F0 · 1 F1 · 3 F2 · 6 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la boîte à pizza (coins coupés, pli en pointillés, étiquettes collées, tranche qui défile), pour commander vite à emporter ou en livraison.

## Scores /10
- Design : 6,5. Palette et Bodoni tenus, accueil et carte mieux composés ; étiquettes invisibles sur la carte, photo de la carte floue.
- Usabilité : 8. Commander et téléphone au premier écran, ancres de la carte justes ; en-tête cassé de 721 à 772 px.
- Créativité : 6. La boîte reste surtout un habillage de coins et de pointillés.
- Contenu : 7. 87 plats et prix exacts, titres factuels, citation corrigée ; adresse triplée sur Infos, même pizza sur deux pages.
- Technique : 9. Build exit 0, 0 erreur console, 0 lien interne mort, 0 débordement (5 pages × 6 largeurs, de 320 à 1440), CLS 0, LCP mobile 976 ms.

## Vérification des corrections de REVISION-1

| id | état | preuve |
|---|---|---|
| F1-1 | corrigé | arcs absents sur fond jaune (`relecteur/Z2.png`) ; voile résiduel, voir F3-1 |
| F1-2 | corrigé | 0 `plan__svg` dans `dist`, nom de rue entier à 390 et 1440 |
| F1-3 | corrigé sur le fond | plus de « -10% » ni de faux bouton (pages et 4 OG) ; qualité des recadrages, voir F2-2 |
| F1-4 | corrigé | « pizzaïolo passionné, j'ai… savoir-faire… d'origine italienne » |
| F1-5 | **partiel** | accueil corrigé ; même défaut sur la carte, voir F1-1 ci-dessous |
| F1-6 | corrigé | `scrollWidth` = largeur à 320, 360, 390, 768, 1024, 1440 sur 5 pages |
| F1-7 | corrigé | clic « Boissons » et « Crée ta pizza » puis chargement `#salades` à 320, 390, 1024, 1440 : ouvert et titre visible |
| F2-1 | corrigé | « Itinéraire » et « Retour à l'accueil » fermés à 390 (`relecteur/P3.png`) |
| F2-2 | corrigé | pizza en colonne droite, h1 carte sur 2 lignes ; reste F3-5 |
| F2-3 | corrigé, avec une régression | téléphone, « Appeler », horaires présents ; voir F2-1 ci-dessous |
| F2-4 | corrigé | titres factuels, « Copier le code » (copie réelle de ECO-10) |
| F2-5 | partiel, acceptable | surtitres réduits, la tranche porte horaires et téléphone |
| F2-6 | corrigé | `destination=` par adresse ; signalement horaires dans `RAPPORT.md` |

## Autres vérifications sans écart
Carte : 87/87 confrontés à `donnees.json` (seul écart voulu : « Client » affiché « Ta pizza ») ; filtres 10, 3, 3 rubriques ; mouvement réduit et sans JavaScript : aucun contenu masqué ; 404.html réelle dessinée ; `noindex`, mention et logo KYW sur les 5 pages ; un h1 par page ; JSON-LD `Restaurant` avec adresse et 11 plages ; `tel:+3281512704` ; commande et réservation en 200.
Faux positifs du QA à ne pas traiter : contraste de la « 404 » (réponse brute de `serve.mjs`), focus « invisible » du radio de filtre, `robots.txt` et sitemap.

Captures du relecteur : `/home/user/KYW-test-restaurant/.shots-la-cittadella-raw-skills-revue2/relecteur/`.

## Findings

### F1 majeur

**F1-1 · Carte : les trois étiquettes « à connaître » sont invisibles et ont l'air d'un bug.** `src/pages/carte.astro:49`, `src/styles/site.css:96-102` (le correctif de la passe 1, `site.css:406`, ne vise que `.etiquettes-accueil__liste`). Crème sur section crème : aucun support visible, il reste trois textes penchés, des pointillés isolés, un prix détaché à l'autre bout de la colonne et un écart irrégulier avant « Cannelloni » (`relecteur/Z3.png`, 1440, 1024, 390). C'est le deuxième écran de la carte. Correction : appliquer à `.selection__signatures .etiquette` le fond kraft et la bordure franche de l'accueil (les listes de la maison et d'Infos, sur fond plus foncé, se voient).

### F2 mineur

**F2-1 · En-tête cassé en tablette portrait.** `src/layouts/Base.astro:84-89`, `src/styles/site.css:120-122`. De 721 à 772 px (dont 768), « La maison » passe sur deux lignes, les liens ne sont plus alignés et l'en-tête monte à 91 px au lieu de 72 (`relecteur/Z6.png`, vue centrale). Effet de l'ajout du téléphone (ancienne F2-3). Correction : `white-space: nowrap` sur les liens et gouttière réduite sous 800 px, ou téléphone masqué jusqu'à 800 px.

**F2-2 · Photos recadrées trop pauvres.** `src/pages/carte.astro:34` : source de 360 × 185 px (`04-detail-garniture.jpg`), agrandie à l'écran (plus de 2 fois en écran dense), pâteuse, avec le bord blanc de la boîte en travers ; `public/og/carte.jpg` l'agrandit environ 3 fois et elle est visiblement floue. `src/pages/maison.astro:23` : 640 px affichés jusqu'à 688 px CSS, et c'est la même pizza que le héros de l'accueil (3 des 4 images OG la montrent). Correction : refaire le recadrage de la maison depuis `01-pizza-hero.jpg` à une taille au moins double de l'affichage ; pour la carte, une photo libre marquée `placeholder: true` (nouvel essai), sinon un recadrage plus large de `07-boite-pizza-large.jpg` (810 px) au-dessus de la mention « -10% » ; régénérer l'OG carte.

**F2-3 · Infos : l'adresse est écrite trois fois au premier écran.** `src/pages/infos.astro:17-30`. h1 « Avenue des Combattants 2, à Namur », chapeau « 5000 Namur. » et grande carte « Avenue des Combattants n° 2 5000 Namur » côte à côte (`relecteur/P2.png`, `P3.png`). Le bloc qui remplace le faux plan n'apporte rien. Correction : h1 sur l'information (« Venir, commander, se faire livrer ») et adresse dans la seule carte, ou carte portant horaires du jour et téléphone.

### F3 finition

- **F3-1** Logo : voile rectangulaire resté dans `src/assets/logo-cittadella.png` (51 729 pixels d'alpha 1 à 29, moyenne 6/255) ; on devine un cartouche dans l'en-tête et le pied (`relecteur/Z1.png`). Mettre à 0 les alphas faibles.
- **F3-2** Orthographe héritée de la source, toujours en ligne : « Arabiata » (carte et `maison.astro`), « Quattro fromaggi », « Tricoloré », « boscaiola gratiné ».
- **F3-3** axe : `landmark-no-duplicate-contentinfo` (modéré) sur les 5 pages, `footer.pied` et pied KYW.
- **F3-4** Mobile : à 390, h1 de l'accueil en 5 lignes avec « livrées » seul ; à 320, « 081 51 27 04 » coupé avant « 04 » et « Commander en ligne » sur 2 lignes dans la barre (`relecteur/Z6.png`). Téléphone en `nowrap`, corps du h1 un peu réduit.
- **F3-5** Accueil 1440 × 900 : bas du couvercle vide sous les horaires, bords de la photo estompés qui font un halo autour de l'assiette (`relecteur/Z4.png`).
- **F3-6** `RAPPORT.md:21-22` périmé : il annonce encore un « plan stylisé » et une citation « reprise telle quelle » avec « d'origines italienne ».

## Ce qui est bien (à ne pas casser)
1. La carte : 87 lignes exactes, rubriques repliables qui s'ouvrent depuis l'index, filtre, prix alignés.
2. Commander, réserver et appeler restent à portée sur toutes les largeurs ; le code ECO-10 se copie avec un retour clair.
3. Aucun débordement de 320 à 1440 px, contenu complet sans JavaScript et en mouvement réduit.
