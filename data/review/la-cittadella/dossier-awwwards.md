# Dossier de correction · la-cittadella / awwwards

Site local : http://127.0.0.1:9733/la-cittadella/awwwards/ · en ligne : https://kyw-test-restaurant.vercel.app/la-cittadella/awwwards/

## 1. À lire avec Read, dans un seul message
- `.shots-a4-la-cittadella-awwwards/accueil/planche.png`
- `.shots-a4-la-cittadella-awwwards/carte/planche.png`
- `.shots-a4-la-cittadella-awwwards/reservation/planche.png`
- `.shots-a4-la-cittadella-awwwards/histoire/planche.png`

## 2. Parcours visiteur (iPhone, iPad portrait et paysage, PC 1440 et 1280 ; mouvement réduit et 4G lente sur iPhone)
3 défaut(s) regroupé(s). Confirme ou écarte chacun ; capture d'un défaut mineur seulement si le doute demande de la voir.
- **P01** disposition · mineur · iphone · pages carte/ : l'ancre « Crée ta pizza » amène le titre de la section sous l'en-tête fixe. Preuve : haut de la section 80 px, bas de l'en-tête 659 px. Capture : `.shots-pv-la-cittadella-awwwards/iphone/d01.png`
- **P02** disposition · mineur · iphone · pages carte/ : l'ancre « Pizza végétarienne » amène le titre de la section sous l'en-tête fixe. Preuve : haut de la section 291 px, bas de l'en-tête 659 px. Capture : `.shots-pv-la-cittadella-awwwards/iphone/d02.png`
- **P03** disposition · mineur · iphone · pages carte/ : l'ancre « Pizza viande » amène le titre de la section sous l'en-tête fixe. Preuve : haut de la section 80 px, bas de l'en-tête 659 px. Capture : `.shots-pv-la-cittadella-awwwards/iphone/d03.png`
- mesures 4G lente (accueil, iPhone) : {'lcp_ms': 1248, 'cls': 0, 'chargement_ms': 4657, 'poids_ko': 303}

## 3. Contrôle des bords (390, 834, 1194, 1440 px) : 0 élément(s)
Chacun demande une décision dans la revue (`bords`: corrige / faux_positif / refuse + raison). Faux positif courant : carte d'un carrousel ou d'une piste qui défile (rognée par construction), photo plein cadre.

## 4. Libellés de brouillon (scan) : 0

## 5. Anti-slop avant (Impeccable 4.13.20) : 1/1 (total/distincts)
- tight-leading : `line-height 0.98x (need >=1.3)`

### ANTISLOP.md (ce qui est gardé est protégé, ce qui est retiré ne revient pas)
# ANTISLOP : La Cittadella, awwwards « Les anneaux » (23/12/2026)

DA protégée et inchangée : palette, Rozha One + Schibsted Grotesk, mise en page, disque aux trois anneaux.

## Mesures (Impeccable 4.13.20)
| | total | slop | défauts distincts |
|---|---|---|---|
| Avant | 2 | 0 | 2 |
| Après | 1 | 0 | 1 |

## Changements
- Texte (11 passages) : chute à deux-points, triade « Réserver, commander, venir », répétition « avenue des Combattants » dans deux descriptions, 404 et transitions reformulées.
- Produits frais : attribués à la maison (« La maison annonce… »), comme dans donnees.json > valeurs (« dit le site »).
- UI : libellés de la page Histoire passés en casse de phrase ; interligne 1,2 → 1,3.
- Mouvement : la dérive de repos des anneaux s'arrête après 4,5 s (pointeur toujours actif) ; DESIGN.md mis à jour. Tracé au défilement intact.
- Jours fériés : aucun état « ouvert / fermé » en direct sur ce site. Note ajoutée sous les deux tableaux d'horaires (pied et Réserver) : appeler avant de venir.

## Signalement gardé
- `tight-leading` 0,98 sur l'accueil : titre display (`.statement__texte`, balisé en `<p>`), faux positif.

## À savoir
- Les données ne disent rien des jours fériés (25/12 et 01/01/2027 tombent un vendredi) ; rien n'a été inventé.
- Horaires : page /contact du site client ; dossier.md relève des sources divergentes, à vérifier auprès du restaurant.
- JSON-LD : horaires hebdomadaires seuls, sans exception pour les fériés.

