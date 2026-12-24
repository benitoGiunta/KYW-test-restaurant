# avocats-d04 « Prenons le temps » : jury, passe 1

Estimation, sans lien avec Awwwards. **Auto-évaluation** (pas d'outil Agent dans cette session : le critique n'est pas
indépendant. La notation a été faite strictement sur preuves, sans lire le code source, DESIGN.md ni les jurys
précédents), sur 12 types de page, le 23/12/2026. Serveur `serve.mjs dist --port 4507`, arrêté en fin de jury.

Preuves :
- `.shots-avocats-d04-jury1/` (agent captures : accueil, entreprises, 404 racine ; report.json, h-/k-/m-/r-) ;
- captures pleine page ciblées, bureau 1440 et mobile 390 : particuliers, avocats, honoraires, contact, exposer,
  memos, matieres/famille, mentions, plus la 404 propre au gabarit. Fichiers dans le scratchpad de la session, journaux
  `.logs/jury-d04-cap.log`, `.logs/jury-d04-404.log` ;
- relevé du texte rendu (innerText, noindex, tel en en-tête, marquages) : `.logs/jury-d04-txt.log`.

Sur les pleines pages, l'en-tête collant et « Aller au contenu » qui apparaissent au milieu du cadre sont un artefact
de capture, pas un défaut.

**L'idée, telle que lue :** l'accroche du cabinet, « Prenons le temps d'en parler », est empilée en capitales serif sur
un aplat garance. Au défilement, l'interligne s'ouvre et les phrases du cabinet viennent se loger dans les vides. Toutes
les pages ouvrent sur ce même gabarit (deux ou trois mots empilés, des situations vécues en marge), puis passent à des
listes de questions, aux matières et au barème, sur des tons rose et garance. Cette lecture est conforme au pitch.

**Note stricte : 7,2** (0,4 Design + 0,3 Usabilité + 0,2 Créativité + 0,1 Contenu)
**Estimation jury : environ 8,3** (note stricte + 1,1)
**Bande, d'après l'estimation :** Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,2 | `home/d-01-hero` : trois mots de 170 px en serif étroite crème sur garance, avec un italique « d'en parler… » qui casse bien l'empilement. Le système tient sur toutes les pages (heroes de A et B, titres de section en serif étroite, filets fins, photos en bichromie garance dans `home/d-03`). Ce qui retient la note : la moitié droite du hero est vide et « Un conseil ? » flotte seul à mi-hauteur (`d-01`) ; les 11 heroes sont le même moule, ce qui rend la palette monotone ; le 3e portrait de l'équipe est une petite photo posée dans un cadre plein, alors que les autres remplissent le cadre (`home/d-06`, avocats) ; les listes « Vos matières » de Particuliers sont denses et en petit corps. |
| Usabilité (30 %) | 7,4 | « Exposer votre dossier » et « Appeler » sur chaque page en bureau ; « Exposer », téléphone et Menu sur mobile (`m-01`). Lien d'évitement en premier dans le DOM et visible au focus (`home/k-01-focus`). 12 arrêts clavier, focus visible manquant 0. Formulaire Exposer lisible, avec avertissement de confidentialité et urgence renvoyée vers le téléphone. Ce qui retient la note : sur mobile, les phrases de marge s'intercalent entre les mots du titre (« POUR LES / Je souhaiterais me séparer… / PARTICULIERS », capture m-particuliers ; « PRENONS / Un conseil ? / LE » dans `home/m-01`), ce qui brise la lecture du titre ; la liste des mémos mélange des icônes « + » (dépliage) et « ↗ » (lien) sans légende (`home/d-05`, memos). |
| Créativité (20 %) | 6,8 | L'ouverture de l'interligne au défilement est visible entre `d-01` et `d-02` : la mécanique existe et elle est propre à la marque. Les photos réelles en trame garance ont du caractère. Mais le geste se limite au hero : le reste du site est une mise en page éditoriale correcte sans second temps fort. La transition de page (`d-90-a..c`) se résume à un balayage du titre. |
| Contenu (10 %) | 7,0 | Textes réels du cabinet : barème proportionnel 15 à 6 %, taux horaire 125 € HTVA, frais, débours, bios avec année de barreau, formations et publications, juridictions. Les données d'exemple sont marquées (« Ensuite », « À apporter », « Langues : français »). Ce qui retient la note : plusieurs phrases finissent sur deux-points sans suite (Particuliers et Entreprises, « Vos matières » : « …devant le Tribunal de Police : », « …compétent pour juger : ») ; sur Famille, la même situation est répétée trois fois (hero, liste, « Ce que couvre la matière » ; l'audit relève « phrase répétée » ×5). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | 18 pages crawlées, 0 FAIL ; noindex voulu ; pas de robots.txt ni de sitemap (WARN, cohérent avec une maquette). |
| Animations/Transitions | 6,5 | Interligne au défilement, balayage entre pages. Survols (pairs `home/h-*`) : remplissage pâle sur « Appeler », souligné qui apparaît sur la nav, bandeau garance plein sur une ligne de mémo (bon traitement). « Exposer ce cas » (primaire) : seul le souligné s'épaissit à peine ; le CTA d'en-tête passe de rose pâle à blanc, à peine perceptible. Pas de mouvement au repos. |
| Accessibilité | 7,5 | axe sévère 0 sur les pages du gabarit (1 contraste sur la 404 racine, hors gabarit) ; focus visible ; lien d'évitement ; `colorOnly` 3 pistes vérifiées (souligné ou fond présent). |
| WPO | 8 | LCP mobile 1,19 s (accueil) et 1,17 s (entreprises), CLS 0, page la plus lourde ~195 Ko, FPS 51 à 61. |
| Responsive | 7 | Pas de débordement horizontal ; le formulaire, le barème et l'équipe tiennent à 390 px. Défaut : titres hachés par les phrases de marge sur mobile. |
| Balisage/Métadonnées | 7 | noindex et mention de maquette présents sur les 11 pages relevées ; `tel:` dans l'en-tête partout. |

