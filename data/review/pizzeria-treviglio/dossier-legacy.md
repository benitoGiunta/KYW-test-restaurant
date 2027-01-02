# Dossier de correction · pizzeria-treviglio / legacy

Site local : http://127.0.0.1:9733/pizzeria-treviglio/legacy/ · en ligne : https://kyw-test-restaurant.vercel.app/pizzeria-treviglio/legacy/

## 1. À lire avec Read, dans un seul message
- `.shots-a4-pizzeria-treviglio-legacy/accueil/planche.png`
- `.shots-a4-pizzeria-treviglio-legacy/contact/planche.png`
- `.shots-a4-pizzeria-treviglio-legacy/menu/planche.png`
- `.shots-a4-pizzeria-treviglio-legacy/about/planche.png`

## 2. Parcours visiteur (iPhone, iPad portrait et paysage, PC 1440 et 1280 ; mouvement réduit et 4G lente sur iPhone)
1 défaut(s) regroupé(s). Confirme ou écarte chacun ; capture d'un défaut mineur seulement si le doute demande de la voir.
- **P01** lisibilite · mineur · iphone, ipad-portrait, ipad-paysage · pages contact/ : N bouton(s) ou lien(s) trop petits pour un doigt (< 32 px). Preuve : politique de confidentialité 167×18. Capture : `.shots-pv-pizzeria-treviglio-legacy/iphone/d01.png`
- note (pas un défaut) : iphone : contact/ : erreur JavaScript intermittente, absente à la réouverture (Pattern attribute value [0-9 +()./-]{6,} is not a valid regular expression: Unca)
- note (pas un défaut) : ipad-portrait : contact/ : erreur JavaScript intermittente, absente à la réouverture (Pattern attribute value [0-9 +()./-]{6,} is not a valid regular expression: Unca)
- note (pas un défaut) : ipad-paysage : contact/ : erreur JavaScript intermittente, absente à la réouverture (Pattern attribute value [0-9 +()./-]{6,} is not a valid regular expression: Unca)
- note (pas un défaut) : pc : contact/ : erreur JavaScript intermittente, absente à la réouverture (Pattern attribute value [0-9 +()./-]{6,} is not a valid regular expression: Unca)
- note (pas un défaut) : pc-1280 : contact/ : erreur JavaScript intermittente, absente à la réouverture (Pattern attribute value [0-9 +()./-]{6,} is not a valid regular expression: Unca)
- mesures 4G lente (accueil, iPhone) : {'lcp_ms': 608, 'cls': 0.003, 'chargement_ms': 3769, 'poids_ko': 75}

## 3. Contrôle des bords (390, 834, 1194, 1440 px) : 0 élément(s)
Chacun demande une décision dans la revue (`bords`: corrige / faux_positif / refuse + raison). Faux positif courant : carte d'un carrousel ou d'une piste qui défile (rognée par construction), photo plein cadre.

## 4. Libellés de brouillon (scan) : 0

## 5. Anti-slop avant (Impeccable 4.13.20) : 4/4 (total/distincts)
- undersized-ui-text : `9.6px functional text "Antipasti" (below 11px floor)`
- undersized-ui-text : `9.6px functional text "Insalate" (below 11px floor)`
- undersized-ui-text : `9.6px functional text "Primi piatti" (below 11px floor)`
- undersized-ui-text : `9.6px functional text "Secondi" (below 11px floor)`

### ANTISLOP.md (ce qui est gardé est protégé, ce qui est retiré ne revient pas)
# Anti-slop, pizzeria-treviglio legacy (23/12/2026)

Impeccable 4.13.20 : avant 5 signalements (0 slop, 5 distincts) ; après 4 signalements (0 slop, 4 distincts).

## Changements
- Carte (`src/data/carte.json`) : 36 descriptions débarrassées des tics (« Savourez », « irrésistible », « à la perfection », « explosion de saveurs »…). Noms, prix et ingrédients conservés.
- Accueil, à propos, contact : « véritable four à bois », la phrase sur la « passion », la répétition de « four à bois » et le deux-points de relance retirés.
- Formulaire : mention visible avant saisie qu'il n'envoie rien.
- Pied : note technique « vignettes de 300 px agrandies » retirée.
- Qualité : interlignage du texte mis en avant porté de 1,08 à 1,3.

