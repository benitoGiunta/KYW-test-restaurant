# Jury 2 : installation-electrique-d10 (« Trajet du kilowatt »), passe 2

Estimation, sans lien avec Awwwards. **Auto-évaluation, pas un critique indépendant** : aucun outil de sous-agent
(Agent/Task) n'était disponible dans cette session (vérifié par ToolSearch). J'ai noté seul selon les règles de la skill :
preuves seules, chaque critère part de 6, aucun point sans fichier cité, aucune lecture du code source ni de DESIGN.md
ni de REVISION-1.md. Réserve d'honnêteté : j'ai vu l'en-tête de JURY-1.md (notes de la passe 1) en ouvrant le dossier
avant de noter ; les notes ci-dessous viennent des captures de la passe 2. Date : 23/12/2026.

Preuves : `.shots-installation-electrique-d10-jury2/` (home, gabarits-item = photovoltaïque, 404 du dépôt : QA-jury2.md) ;
captures ciblées ajoutées pendant cette passe, serveur `serve.mjs dist --port 4519` (arrêté en fin de passe) :
`x-devis/`, `x-realisations/`, `x-conformite/` ; mesure de débordement à 360 et 390 px sur 6 pages
(`.logs/j2-ovf.log`) ; planches de travail dans le scratchpad (étalon, survols).

**L'idée telle que je la lis sur l'écran :** une maison au trait en axonométrie sur socle, dont on règle l'heure (Aube à
Nuit) pour voir le courant passer du toit à la batterie, à la borne et au réseau ; chaque appareil ouvre son service.
La lecture correspond au pitch. L'idée descend maintenant sous le pli : maisonnettes au trait dans les étapes
(home/d-04), séparateurs en piste de circuit pointillée orange avec un nœud (home/d-02, d-04, d-05), appareil actif et
légende d'état propres à chaque page (x-conformite/d-01 : « Tableau » noirci, heure « Matin » ; bornes : « La cuisine
consomme : la batterie prend le relais et la borne ralentit »).

