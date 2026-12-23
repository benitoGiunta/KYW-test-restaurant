# Jury 1 : installation-electrique-d10 (« Trajet du kilowatt »), passe 1

Estimation, sans lien avec Awwwards. **Note du critique (auto-évaluation, pas un critique indépendant)** : aucun outil de
sous-agent (Agent/Task) n'était disponible dans cette session. J'ai noté seul, en suivant les règles de la skill : preuves
seules, chaque critère part de 6, aucun point sans fichier cité, pas de lecture du code source ni de DESIGN.md.
Le pitch et l'étalon de la direction n'ont été lus que pour les deux lectures complémentaires. Jugé sur 6 pages capturées
(accueil, photovoltaïque, devis, services, réalisations, 404) ; le texte servi de conformite/ a été lu par grep, sans
capture. Date : 23/12/2026. Serveur : `serve.mjs dist --port 4519`, arrêté en fin de passe.

Preuves : `.shots-installation-electrique-d10-jury1/` (home, gabarits-item = photovoltaïque, 404 ; captures ciblées
ajoutées pendant cette passe : x-devis, x-services, x-realisations), planches `*/planche-d.png` et `*/planche-m.png`,
audit dans QA-jury1.md, mesure de débordement `.logs/jury-d10-ovf.log`.

**L'idée telle que je la lis sur l'écran :** une maison au trait en axonométrie où l'on règle l'heure du soleil (Aube à
Nuit) pour voir le courant passer du toit à la batterie, à la borne et au réseau. Chaque appareil renvoie vers un service.
Cette lecture correspond au pitch. Mais l'idée s'arrête au hero : sous le pli, chaque page redevient un gabarit standard.

**Note pondérée stricte : 6,75** (0,4 × 6,5 + 0,3 × 7,0 + 0,2 × 7,0 + 0,1 × 6,5)
**Estimation jury : environ 7,85** (note stricte + 1,1)
**Bande d'après l'estimation :** Site of the Day (7,2 et plus), mais **sous le seuil de 8**.

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 6,5 | home/d-01-hero : la maison au trait sur socle crème, les étiquettes en pastilles, l'accent orange unique et la grotesque sobre font une image forte. Mais home/d-02 à d-06 empilent des blocs sans tension : grille de photos, étapes 1-2-3, puces, FAQ en accordéon, formulaire brut. x-services/d-02 à d-06 : une liste de texte en deux colonnes sur 5 écrans. x-devis/d-04 et m-04/m-05 : contrôles natifs non stylés, en anglais (« Choose File / No file chosen », « mm/dd/yyyy »). Nav bureau : 9 liens, le téléphone et Devis en corps ~11 px, serrés. Les 6 pages ouvrent sur la même composition de hero. |
| Usabilité (30 %) | 7,0 | LCP mobile 0,96 à 0,98 s, CLS ≤ 0,032, aucune erreur console, 0 violation axe sérieuse sur les pages du site, lien d'évitement en premier (`keyboard.stops[0]` = « Aller au contenu »), focus visible (home/k-02), aucun débordement (`overflowX` false). En moins : défilement mobile à 42 fps sur l'accueil (`mobile.scrollFps`) ; les boutons Aube à Nuit, cœur de l'interaction, sans aucun survol (`noHoverChange` h-01) ; en-tête mobile non collant, pas d'appel persistant (m-02 à m-06) ; sur devis mobile, le hero maison passe avant le formulaire, qui arrive au 3e écran (x-devis/m-01 à m-03). |
| Créativité (20 %) | 7,0 | Une idée propre au métier : le flux solaire qui change selon l'heure (légende d'état sous le curseur, « Le toit alimente la maison et commence à remplir la batterie » sur x-services/d-01). L'appareil actif est surligné selon la page (pastille « Panneaux » noire sur gabarits-item/d-01, « Tableau » sur x-services/d-01). L'idée ne porte ni la mise en page ni le mouvement des sections suivantes. |
| Contenu (10 %) | 6,5 | Du concret : adresse, TVA, horaires, prix « à partir de 55 € HTVA », 14 services par situation, marques, RGIE 18 mois, avis sourcé (home/d-04), vraies photos de chantier. Mais les légendes de réalisations répètent le titre (« Tableau électrique. Tableau électrique. », « Rack informatique. Rack informatique. », x-realisations/d-02 à d-06), sans commune, année ni puissance. gabarits-item/d-01 colle deux phrases sans ponctuation (« Vous voulez produire votre électricité Installation et entretien… »). Une note de travail apparaît dans le pied de page de chaque page et sur la zone : « certaines pages citent aussi Liège, Charleroi et le Brabant ». |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | Audit : 0 FAIL ; WARN : pas de robots.txt ni de sitemap à la racine servie, phrases répétées sur /services/ et /zone/. Le gabarit a sa propre `404.html`, avec en-tête et nav Dyvelec, lue par grep et non capturée ; la 404 du crawl est celle du dépôt. |
| Animations/Transitions | 6 | d-90-transition-b passe par une image presque noire (luminance 29/255 contre 237 avant et après), soit un éclair sombre sur un site crème ; Aube et « Dyvelec » dans `noHoverChange` ; liens téléphone et nav en `colorOnly`. Les CTA pleins passent de l'orange au noir (h-04), un vrai traitement. |
| Accessibilité | 8 | 0 violation axe sérieuse sur les 5 pages du site, lien d'évitement, focus visible, `reduced.moving` false, `hiddenText` 0. La 404 du dépôt (hors gabarit) a 2 contrastes insuffisants. |
| WPO | 8 | LCP mobile < 1 s, CLS < 0,05, aucun chargeur, page la plus lourde 2,2 Mo (/realisations/, < 3 Mo). |
| Responsive | 7 | Pas de débordement de page ; une IMG de main déborde de 7 à 9 px sur l'accueil à 360 et 390 px (clippée) ; mise en page mobile empilée plutôt que composée (devis, services). |
| Markup/Méta | 7 | Audit : 0 FAIL dans la zone ; noindex et mention de maquette présents. |