## Fait corrigé
- Lien Itinéraire : les coordonnées du site (50.45969, 4.84142, reprises du site actuel) s'écartaient de `donnees.json` geo (50.4605329, 4.7977141). Le lien cherche désormais le nom et l'adresse de `donnees.json`.

## Gardés
- Numéros 01 à 06 de l'index : signature déclarée dans DESIGN.md.
- `undersized-ui-text` 9,6 px (Antipasti…) : faux positif, mesuré au navigateur à 14 px (accueil) et 19 à 31 px (carte).
- Avis repris mot pour mot (texte de clients), devise, fond lie-de-vin, or, polices.
- Mention du pied KYW en 12 px : paquet commun, hors périmètre.

## 6. Dates, saisons et offres peut-être périmées (2027-01-02) : 0
Indices seulement : une saison sans date ou une année passée affichée comme actuelle est un problème `contenu` ; une date historique (fondation, avis daté) ne l'est pas.

## 7. Horaires affichés contre donnees.json
donnees.json : {"lundi": "fermé", "mardi": "12:00-15:00, 17:30-22:00", "mercredi": "12:00-15:00, 17:30-22:00", "jeudi": "12:00-15:00, 17:30-22:00", "vendredi": "12:00-15:00, 17:30-23:00", "samedi": "12:00-15:00, 17:30-23:00", "dimanche": "12:00-15:00, 17:30-22:00"}
Écarts probables (0) :
Lignes affichées avec un jour ou une heure :
- accueil : Sur place, à emporter ou en livraison. Fermé le lundi.
- accueil : Lundi
- accueil : Mardi
- accueil : 12:00 à 15:00 17:30 à 22:00
- accueil : Mercredi
- accueil : Jeudi
- accueil : Vendredi
- accueil : 12:00 à 15:00 17:30 à 23:00
- accueil : Samedi
- accueil : Dimanche
- contact : Du mardi au dimanche, midi et soir. Fermé le lundi.
- about : En cuisine comme en salle, l’équipe vous accueille midi et soir, du mardi au dimanche.