**Note pondérée stricte : 7,25** (0,4 × 7,0 + 0,3 × 7,5 + 0,2 × 7,5 + 0,1 × 7,0)
**Estimation jury : environ 8,35** (note stricte + 1,1, décalage de `calibration.md`)
**Bande d'après l'estimation :** Site of the Day (7,2 et plus) ; **au-dessus du seuil de 8**.

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | home/d-01-hero : affiche nette, maison au trait sur socle crème, pastilles d'appareils, soleil sur arc pointillé, accent orange unique, grotesque serrée au titre ; m-01-hero : composée pour la main, pas écrasée. Système tenu partout (séparateurs-circuit, filets, pastilles « illustratif » en tirets). En moins : la même maison, au même cadrage, ouvre toutes les pages (x-devis, x-realisations, x-conformite, gabarits-item d-01) et rend les pages intérieures interchangeables ; home/d-05 tasse garanties, zone et citation en deux colonnes sans hiérarchie ; formulaire en `select` natif (home/d-07) ; pied de page sans dessin (liens sociaux à interlignes inégaux, home/d-07). |
| Usabilité (30 %) | 7,5 | LCP mobile 0,93 à 1,23 s, CLS ≤ 0,029, 0 erreur console, 0 violation axe sérieuse sur les 5 pages du site capturées, `keyboard.stops[0]` = « Aller au contenu », focus visible (home/k-02), barre mobile fixe Appeler/Devis (m-01 à m-06), aucun débordement de page. Survols réels, dans la voix du site : CTA plein qui bascule en noir (h-04), halo orange sur « Panneaux » (h-03), soulignement orange sur « Aube » (h-01, faux `noHoverChange`). En moins : « Étape suivante » passe en texte blanc sur orange au survol (h-02, ~2:1) ; FPS de défilement desktop 46 sur l'accueil (pire image 67 ms) ; une IMG de `main` déborde de 7 px (360) et 9 px (390) sur l'accueil, clippée. |
| Créativité (20 %) | 7,5 | Idée propre au métier et menée au-delà du hero : l'heure et l'appareil actif changent avec la page, la légende d'état raconte un scénario (x-conformite/d-01, bornes), les étapes reprennent la maison au trait avec le seul tronçon concerné en orange (home/d-04), les séparateurs sont des pistes de circuit. Ce n'est pas encore le concept qui dicte la mise en page des sections basses (accordéon FAQ, grille de photos, formulaire classiques). |
| Contenu (10 %) | 7,0 | Concret et sourcé : adresse, TVA, horaires, « à partir de 55 € HTVA », parcours RGIE en 6 étapes avec « qui fait quoi » (organisme agréé / électricien), 18 mois après vente, documents à fournir (x-conformite/d-03 à d-06), « En attendant l'électricien » (home/d-02), 12 réalisations filtrables par type avec vraies photos, avis attribué. En moins : la page photovoltaïque n'a que 58 mots dans `main` (titre, deux puces, une photo : gabarits-item), et « COMMUNE NON COMMUNIQUÉE » se répète en surtitre sur les 12 fiches (x-realisations/d-02 à d-06). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | Audit : 0 FAIL ; WARN : meta description de /zone/ à 35 caractères, phrases répétées sur /services/ et /zone/ ; robots.txt et sitemap absents à la racine servie mais présents dans le dossier du gabarit (`dist/gabarits/installation-electrique-d10/robots.txt`, `sitemap-index.xml`). Un H1 par page (report.json). |
| Animations/Transitions | 6,5 | d-90-transition-b est désormais une image crème unie (plus d'éclair sombre) : fondu simple, pas de transition continue. Survols traités (h-01, h-03, h-04) ; logo « Dyvelec » sans retour (`noHoverChange`). `idleMotion` true (flux en veille). |
| Accessibilité | 8 | 0 violation axe sérieuse sur les pages du site, lien d'évitement en premier, focus visible, `reduced.moving` false, `hiddenText` 0. La 404 du crawl est celle du dépôt (2 contrastes à 4,36:1), hors gabarit. Survol « Étape suivante » à contraste insuffisant. |
| WPO | 8 | LCP mobile < 1,3 s sur 5 pages, CLS < 0,05, aucun chargeur, page la plus lourde 2,2 Mo (/realisations/). |
| Responsive | 7,5 | Pas de débordement de page à 360 et 390 sur 6 pages ; 1 IMG clippée de 7 à 9 px sur l'accueil ; 0 cible tactile trop petite sur les pages du site ; mobile composé (m-01). |
| Markup/Méta | 7 | Audit : 0 FAIL dans la zone ; `noindex` et mention « Maquette KYW, certaines données sont illustratives » présents (index, photovoltaïque). |

## Lecture étalon : `proche`

Planche hero / étalon : `/tmp/claude-0/s/467410499116/scratchpad/etalon2.png` (home/d-01-hero face à
`data/portfolio-installation-electrique/captures/climanovaquebec/wheel-2.png`).
- Composition : même grammaire (objet sur socle, flux qui relie les appareils, une phrase d'état), et Dyvelec y ajoute
  le titre et deux CTA sans encombrer. Climanova est plus dépouillé : un objet, une phrase, un fond.
- Typographie : comparable (grotesque nette, interlignage serré au titre) ; la légende d'état de Dyvelec est plus petite
  et plus grise que la phrase-pivot de Climanova, qui porte tout l'écran.
- Soin du détail : le flux de Climanova est lumineux et continu ; celui de Dyvelec est un pointillé orange plus discret,
  mais le trait de la maison est propre et sans rendu de catalogue, ce que l'étalon demandait.
Le gabarit tient la comparaison sans l'égaler en dépouillement : `proche`.

## Lecture métier

- **Parcours principal (V2, devis qualifiant)** : « Devis » en bouton plein dans l'en-tête de chaque page desktop et dans
  la barre fixe mobile ; CTA « Chiffrer… » dans chaque hero. Trouvable en moins de 3 s, à 1 clic de chaque page capturée.
  Formulaire en 3 étapes (Appareils, Bâtiment, Coordonnées), photo du tableau annoncée, « Réponse sous 2 jours ouvrables ;
  visite technique gratuite avant un devis énergie » marqué « délai et gratuité à confirmer » (x-devis/d-01).
- **V3 (dépannage)** : numéro visible sans défiler (en-tête, barre mobile « Appeler »), disponibilités avec « hors heures :
  à confirmer », déplacement « illustratif », communes, consignes d'attente (home/d-02). Complet.
- **V5 (réalisations)** : 12 fiches filtrables (Tous, Rénovation, Bornes, Photovoltaïque, Domotique, Tertiaire), vraies
  photos ; commune et année absentes des données client, affichées « commune non communiquée » (honnête, mais répétitif).
- **Contenus obligatoires** : services par situation (/services/, prix « à partir de »), parcours RGIE complet
  (x-conformite), réalisations, zone, avis, garanties : présents.
- **Données d'exemple marquées** : pastilles en tirets « illustratif », « à confirmer », « Certifications à confirmer
  (illustratif) », légende « Maison dessinée à titre illustratif », mention KYW au pied de page. Rien d'inventé non marqué vu.

## Corrections, les plus rentables d'abord

1. **F2 · design** · gabarits-item, x-devis, x-realisations, x-conformite d-01 : la même maison au même cadrage ouvre
   chaque page. Sur les pages intérieures, cadrer la maison sur l'appareil de la page (zoom sur le toit, le tableau, la
   borne) ou la réduire à une vignette, pour que chaque page ait sa propre première image.
2. **F2 · contenu** · gabarits-item (photovoltaïque, 58 mots dans `main`) et batteries (77 mots) : sans inventer, donner
   à ces pages la structure de /bornes/ (méthode en étapes, ce qui est compris, marques, lien vers les réalisations du
   type, question fréquente liée), avec les champs vides marqués « à confirmer ».
3. **F2 · design** · home/d-05 : garanties, zone et citation tassées en deux colonnes. Donner sa propre section à la
   citation (grande, pleine largeur) et regrouper garanties et zone avec un titre chacun.
4. **F2 · usabilite** · home/h-02 et x-devis h-02 : « Étape suivante » passe en texte blanc sur orange au survol (~2:1).
   Reprendre le traitement de h-04 (fond noir, texte crème).
5. **F2 · contenu** · x-realisations/d-02 à d-06 : « COMMUNE NON COMMUNIQUÉE » répété 12 fois en surtitre. Afficher
   seulement le type quand la commune manque, et dire une fois en tête de liste que les communes ne sont pas publiées.
6. **F3 · technique** · `.logs/j2-ovf.log` : une IMG de `main` dépasse de 7 px (360) et 9 px (390) sur l'accueil
   (clippée). La contenir dans sa colonne.
7. **F3 · design** · home/d-07 : `select` natif dans le formulaire et liens sociaux du pied de page à interlignes
   inégaux. Habiller le `select` comme les champs, aligner la colonne des réseaux.
8. **F3 · creativite** · d-90-transition-a à c : fondu crème simple entre pages. Si possible, garder la maison en place
   et ne changer que l'appareil surligné (transition de vue), ce qui ferait de la navigation le signature moment.
9. **F3 · technique** · audit : meta description de /zone/ à 35 caractères ; phrases répétées sur /services/
   (« à partir de 55 € HTVA ») et /zone/. Allonger la description, varier les phrases.
10. **F3 · usabilite** · home/report.json : FPS de défilement desktop 46 (pire image 67 ms) sur l'accueil seulement ;
    vérifier l'animation du flux pendant le défilement (la mettre en pause hors écran).

## Mesuré

LCP mobile 1044 ms (accueil), 928 (photovoltaïque), 1124 (devis), 1164 (réalisations), 1228 (conformité) ; CLS max 0,029 ;
aucun chargeur ; FPS défilement desktop 46 (accueil) à 60, mobile 53 à 57 ; 0 violation axe sérieuse sur les pages du
site (404 du dépôt : 1, contraste du pied KYW) ; débordement de page : non ; `noHoverChange` : logo « Dyvelec » (et
« Aube », faux négatif : soulignement orange visible sur h-01) ; `colorOnly` : « Étape suivante », « Chiffrer mon
installation » (faux négatif : fond noir sur h-04), liens téléphone et nav ; mouvement en veille : oui ; audit : 0 FAIL,
5 WARN. Non noté : ce que des images fixes ne montrent pas (sensation du mouvement).

## Verdict : **ACCEPTE**

Estimation jury environ 8,35 ≥ seuil 8 ; étalon `proche` ; 0 F0 ; 0 F1. Réserve : note auto-évaluée, sans critique
indépendant ; les corrections F2 1 à 5 restent conseillées si une passe de finition a lieu.