## Lecture étalon

Planche : `/tmp/claude-0/s/467410499116/scratchpad/etalon.png` (home/d-01-hero face à
`data/portfolio-installation-electrique/captures/climanovaquebec/wheel-2.png`).

Verdict : **`proche`.**
- Composition : la maison sur socle au trait, le flux orange en pointillés qui relie panneaux, tableau, batterie et
  borne, et le curseur d'état reprennent la consigne « maison sur socle au trait propre, flux qui change d'état, sans
  rendu de catalogue ». Le hero d10 tient la comparaison et il est plus lisible que l'étalon : titre et CTA visibles, alors
  que l'étalon n'a qu'une phrase.
- Typographie : grotesque discrète, hiérarchie nette sur le hero. L'étalon a une nav en pilule plus soignée ; celle de d10
  est petite et serrée.
- Soin du détail : l'étalon a de la profondeur, une lueur sur le flux et un enchaînement des états d'une frame à l'autre
  (wheel-1 à 7). d10 n'a qu'une frame forte, le hero : l'image la plus forte après lui (home/d-02, une grille de photos)
  ne relève plus de la direction. L'écart n'est pas sur le hero, il est sur tout ce qui le suit.

## Lecture métier

- **Parcours principal V2 (devis)** : trouvable en moins de 3 s et à 1 clic depuis chaque page sur bureau (bouton
  « Devis » orange dans l'en-tête, plus « Chiffrer… » dans chaque hero). Sur mobile, « Devis » n'est atteignable qu'en
  haut de page : l'en-tête ne suit pas le défilement. Le formulaire est qualifiant (appareils, type de travaux, bâtiment,
  année, commune, PV et photos du tableau en pièce jointe, échéance), mais il tient sur une seule longue page et non en 2
  à 4 étapes. Il n'annonce ni délai de réponse ni visite technique gratuite ou facturée (« peut être demandée en
  message »). Le marquage « Formulaire de démonstration : rien n'est envoyé » est présent.
- **Contenus obligatoires** :
  - Services par besoin : présents (« Par situation », prix de départ).
  - Parcours RGIE : présent mais mince (conformite/ : contrôles, diagnostics, travaux, 18 mois, documents) ; il ne dit
    ni ce que fait l'électricien ni ce que fait l'organisme agréé, et la visite de l'organisme n'apparaît pas comme une
    étape.
  - Réalisations : présentes mais sans commune, année, puissance ni contrainte, avec des légendes qui répètent le titre.
  - **Urgence et contact direct : absent en tant que bloc.** Ni bouton d'appel persistant sur mobile, ni disponibilités
    de dépannage, ni frais de déplacement, ni consignes en attendant. Seuls « Dépannage urgence à partir de 55 € HTVA »
    sur services et le bouton « Appeler » du hero existent.
  - Zone : présente, avec la phrase de travail parasite.
  - Certifications : présentes et marquées « à confirmer (illustratif) ».
  - Devis : voir plus haut.