## Lecture étalon : `proche`

Comparaison entre `home/d-01-hero` (et `d-02`) et `data/portfolio-avocats/captures/harbottle/desktop-frame-1.png`.
- **Composition** : comme chez harbottle, une phrase seule en capitales serif commande l'écran sur un aplat franc.
  Harbottle centre et équilibre son cadre (accroche, paragraphe, CTA, bande de navigation). d04 cale tout à gauche et
  laisse ~40 % de surface à droite occupée seulement par « Un conseil ? » et une ligne de présentation. La tension est
  là, l'équilibre un cran en dessous.
- **Typographie** : serif étroite de grand corps, bel italique « d'en parler… ». C'est au niveau d'harbottle, et la
  mécanique (mots empilés dont l'interligne s'ouvre) est bien propre à KYW, comme le demande `a_egaler`.
- **Soin du détail** : en-tête net, filet fin sous la nav, CTA plein et CTA filaire. Il manque à d04 le second plan
  d'harbottle (bandeau bicolore et texte d'appui de belle taille) ; la ligne de présentation en 15 px gras reste faible
  face au titre.

## Lecture métier

- **Parcours principal** (V2 « exposer sa situation », V1 rendez-vous) : « Exposer votre dossier » est le CTA plein de
  l'en-tête sur chaque page (et « Exposer » sur mobile). Trouvable en 3 s, à 1 clic de partout. « Appeler » et le `tel:`
  sont dans l'en-tête de chaque page (V3). Conforme.
- **Formulaire** (exposer) : particulier ou entreprise, matière, urgence, date d'audience, partie adverse pour les
  conflits d'intérêts, assurance protection juridique, disponibilités, avertissement de confidentialité, puis étapes
  « Ensuite » (contact, vérification des conflits, premier rendez-vous) et « À apporter », toutes deux marquées
  `exemple`. Conforme.
- **Contenus obligatoires** :
  - matières : situations concrètes, questions publiées, « Qui vous reçoit » ✔ ;
  - avocats : statut, année de barreau, matières, formations, publications, portraits réels ou monogrammes ✔ ;
  - honoraires : convention, taux horaire, barème, abonnement, frais, débours, protection juridique, TVA 21 % ✔.
    Coût et durée du premier rendez-vous sont absents, mais ils sont `null` dans `donnees.json` : ne rien inventer est
    correct ;
  - premier rendez-vous : 3 étapes et documents à apporter, marqués ✔ ;
  - contact : adresse, téléphone, courriel, fax, horaires, texte d'accès du client, juridictions ✔. Pas de plan, mais
    parking et PMR sont `null` dans les données ;
  - mentions : dénomination, siège, BCE, TVA, barreau, AVOCATS.BE, vie privée ✔. RC professionnelle `null` dans les
    données, rien d'affiché : correct.