## 6. Dates, saisons et offres peut-être périmées (2027-01-02) : 2
Indices seulement : une saison sans date ou une année passée affichée comme actuelle est un problème `contenu` ; une date historique (fondation, avis daté) ne l'est pas.
- histoire : « 3 septembre 2020 » dans « La maison est installée avenue des Combattants, au numéro 2. La société a été créée le 3 septembre 2020. La maison annon »
- histoire : « 3 septembre 2020 » dans « 3 septembre 2020 »

## 7. Horaires affichés contre donnees.json
donnees.json : {"lundi": "10:30-14:15, 17:00-22:45", "mardi": "10:30-14:15, 17:00-22:45", "mercredi": "fermé", "jeudi": "10:30-14:15, 17:00-22:45", "vendredi": "10:30-14:15, 17:00-22:45", "samedi": "17:00-22:45", "dimanche": "10:30-14:15, 17:00-22:45"}
Écarts probables (0) :
Lignes affichées avec un jour ou une heure :
- accueil : Pizzeria à Namur, avenue des Combattants. À emporter ou livrée, midi et soir, soir seulement le samedi, fermé le mercredi.
- accueil : Lundi
- accueil : 10 h 30 à 14 h 15 · 17 h à 22 h 45
- accueil : Mardi
- accueil : Mercredi
- accueil : Jeudi
- accueil : Vendredi
- accueil : Samedi
- accueil : 17 h à 22 h 45
- accueil : Dimanche