## 8. Texte visible des pages cibles (lignes communes à toutes les pages retirées)
### accueil
Pizzeria Treviglio, pizzas au four à bois à Flawinne (Namur) Aller au contenu ¶ Pizzas au four à bois ¶ Pizza vera, sapore d’Italia ! Cuisine italienne à Flawinne, près de Namur. ¶ Appeler ¶ 01 ¶ Pizzas cuites au four à bois ¶ 25 plats, dès 11 € ¶ 02 ¶ Salades Insalate ¶ 4 plats, dès 9 € ¶ 03 ¶ Entrées froides Antipasti ¶ 9 plats, dès 16 € ¶ 04 ¶ Entrées chaudes Primi piatti ¶ 10 plats, dès 15 € ¶ 05 ¶ Plats Secondi ¶ 19 plats, dès 20 € ¶ 06 ¶ Accompagnements ¶ 3 € ¶ La pâte et le four ¶ Nos pâtes à pizza reposent longuement avant d’être façonnées à la main. ¶ Elles cuisent ensuite au four à bois, qui dore la croûte et lui donne un goût fumé. ¶ Notre histoire ¶ Pizzas crues dans le four à bois en briques. ¶ À la carte ¶ Six plats, dont la pizza Treviglio et l’ossobuco. ¶ Voir toute la carte ¶ Treviglio ¶ Notre pizza signature : sauce tomate, mozzarella, crevettes et truffe. ¶ 19 € ¶ Ragù ¶ Pâte croustillante, sauce tomate, mozzarella et ragoût maison mijoté. ¶ 15 € ¶ Ossobuco ¶ Jarret de veau milanais, mijoté lentement dans une sauce riche aux tomates et vin blanc. ¶ 25 € ¶ Calamari fritti ¶ Calamars délicatement frits, croustillants à l'extérieur et tendres à l'intérieur. ¶ 22 € ¶ Gamberi alla griglia ¶ Crevettes grillées, filet de citron. ¶ 23 € ¶ Ravioli al tartufo ¶ Raviolis farcis et parfumés à la truffe. ¶ 19 € ¶ Ce que disent les clients ¶ Pizza très bonne, osso bucco incroyable, les calamars frits une tuerie. Le personnel super aimable, venez sans hésiter c’est une valeur sûre ! ¶ Avis tiré du site actuel du restaurant Très bon accueil. Le patron met les clients à l’aise. Plats copieux, produits de qualité. Pizza savoureuse. Avons passé un agréable moment. ¶ Avis tiré du site actuel du restaurant Super restaurant à l’ambiance familiale. Service aux petits oignons. Plats authentiques et parfaitement exécutés ! On recommande :) ¶ Avis tiré du site actuel du restaurant ¶ Venez nous voir ¶ Sur place, à emporter ou en livraison. Fermé le lundi. ¶ Lundi ¶ Fermé ¶ Mardi ¶ 12:00 à 15:00 17:30 à 22:00 ¶ Mercredi ¶ 12:00 à 15:00 17:30 à 22:00 ¶ Jeudi ¶ 12:00 à 15:00 17:30 à 22:00 ¶ Vendredi ¶ 12:00 à 15:00 17:30 à 23:00 ¶ Samedi ¶ 12:00 à 15:00 17:30 à 23:00 ¶ Dimanche ¶ 12:00 à 15:00 17:30 à 22:00 ¶ Appeler le 0
### contact
Contact et réservation, Pizzeria Treviglio, Flawinne Aller au contenu ¶ Contactez-nous ¶ Pour réserver ou commander à emporter, appelez-nous. Pour une question, écrivez à info@pizzeriatreviglio.be. ¶ Envoyez-nous un message ¶ Ce formulaire n’envoie rien pour l’instant. Pour réserver, appelez le 081 57 07 90. ¶ Prénom * ¶ Nom * ¶ Téléphone ¶ Email * ¶ Raison du contact * ¶ Sélectionnez une option ¶ Commander à emporter ¶ Demande d’information ¶ Autre ¶ Message * ¶ J’accepte que mes données soient traitées pour répondre à ma demande, conformément à la politique de confidentialité ¶ . * ¶ Les champs marqués d’un * sont obligatoires. ¶ Envoyer le message ¶ Nos coordonnées ¶ Téléphone fixe ¶ Portable ¶ Email ¶ Ouvert ¶ Du mardi au dimanche, midi et soir. Fermé le lundi. ¶ Itinéraire sur Google Maps
### menu
Notre carte, Pizzeria Treviglio, Flawinne Aller au contenu ¶ 68 plats, des pizzas au four à bois aux secondi. ¶ Pizzas cuites au four à bois ¶ Salades ¶ Entrées froides ¶ Entrées chaudes ¶ Plats ¶ Accompagnements ¶ Pizzas cuites au four à bois ¶ 25 plats, de 11 € à 19 € ¶ Pizza au ragù et à la mozzarella, basilic. ¶ Margherita ¶ Pâte croustillante, sauce tomate fraîche, mozzarella fondante et basilic. ¶ 11 € ¶ Funghi ¶ Pâte dorée cuite au feu de bois, champignons frais, mozzarella fondante et sauce tomate. ¶ 13 € ¶ Hawaï ¶ Pâte légère, sauce tomate douce, mozzarella crémeuse, jambon et morceaux d'ananas juteux. ¶ 13 € ¶ Salami piccante ¶ Pâte fine, sauce tomate onctueuse, salami épicé de qualité et mozzarella fondue. ¶ 13 € ¶ Americana ¶ Pâte moelleuse, recouverte de sauce tomate, mozzarella, saucisses de Francfort et frites croustillantes. ¶ 14 € ¶ Calzone ¶ Pâte repliée, généreusement garnie de sauce tomate, mozzarella, champignons et olives. ¶ 14 € ¶ Capricciosa ¶ Pâte croustillante, garnie de sauce tomate, mozzarella, champignons, olives fraîches et œuf. ¶ 14 € ¶ Prosciutto e funghi ¶ Sauce tomate, mozzarella fondante, jambon sec finement tranché et champignons frais. ¶ 14 € ¶ Tonno ¶ Pâte fine, sauce tomate onctueuse, mozzarella fondante et morceaux de thon. ¶ 14 € ¶ Vegetariana ¶ Pâte fine nappée d'une sauce tomate ensoleillée, mozzarella et d'une farandole de légumes croquants. ¶ 14 € ¶ 4 formaggi ¶ Mozzarella fondante, fontina, gorgonzola crémeux et parmesan. ¶ 15 € ¶ 4 stagioni ¶ Sauce tomate, mozzarella, jambon, champignons, artichauts et viande hachée. ¶ 15 € ¶ Diavola ¶ Pour les amateurs de sensations fortes : sauce tomate, mozzarella, salami épicé, poivrons, olives et oignons. ¶ 15 € ¶ Napoletana ¶ Pâte croustillante, sauce tomate, mozzarella, olives noires, câpres acidulées et anchois. ¶ 15 € ¶ Ragù ¶ Pâte croustillante, sauce tomate, mozzarella et ragoût maison mijoté. ¶ 15 € ¶ Dal sapore del sud ¶ Sauce tomate fraîche, mozzarella fondante, chair à saucisse et scarole. ¶ 16 € ¶ Don Pizza ¶ Sauce tomate, mozzarella, salami épicé, gorgonzola de caractère, oignons et poivre noir. ¶ 16 € ¶ Crudo ¶ Sauce tomate, mozzarella, jambon cru finement tranché, roquette fraîche et tomates cerises. ¶ 17 € ¶ Spe
### about
À propos, Pizzeria Treviglio, Flawinne Aller au contenu ¶ Une pizzeria au four à bois à Flawinne ¶ Cuisine italienne sur place, à emporter ou en livraison. ¶ Qui nous sommes ¶ Le Restaurant Pizzeria Treviglio est à Flawinne (Namur). Nous y préparons des pizzas et des plats italiens. ¶ Une ambiance conviviale ¶ Dans la salle, un comptoir et des verres suspendus. On y vient manger en famille, entre amis ou à deux. ¶ Plats gratinés, cuits au four à bois. ¶ La salle et le comptoir, verres suspendus. ¶ Une cuisine de produits frais ¶ Nous choisissons des produits frais, locaux ou venus d’Italie. La pâte à pizza repose longuement avant d’être façonnée à la main, puis cuite dans le four à bois. ¶ L’équipe ¶ En cuisine comme en salle, l’équipe vous accueille midi et soir, du mardi au dimanche. ¶ Voir la carte ¶ Venez nous voir ¶ Sur place, à emporter ou en livraison. Fermé le lundi. ¶ Lundi ¶ Fermé ¶ Mardi ¶ 12:00 à 15:00 17:30 à 22:00 ¶ Mercredi ¶ 12:00 à 15:00 17:30 à 22:00 ¶ Jeudi ¶ 12:00 à 15:00 17:30 à 22:00 ¶ Vendredi ¶ 12:00 à 15:00 17:30 à 23:00 ¶ Samedi ¶ 12:00 à 15:00 17:30 à 23:00 ¶ Dimanche ¶ 12:00 à 15:00 17:30 à 22:00 ¶ Appeler le 081 57 07 90 ¶ Table dressée : verres, serviettes rouges, huile et vinaigre. ¶ Réserver ou commander : 081 57 07 90 ¶ Appeler
Lignes communes (en-tête, menu, pied) : 0493 76 29 27 ¶ 081 57 07 90 ¶ 5020 Flawinne (Namur) ¶ Accueil ¶ Adresse ¶ Commander ¶ Contact ¶ Facebook ¶ Fermer ¶ Instagram ¶ Itinéraire ¶ Mentions légales ¶ Menu ¶ Notre carte ¶ Pages ¶ Photographies et logo : site actuel du restaurant. TREVIGLIO SRL, TVA BE 0781.581.854. ¶ Pizzeria Treviglio ¶ Politique de confidentialité ¶ Rue Georges Emmanuel 3 ¶ Réserver une table ¶ Réserver, commander ¶ Suivre ¶ info@pizzeriatreviglio.be ¶ À propos

## 9. Fichiers sources
src/components/BookBar.astro(0k) src/components/Footer.astro(1k) src/components/Nav.astro(0k) src/components/Print.astro(0k) src/components/Visit.astro(1k) src/data/carte.json(14k) src/data/site.ts(3k) src/layouts/Base.astro(1k) src/pages/404.astro(0k) src/pages/about.astro(2k) src/pages/contact.astro(4k) src/pages/index.astro(3k) src/pages/menu.astro(2k) src/scripts/site.ts(4k) src/styles/base.css(2k) src/styles/page.css(19k) src/styles/tokens.css(2k)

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