- **Marquage des données d'exemple** : badges `exemple` là où les données sont illustratives ; mention de maquette sur
  chaque page. Aucun contenu inventé non marqué relevé (barème, frais et équipe vérifiés dans `donnees.json`).

## Corrections, les plus rentables d'abord

1. **F2 · design** : mobile (`home/m-01`, m-particuliers, m-famille, m-exposer). Les phrases de marge s'intercalent entre
   les mots du titre empilé et coupent l'accroche. À 390 px, garder les mots du titre groupés et faire passer les
   phrases sous le bloc titre (ou les faire apparaître dans l'interligne seulement après l'ouverture, pas au repos).
2. **F2 · design** : hero d'accueil (`d-01`). Moitié droite vide, et « Un conseil ? » orphelin à mi-hauteur. Donner à la
   colonne droite un vrai second plan : la ligne de présentation en corps 20 à 22 px, alignée sur la ligne de base de
   « TEMPS », et « Un conseil ? » rattaché au CTA ou retiré.
3. **F2 · contenu** : Particuliers et Entreprises, « Vos matières ». Des descriptions finissent sur « : » sans suite
   (« …Tribunal de Police : », « …compétent pour juger : »). Couper la phrase avant le deux-points ou ajouter la liste
   qui suivait chez le client.
4. **F2 · contenu** : Famille (et les autres matières, voir le WARN « phrase répétée » de l'audit). La même situation
   apparaît dans le hero, dans la liste d'intro et dans « Ce que couvre la matière ». Ne la garder qu'à un seul endroit
   (le hero) et écrire autre chose dans les deux autres blocs.
5. **F2 · design** : les 11 heroes sont identiques (garance plein, mots empilés, deux phrases en marge). Varier au moins
   une fois le rythme : Honoraires sur fond rose avec le barème en ouverture, ou Avocats ouvert sur les portraits, pour
   casser la monotonie de la palette.
6. **F3 · design** : portrait d'Emmanuelle van Helleputte (`home/d-06`, avocats). La photo est un petit carré posé dans
   un cadre plein, alors que les autres remplissent le cadre. Recadrer en couverture (object-fit: cover) comme les autres.
7. **F3 · usabilite** : mémos (`home/d-05`, memos). Les icônes « + » et « ↗ » sont mélangées dans la même liste sans
   explication. Un seul comportement par liste, ou une légende (« ↗ ouvre la page »).
8. **F3 · creativite** : « Exposer ce cas » (`home/h-01`) et le CTA d'en-tête (`h-06`) n'ont presque pas de réaction au
   survol. Leur donner le même traitement que les lignes de mémo (fond garance ou souligné qui se trace).
9. **F3 · technique** : la 404 servie pour une URL inconnue sous le gabarit est celle de la racine, qui parle de
   « maquettes de sites de restaurants namurois ». Le gabarit a sa propre `404.html` (à la marque) ; vérifier son
   branchement au déploiement, ou corriger le texte de la 404 racine.

## Mesuré

- LCP mobile 1 188 ms (accueil) et 1 168 ms (entreprises) ; CLS 0 partout ; loader aucun ; FPS bureau 59 à 61, mobile
  51 à 61.
- axe sévère : 0 sur les pages du gabarit ; 1 (contraste ×2) sur la 404 racine.
- Débordement horizontal : aucun. `noHoverChange` : logo (sans enjeu), « Exposer ce cas », « Entreprises » sur la page
  item (souligné visible sur l'accueil). `colorOnly` : 3 par page, pistes vérifiées sur les paires h-.
- Mouvement au repos : non (cohérent avec le concept). Audit : 0 FAIL, 56 WARN (phrases répétées, robots, sitemap).
- Non noté : la sensation du mouvement de l'interligne et du balayage, que des images fixes ne montrent pas.

## Verdict : **ACCEPTE**

Estimation jury environ 8,3 ≥ seuil 8, étalon `proche`, 0 F0, 0 F1. Les corrections F2 (titres mobiles hachés, hero
déséquilibré, phrases tronquées et répétées, monotonie des heroes) relèvent le gabarit sans conditionner l'acceptation.