## 8. Texte visible des pages cibles (lignes communes à toutes les pages retirées)
### accueil
La Cittadella Pizzeria | Pizzeria à Namur, à emporter et en livraison Aller au contenu ¶ La ¶ Cittadella ¶ Pizzeria à Namur, avenue des Combattants. À emporter ou livrée, midi et soir, soir seulement le samedi, fermé le mercredi. ¶ Appeler le 081 51 27 04 ¶ Voir la carte ¶ Code ECO-10 : 10 % de réduction. ¶ Dix ans de four en Italie, puis l’avenue des Combattants. ¶ Le pizzaïolo raconte ce parcours. Lire l’histoire de la maison ¶ Le four Avenue des Combattants 2 ¶ Trois zones, trois anneaux autour du four. ¶ 1 ¶ Première zone ¶ dès 14 € ¶ livraison gratuite ¶ 2 ¶ Deuxième zone ¶ dès 22 € ¶ livraison 3 € ¶ 3 ¶ Troisième zone ¶ dès 40 € ¶ livraison 5 € ¶ Nous livrons à Jambes, Saint-Marc, Vedrin, Bouge, Dave et dans d’autres quartiers voisins. ¶ La carte, par secteurs ¶ 51 pizzas en trois familles, des pâtes, deux plats de four, des salades, des desserts. ¶ Crée ta pizza ¶ 1 formule ¶ dès 12 € ¶ Pizza végétarienne ¶ 14 recettes ¶ dès 8 € ¶ Pizza poisson ¶ 10 recettes ¶ dès 11 € ¶ Pizza viande ¶ 27 recettes ¶ dès 10 € ¶ Originals ¶ 2 choix ¶ dès 12 € ¶ Pain ¶ 3 choix ¶ dès 5 € ¶ Pâtes ¶ 13 choix ¶ dès 9 € ¶ Salades ¶ 5 choix ¶ dès 7 € ¶ Dessert ¶ 3 choix ¶ dès 5 € ¶ Composez la vôtre. ¶ Crée ta pizza : trois ingrédients au choix, dès 12 €. La carte a aussi une pizza du pays, la Namuroise, aux moules, à la crème, à l’ail et au persil. ¶ Commander sur le site de la maison ¶ La boîte de la maison (visuel du site de la maison). ¶ À table, ou ¶ chez vous. ¶ Appeler le 081 51 27 04 ¶ Réserver ou commander ¶ Visuels du site de la maison. Site de la maison : cittadellapizzeria-srl.be ¶ .
### carte
La carte | La Cittadella Pizzeria Aller au contenu ¶ 51 pizzas, des pâtes, la lasagne maison, des salades. Les prix marqués « dès » sont des prix de départ : le détail se choisit à la commande, sur le site de la maison ¶ . ¶ Crée ta pizza ¶ Pizza végétarienne ¶ Pizza poisson ¶ Pizza viande ¶ Originals ¶ Pain ¶ Pâtes ¶ Salades ¶ Dessert ¶ Boissons ¶ Crée ta pizza 1 ¶ Votre composition ¶ 3 ingrédients aux choix ¶ dès ¶ 12 € ¶ Pizza végétarienne 14 ¶ Margherita ¶ Sauce tomate, Mozzarella ¶ dès ¶ 8 € ¶ Paysanne ¶ Sauce tomate, Mozzarella, Oignon, Tomate fraiche, Parmesan, Chèvre ¶ dès ¶ 10 € ¶ Favola ¶ Sauce tomate, Mozzarella, Épinard, Artichaud, Oignon ¶ dès ¶ 10 € ¶ Quattro fromaggi ¶ Sauce tomate, Mozzarella, 4 sortes de fromage ¶ dès ¶ 11 € ¶ Courgette ¶ Sauce tomate, Mozzarella, Courgette grillée, Ail, Tomate fraiche ¶ dès ¶ 11 € ¶ Tricoloré ¶ Huile d'olive, Mozzarella, Tomate fraiche, Poivron grillé, Parmesan ¶ dès ¶ 12 € ¶ Blanche neige ¶ Crème fraiche, Mozzarella, Gorgonzola, Champignon ¶ dès ¶ 12 € ¶ Caprera ¶ Sauce Tomate, Mozzarella, Chèvre, Noix, Miel, Rucola ¶ dès ¶ 12 € ¶ Végétarienne ¶ Sauce Tomate, Mozzarella, Poivron, Champignon, Artichaud, Aubergine, Épinard, Olive ¶ dès ¶ 12 € ¶ Mélanzane ¶ Sauce Tomate, Mozzarella, Aubergine grillée, Ail, Tomate fraiche ¶ dès ¶ 12 € ¶ Santa Lucia ¶ Sauce Tomate, Mozzarella, Tomate fraiche, Basilic, Huile d'olive ¶ dès ¶ 12 € ¶ Primavera ¶ Sauce Tomate, Mozzarella, Tomate cerise, Roquette, Tranche de parmesan ¶ dès ¶ 12 € ¶ Fantasia ¶ Huile d'olive, Mozzarella, Tomate fraiche, Aubergine, Gorgonzola, Épinard, Parmesan ¶ dès ¶ 12 € ¶ Multi fromage ¶ Sauce tomate, Chèvre, Reblochon, Gorgonzola ¶ dès ¶ 12 € ¶ Pizza poisson 10 ¶ Caprese ¶ Sauce tomate, Mozzarella, Tomate fraiche, Anchois, Câpres ¶ dès ¶ 11 € ¶ Sicilienne ¶ Sauce tomate, Mozzarella, Oignon, Anchois, Ail, Olive, Câpres ¶ dès ¶ 11 € ¶ Thon ¶ Sauce tomate, Mozzarella, Thon, Oignon, Œufs, Câpres ¶ dès ¶ 11 € ¶ Napoli ¶ Sauce tomate, Mozzarella, Poivron grillé, Anchois, Ail, Olive, Câpres ¶ dès ¶ 11 € ¶ Express ¶ Sauce Tomate, Mozzarella, Jambon, Olive, Artichaud, Anchois, Œufs, Champignon ¶ dès ¶ 12 € ¶ Fruit de mer ¶ Sauce Tomate, Mozzarella, Cocktail de fruit de mer ¶ dès ¶ 12 € ¶ Salmone ¶ Sauce tomate
### reservation
Réserver ou commander | La Cittadella Pizzeria Aller au contenu ¶ Réserver ou commander. ¶ Le plus simple est de téléphoner. La réservation de table et la commande en ligne passent par le site de la maison. ¶ Par téléphone ¶ En ligne ¶ Réserver une table ¶ Commander ¶ Les deux liens ouvrent le site de la maison dans un nouvel onglet. ¶ Venir ¶ Ouvrir le plan ¶ La livraison, zone par zone ¶ 1 ¶ Première zone ¶ commande dès 14 € ¶ livraison gratuite ¶ 2 ¶ Deuxième zone ¶ commande dès 22 € ¶ livraison 3 € ¶ 3 ¶ Troisième zone ¶ commande dès 40 € ¶ livraison 5 € ¶ Nous livrons à Jambes, Saint-Marc, Vedrin, Bouge, Dave, Champion, Erpent, Belgrade, Flawinne, Wierde. Code ECO-10 : 10 % de réduction.
### histoire
Histoire | La Cittadella Pizzeria Aller au contenu ¶ Dix ans de four, puis Namur. ¶ Le pizzaïolo de La Cittadella compte dix ans de carrière en Italie avant d’ouvrir à Namur. ¶ La maison est installée avenue des Combattants, au numéro 2. La société a été créée le 3 septembre 2020. La maison annonce des produits frais d’origine italienne. ¶ À la carte : une cinquantaine de pizzas, des pâtes, la lasagne maison et le cannelloni gratiné, des salades et trois desserts. La Namuroise, pizza du pays, réunit moules, crème, ail et persil. ¶ Voir la carte ¶ Visuel du site de la maison. ¶ Adresse ¶ Avenue des Combattants 2, 5000 Namur ¶ Société créée le ¶ 3 septembre 2020 ¶ Pizza du pays ¶ La Namuroise : moules, crème, ail, persil, tomate cerise ¶ Plats de four ¶ Lasagne maison, cannelloni gratiné ¶ À table, ou ¶ chez vous. ¶ Appeler le 081 51 27 04 ¶ Réserver ou commander ¶ Visuels du site de la maison. Site de la maison : cittadellapizzeria-srl.be ¶ .
Lignes communes (en-tête, menu, pied) : 081 51 27 04 ¶ 10 h 30 à 14 h 15 · 17 h à 22 h 45 ¶ 17 h à 22 h 45 ¶ 5000 Namur ¶ Appeler ¶ Avenue des Combattants 2 ¶ Avenue des Combattants 2, Namur ¶ Dimanche ¶ Fermé ¶ Histoire ¶ Horaires ¶ Jeudi ¶ La Cittadella ¶ La carte ¶ Les jours fériés, dont le 25 décembre et le 1er janvier, appelez avant de venir. ¶ Lundi ¶ Mardi ¶ Menu ¶ Mercredi ¶ Réserver ¶ Samedi ¶ Vendredi