- **Marquage des données d'exemple** : le hero est marqué (« Maison dessinée à titre illustratif »), les certifications
  aussi (« à confirmer »), le formulaire aussi (« démonstration »), et la mention KYW figure dans le pied de page de
  toutes les pages. Les photos et les avis semblent venir du site du client ; l'avis est sourcé.

## Corrections classées, les plus rentables d'abord

1. **F1 · usabilite**. Le bloc urgence obligatoire manque. Ajouter un bouton d'appel persistant sur mobile (barre
   basse ou en-tête collant avec « Appeler » et « Devis », m-02 à m-06), et un bloc « Plus de courant ? » sur l'accueil
   et les services : disponibilités, frais de déplacement, consignes « couper, ne pas réarmer », communes de dépannage.
2. **F1 · contenu**. Retirer de tout le site la note de travail « certaines pages citent aussi Liège, Charleroi et le
   Brabant » (pied de page des 13 pages, zone/). Garder une zone nette : « Namur, axe E411 et sud de Bruxelles ».
3. **F2 · design**. Faire vivre l'idée sous le pli. Réutiliser la maison et le flux comme fil conducteur des sections :
   chaque étape de « Une borne, en trois étapes » et chaque famille de services montre son appareil surligné en petit,
   et le flux orange sert de séparateur ou de frise. Aujourd'hui home/d-02 à d-06 et x-services/d-02 à d-06 pourraient
   appartenir à n'importe quel électricien.
4. **F2 · usabilite**. Devis : sur mobile, réduire ou retirer le hero maison pour que le formulaire arrive au 1er écran
   (x-devis/m-01 à m-03). Découper le formulaire en 3 étapes (appareils, bâtiment, coordonnées et pièces jointes).
   Annoncer le délai de réponse et dire si la visite technique est gratuite ou facturée.
5. **F2 · design**. Styler les champs fichier et date en français (« Joindre le PV », « Joindre des photos », date
   jj/mm/aaaa) : x-devis/d-04, m-04, m-05.
6. **F2 · contenu**. Réalisations : remplacer les légendes en écho par commune, année, type, puissance ou nombre de
   points et la contrainte du chantier ; marquer « illustratif » ce qui n'est pas prouvé ; ajouter un filtre par type
   (x-realisations/d-02 à d-06).
7. **F2 · creativite / usabilite**. Donner un survol aux boutons Aube à Nuit et aux pastilles d'appareils, dans la
   matière du site (le flux orange qui s'allume), et pas un simple changement de couleur (`noHoverChange` h-01 sur 4
   pages).
8. **F2 · technique**. Transition de page : supprimer l'image noire intermédiaire (d-90-transition-b, luminance 29) ou
   la passer en crème pour un fondu continu.
9. **F2 · contenu**. Conformité : ajouter les étapes manquantes (lecture du PV, devis, travaux, schémas, visite de
   l'organisme agréé) et distinguer ce que fait l'électricien de ce que fait l'organisme.
10. **F3 · contenu**. gabarits-item/d-01 : séparer « Vous voulez produire votre électricité » de la phrase suivante
    (point ou retour à la ligne) ; étoffer les pages appareil au-delà de deux puces.
11. **F3 · design**. Nav bureau : regrouper les 4 appareils sous « Équipements », ou agrandir le corps : 9 liens en
    ~11 px sont trop serrés.
12. **F3 · usabilite**. Défilement mobile de l'accueil à 42 fps : alléger l'animation du hero hors écran (pause quand
    il sort du champ).
13. **F3 · technique**. Une IMG de l'accueil déborde de 7 à 9 px dans main à 360 et 390 px (`.logs/jury-d10-ovf.log`).
    La 404 capturée par le crawl est celle du dépôt ; celle du gabarit (`404.html`) existe et n'a pas été jugée en image.

## Mesures

LCP mobile 0,96 à 0,98 s ; CLS ≤ 0,032 ; aucun chargeur ; fps mobile 42 (accueil) à 58 ; 0 violation axe sérieuse sur le
site (2 sur la 404) ; aucun débordement de page ; `noHoverChange` : Aube et le logo ; `colorOnly` : liens téléphone et
nav ; `idleMotion` true ; mouvement réduit : rien ne bouge ; audit 0 FAIL, 4 WARN.
Non noté : ce que des images fixes ne montrent pas (la sensation du glissement du soleil, la fluidité réelle).

## Verdict

**A_REVISER.** Estimation jury 7,85, sous le seuil de 8 ; étalon `proche` ; 0 F0 ; **2 F1** (urgence et contact direct
absents, note de travail visible sur toutes les pages). La passe 2 doit traiter les points 1 à 6 en priorité.