## 9. Fichiers sources
src/components/Anneaux.astro(2k) src/components/Header.astro(1k) src/components/Photo.astro(0k) src/components/Pied.astro(1k) src/data/carte.json(13k) src/data/site.ts(4k) src/engine/astro.ts(1k) src/engine/env.ts(0k) src/engine/index.ts(3k) src/engine/interactions.ts(1k) src/engine/loader.ts(3k) src/engine/reveal.ts(4k) src/engine/scroll.ts(2k) src/engine/transition.ts(1k) src/layouts/Base.astro(4k) src/lib/photos.ts(0k) src/lib/url.ts(0k) src/motion/anneaux.ts(4k) src/motion/idle.ts(0k) src/motion/menu.ts(3k) src/motion/setup.ts(1k) src/pages/404.astro(0k) src/pages/carte.astro(1k) src/pages/histoire.astro(1k) src/pages/index.astro(4k) src/pages/reservation.astro(3k) src/styles/engine.css(4k) src/styles/site.css(21k) src/styles/tokens.css(2k)

## 10. Leçons de correction (agents/lecons/revision.md)
- 15/11/2026 (correcteur-site) : un « à confirmer » vient souvent d'un drapeau de données (aConfirmer, placeholder) lu à plusieurs endroits (ligne de temps, badge JS, schéma) ; retirer le drapeau à la source, puis grepper le script de badge et le scan dist.
- 2026-11-15 · atelier-de-bossime legacy : le scan des brouillons ne rend que les clés non vides (`{}` = 0) ; un formulaire sans backend se relie par mailto: généré en JS plutôt que d'afficher « pas encore relié ».
- 2026-11-15 · atelier-de-bossime awwwards : un guillemet suspendu (text-indent négatif) dans un titre découpé en lignes (data-split) est rogné par le masque de la ligne ; préférer un padding-left court sans retrait négatif.
- 2026-11-15 · atelier-de-bossime portfolio (correcteur) : retirer un portrait non prouvé de `equipe` retire aussi le doublon de photo ; le gabarit de loader garde MIN/MAX du moteur, les ramener à 0,35/0,9 s pour que is-loaded arrive sous 1,5 s.
- 2026-11-15 · partage legacy : les panneaux d'onglets sont masqués (display:none), donc getBoundingClientRect y vaut 0 ; activer l'onglet avant de mesurer une grille de la carte.
- 2026-11-15 · partage portfolio (correcteur) : un widget « suggestion du jour » dont l'attribution aux jours est inventée se retire en le rendant sans date ; vérifier data-jour dans dist.
- 2026-11-15 : serve.mjs prend `--port N` (pas d'argument positionnel) ; Chromium Playwright : chercher `chrome` sous /opt/pw-browsers/chromium-*/chrome-linux64/.
- 2026-11-15 : correcteur-site, un brouillon « (attribution illustrative) » s'élimine à la source (champs `voix*`, `platsFetiches*`), pas en retirant le texte ; l'apostrophe typographique se règle une fois dans la fonction `nbsp` des données.
- 2026-11-15 · chez-guillaume portfolio : shoot --crawl dépasse 120 s (passe en fond) ; attendre la fin avant de lancer autre chose ; le scan brouillon rendait 0 car les drapeaux placeholder étaient tous à false.
- 2026-11-15 · incorrect legacy (correcteur-site) : un texte d'adresse vectorisé dans le logo client ne se réduit pas par CSS ; recadrer le viewBox d'une copie (ex. logo-tete.svg, sans la ligne basse) et la passer par une prop du composant Logo, sans toucher au logo complet.
- 2026-11-15 : le scan brouillon ne voit pas les alt ; grep aussi photos.json et les taglines générées (site.ts).
- 2026-11-15 · le-royal legacy (correction) : `node scripts/build-site.mjs sites/le-royal-legacy` a aussi réécrit `dist/le-royal/portfolio/` (et le log montre `sites/le-royal-portfolio`) alors que le portfolio était en cours de correction par un autre agent ; vérifier `git status -- dist/` après chaque build et ne pas committer les dist d'un autre site.
- 2026-11-15 · le-royal awwwards (correction) : scan-brouillon ne voit pas les méta-textes « relevé », « extrait », « agrégateur » ; avant de déclarer 0 libellé, grep élargi de ces mots sur dist/ (une note « Note relevée » a échappé au scan).
- 2026-12-22 · entreprise-generale d04 (révision 1) : un `transition:name` posé dans le balisage sur chaque ligne d'une liste fait morpher (ou fondre à part) ces éléments à TOUTE navigation, même vers une page sans pendant (jury : « registre à demi effacé, bandeau de photo coupé » en allant vers Services). Poser les noms à la demande : `data-vt` dans le balisage, nom posé en `astro:before-preparation` sur les seuls éléments du lien cliqué (`e.sourceElement.closest('a')`), puis en `astro:before-swap` sur les éléments de `e.newDocument` qui portent un nom posé au départ. Et une règle `li:nth-child(n + k) .x { clip-path… }` l'emporte sur `.ligne:hover .x` (spécificité) : répéter `li` dans la règle d'ouverture.
- 2026-12-22 · portfolio-revision d02 : rogner les bords blancs d'une photo par ligne ENTIÈRE claire (moyenne de luminance ≥ 238 par colonne/ligne depuis le bord) ; le critère « min des canaux ≥ 238 sur 97 % des pixels » ne retirait que 14 px sur une bande de 75 px (transformation-01/03). Une bande pleine largeur posée par-dessus une colonne sticky (z-index) vide la colonne pendant son passage : la garder dans la colonne des réponses.
- 2026-12-22 portfolio-revision (d01) : les photos client de l'entreprise générale portent un logo-filigrane vert (« DE », téléphone) en bas à droite, parfois sur une bande blanche ; une planche des coins bas-droits de toutes les photos les repère en une lecture, puis PIL : rognage des bandes blanches (moyenne > 238), recadrage au-dessus du logo détecté par seuil vert (G > 150, G−R > 35, G−B > 70), dimensions recalculées dans site.ts.
- 2026-12-22 · portfolio-revision (d06) : la ligne « Travaux » plus haute que les autres venait d'un curseur ::after en inline-block d'opacité 0 qui prend sa place et fait passer la valeur à la ligne ; un curseur invisible doit être en display: none, pas seulement transparent.
- 2026-12-22 · d10 portfolio-revision : un loader piloté en JS (attente des polices et images, plafond 2,6 s) mesurait 4,9 à 6,9 s sur téléphone lent (JS chargé tard) ; le passer en animation CSS courte (≤ 1 s après premier rendu), accueil seulement et une fois par session (classe posée par un script inline du head avant le premier rendu), `runLoader` n'attendant que `getAnimations()` : 5,8 s devient 2,2 s (le reste est réseau avant premier rendu).
- 2026-12-22 portfolio-revision (d03) : une grille « trouée » par une photo portrait malgré `aspect-ratio: 4/3` vient de `min-height: auto` des boîtes à ratio (le contenu impose sa hauteur, `overflow: clip` n'y change rien) : `min-height: 0` + image en `position: absolute; inset: 0`. Le LCP mobile se mesure au DPR 2 : une variante 640 px ne suffit pas (le navigateur prend 1600), générer aussi 960 px.
- 2026-12-22 · d11 portfolio-revision : un logo client posé à cheval sur la photo et sa bande blanche masque la bande à la détection par rangées (rangées < 97 % blanches) ; retirer d'abord le logo, puis refaire une passe de rognage des bandes, et recalculer les cadres en % à chaque passe.
- 2026-12-22 portfolio-revision (d09) : la règle de rythme `.entete > div > * + *` du socle entreprise générale décale le 2e bouton d'une rangée `.actions` (11 px) et tout groupe flex ajouté dans l'entête (filtres) : remettre `margin-top: 0` aux enfants des rangées flex. Logo vert des photos client : recadrer 5 % au-dessus du premier pixel vert (le cadre clair du logo dépasse) et ne pas appliquer la détection aux séries avec herbe (annexe).
- 22/12/2026 · entreprise-generale d08 (révision) : porter une signature aux pages intérieures sans 9 pins GSAP = piste native `overflow-x` + `scroll-snap` (composant partagé) ; les `img loading=lazy` hors du cadre d'un rail horizontal ne se chargent pas, d'où 2,3 Mo → 0,3 Mo d'images ; une figcaption identique à l'alt donne axe `image-redundant-alt` : alt vide dans ce cas.
- 2026-12-22 portfolio-revision (d13) : dans une grille à rangs `minmax(H, auto)`, une `<img>` en flux (height: 100 %) impose sa hauteur intrinsèque au rang (710 px au lieu de 230) : mettre les images des cellules en `position: absolute; inset: 0`. Mesurer aussi la hauteur de page mobile avant et après une correction de mise en page : une grille appareillée peut ajouter des rangs de remplissage (+ 760 px sur l'accueil d13 avant la règle du linteau).
- 2026-12-22 portfolio-revision (d15) : morphing « couverture -> hero d'article » avec les View Transitions d'Astro sans `transition:name` (une page porte plusieurs couvertures du même numéro : un nom statique en double fait échouer la VT) : poser `style.viewTransitionName` sur la photo cliquée dans `astro:before-preparation` (avant la capture de l'ancienne page), puis sur le hero de la nouvelle page dans `astro:after-swap` (encore dans le callback de la VT), retirer les noms à `astro:page-load` ; ne rien nommer en reduced motion. Les captures `d-90` du jury cliquent la navigation : une signature portée par les couvertures ne s'y voit pas, la prouver par un script Playwright qui clique la couverture et capture à ~380 ms.
- 2026-12-22 portfolio-revision (d04) : la leçon d12 (logo vert en bas à droite) n'avait été appliquée qu'à une photo ; un contrôle automatique sur TOUTES les photos du gabarit (part de pixels verts g>150, g>r+40, g>b+60 dans le quart bas droit > 1 %) en a trouvé 5 autres, et le profil des colonnes/rangées blanches (> 245) a révélé 3 photos en letterbox. Rogner, refaire les variantes et `dimensions`, puis relancer le contrôle (0 attendu).
- (22/12, d12 rév. 2) Corriger un vide de colonne en raccourcissant l'autre colonne (formulaire découpé en pas) peut
  inverser le vide : mesurer les deux hauteurs (`getBoundingClientRect`) après chaque correction de composition, pas
  seulement la cible. Formulaire en pas : `form.noValidate = true` + `reportValidity()` par pas, sinon un champ requis
  masqué bloque l'envoi sans événement `submit`.
- 2026-12-22 portfolio-revision (d10) : un `<link rel="preload" as="image" href="x-s.webp">` sans `imagesrcset`/`imagesizes` à côté d'une `<img srcset>` fait charger deux fichiers sur téléphone dès qu'on ajoute une variante plus petite ; passer au préchargement la paire (ou l'image) entière et générer le même srcset que le composant. Pour retirer un loader sur petit écran sans que `shoot.mjs` le compte (`hadLoader` lit `#loader` au DOMContentLoaded), supprimer le nœud par un script inline juste après lui, pas seulement le masquer.
- (22/12/2026, d02 révision 2) Les réviseurs lancés en parallèle partagent le même dossier scratchpad : un script
  `cap.mjs` et un port de `serve.mjs` génériques ont été écrasés / tués par un autre réviseur en cours de passe. Mettre
  ses scripts et captures dans un sous-dossier propre au gabarit (`scratchpad/<id>rev<p>/`) et prendre un port
  dérivé de l'id. Le `keyboard.stuck` de `shoot.mjs` après 12 arrêts est souvent la limite `--tabs 12` : vérifier par
  un parcours Tab de 40 arrêts avant de corriger.
- **Pseudo-élément agrandi réutilisé sur un élément pleine largeur (d11, révision 2, 22/12/2026).** Le repère à
  poignées des CTA (`::before/::after`, `transform: scale(1.12)` au repos, opacité 0) réutilisé sur les champs du
  formulaire a créé 16 px de débordement horizontal au téléphone : un élément invisible mais transformé compte dans le
  défilement. Après toute correction qui pose un pseudo-élément ou une étiquette hors de sa boîte, mesurer
  `document.documentElement.scrollWidth - innerWidth` à 360 et 390 px sur la page touchée.
- 2026-12-22 portfolio-revision (d01) : une image LCP enveloppée dans un `data-reveal="clip"` n'est comptée qu'à sa révélation par le JS : un srcset seul laissait 2,56 s, retirer le reveal de la carte critique a donné 1,2 s ; avant d'alléger une image LCP, vérifier si un reveal (clip, opacité) la masque au premier rendu.
- 2026-12-22 portfolio-revision (d03) : une photo « floue et pixelisée » au jury n'était pas une source basse
  définition mais un `sizes="33vw"` posé sur une case qu'un flex à `flex-grow: 1` étirait seule sur toute la largeur : le
  navigateur servait la variante 640 à 1 408 px. Avant de remplacer une photo jugée floue, mesurer `img.currentSrc` et la
  largeur rendue ; faire suivre `sizes` au nombre réel de cases de la rangée.
- 2026-12-22 revision (d05) : `shoot.mjs` classe `masked` une image-lien recouverte au point de survol (pin, cordeau) même quand elle répond ; prouver la réponse par le style calculé (`getComputedStyle(a, '::after').transform` avant/après `hover()`). Une texture SVG `feTurbulence` sur un trait animé coûte ~12 FPS mobile : la capturer une fois (`locator.screenshot({ omitBackground: true })`, DPR 2) en webp lossless et la poser en `background` répété. Ne jamais rebuild pendant un shoot de fond.
- 2026-12-22 revision (d15) : un nom de revue « sur toute la largeur » se règle par mesure, pas à l'œil : `font-size: calc(min(<max grille>, 100vw - 2 * gutter) / R)` avec `R` = largeur du texte / taille de police, lue par `Range.getBoundingClientRect()` sur un premier build (Boska « Maison par maison » : R ≈ 7,1) ; vérifier aussi à 390 px. Une règle à modificateur (`.une--couverture .une__photo`) bat la règle mobile non modifiée de même propriété : la reprendre dans la media query.
- 2026-12-22 revision (d11) : le socle pose `overflow-x: clip` sur html/body, donc `documentElement.scrollWidth` reste égal à la fenêtre même quand un titre déborde (« 0 débordement » annoncé en révision 2, démenti au jury 3). Mesurer chaque h1/h2 : `Range` sur ses nœuds texte (pas sur les enfants, un cadre absolu fausse la mesure) comparé à sa boîte, sur toutes les pages. Plafond de taille sans casser le design : `.contenu { container-type: inline-size }` puis `font-size: min(<clamp>, 100cqi / (signes du mot le plus long × chasse))`.
- 2026-12-22 revision (d13) : donner un point focal à une grille modulaire (mur de briques, mosaïque) sans casser son appareil : une pièce en double hauteur (`grid-row: span 2`) n'est sûre qu'en pleine largeur, ou en tête d'un rang plein, le rang suivant réduisant sa capacité de la largeur prise (l'auto-placement CSS le pose seul à côté) ; la calculer dans la fonction d'appareil, pas en CSS seul. Titres Bodoni à `line-height` < 0,9 : le jambage (p, q) passe sous le texte suivant, ajouter `padding-bottom: 0.14em`. Un numéro de téléphone en `nowrap` dans une colonne texte + photo se coupe au téléphone : retirer la photo sous 768 px.
- (22/12, d12 révision finale) Avant de nommer une nouvelle classe, `grep -n "\.<nom>\b" src/styles/*.css` : `.pastille`
  existait déjà (compteur de l'en-tête, fond encre) et a peint un carré sombre sous chaque pastille de la coupe. Et
  `scripts/planche.py` prend la SORTIE en premier argument : l'oublier écrase la première capture.
- (23/12/2026, avocats-d07) Un réglage de mise en page qui ne vaut qu'avec JS (masque, alignement, boutons posés sur la signature) s'écrit sous `:where(.js)` + media query, pas sur une classe ajoutée par le script (`.est-tournante`) : sinon décalage au chargement (CLS). Poser des boutons sur une zone de phrases les masque : vérifier à la capture.
- 2026-12-23 portfolio-revision (avocats-d06, révision 1) : `skipLinkFirst: false` de shoot.mjs est un faux négatif sur un site français : le test lit `/skip|#main|#content/` dans le libellé (« Aller au contenu » échoue). Avant de corriger, lire `keyboard.stops[0]` dans report.json. Dupliqué « sentence repeated » : chercher aussi FAQ × liste de mémos, pas seulement la source citée par le jury.
- (23/12/2026, avocats-d11, révision 1) Le scratchpad est partagé par tous les gabarits (des milliers de fichiers) : ne jamais `ls` sa racine ; écrire et lire dans un sous-dossier propre (`<scratch>/rev-<id>-<p>/`). Titre rogné dans une colonne de grille : rendre la grille conteneur (`container-type: inline-size`) et borner le corps en `min(token, Ncqi)` plutôt que réduire le token global ; formulaire qui déborde en mobile : `minmax(0,1fr)` sur la grille, `min-width: 0` sur ses enfants et champs à `width: 100%`.
- (23/12/2026, avocats-d02 rév. 1) Extraits scrapés finis par « : » (la liste qui suivait est perdue) : `grep -n ':",$' src/data/site.ts` sur tous les champs affichés, pas seulement ceux cités par le jury (6 trouvés pour 1 cité). Arche ou sujet de signature sans personne désignée : un mapping de portraits par page (`d02.portraits`) plutôt qu'un monogramme.
- (23/12/2026, avocats-d14 rév. 1) Raccord courbe en pseudo-élément qui déborde de son parent vers le haut (fourche mobile) : une animation `clip-path: inset(0 …)` sur le parent le coupe à la fin ; étendre l'inset (`inset(-200px 0 -20px 0)`) dans les deux images clés. Marche entre deux tracés SVG de largeurs différentes : la pièce d'évasement doit atteindre la largeur finale AVANT le départ du tracé suivant (bout droit), sinon le coin dépasse.
- 2027-01-01 identifier-rectifier (test approche 7) : le parcours visiteur ne signale pas un texte d'en-tête coupé par `text-overflow: ellipsis` (horloge à 834 px) : comparer scrollWidth et clientWidth sur tablette.
- 2027-01-01 correction (partage raw-skills) : sans les hooks (journal-lecture.py), `marqueur.sh` refuse même planches lues ; ne pas écrire le journal à la main, le signaler dans le compte rendu.
- 01/01/2027 : un regroupement d'horaires « lundi à samedi » calculé sur le rang dans la liste (et non dans la semaine) réintroduit des jours non sourcés ; vérifier le pied après tout retrait de jours.
