# installation-electrique-d12 (Dyvelec, direction « Dix-huit mois ») : jury, passe 2

Estimation, sans lien avec Awwwards. **Auto-notation (self)** : pas d'outil Agent dans cette session, donc pas de
critique neuf ; notation faite sur les seules preuves (captures et mesures), sans lire le code ni JURY-1. 11 pages,
23/12/2026, serveur `dist/` sur le port 4523 (arrêté).

Preuves : `.shots-installation-electrique-d12-jury2/{home,gabarits-item,404}/` (shoot de l'agent captures) et
`.shots-installation-electrique-d12-jury2/extra/` (pleines pages bureau 1440 et mobile 390 des 11 pages, états de la
signature `*-sig-{2mois,9mois,20mois}.png`, `d-404.png`) ; mesures du script ciblé dans `.logs/jury2-d12-extra.log`
(débordement des éléments de `main` à 1440, 390 et 360, images cassées, h1, robots, mention, bouton Devis par page).

**L'idée, lue sur écran :** un compte à rebours de 18 cases : on entre la date de l'acte, les mois écoulés se barrent,
le grand chiffre devient « 9 mois » ou passe au rouge « 0 mois, le délai est dépassé », et le même système de cases
compte tout le reste du site (14 services, 12 chantiers, 13 communes, 6 questions, 5/7 jours ouverts, 1/10 champs remplis).

**Note stricte : 7,37** (0,4 × 7,4 + 0,3 × 7,4 + 0,2 × 7,3 + 0,1 × 7,3)
**Estimation jury : environ 8,5** (stricte + 1,1)
**Bande (estimation) :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,4 | `home/d-01-hero.png` : rangée de 18 cases pleine largeur, « 18 mois » en grotesque large d'environ 190 px qui fait affiche, titre à gauche, champ à droite, filet sous « à compter de l'acte de vente ». Le motif des cases se reconnaît sur un recadrage et ouvre chaque page (`extra/d-*.png`). Le bandeau vert « La visite favorable » et l'état rouge (`extra/d-sig-20mois.png`) sont dessinés. Ce qui retient : le bas de l'accueil redevient un gabarit (Certifications réduite à deux lignes, FAQ en liste, pied générique), champs date et fichier natifs non stylés (`extra/m-devis.png` : « Choose File »), large vide à droite du chiffre en bureau. |
| Usabilité (30 %) | 7,4 | LCP mobile ralenti 908 ms, CLS 0, 60 fps, aucun débordement à 360/390/1440 (journal extra), en-tête mobile collant avec Appeler, Devis, Menu (`home/m-0*-scroll.png`), bouton Devis dans l'en-tête des 11 pages, lien d'évitement en premier, axe 0 grave sur les pages du site, mouvement réduit complet. Retenu : survol des boutons principaux en simple changement de couleur (`hover.colorOnly` : « Demander un devis », « Préparer mon devis », « Devis »), coupe franche entre pages (`d-90-transition-*`). |
| Créativité (20 %) | 7,3 | Une idée propre au sujet (le délai légal de 18 mois rendu en cases barrées) portée jusqu'au formulaire (cases remplies) et aux horaires (cases Lu à Di) : c'est le concept qui fait la mise en page. Mais rien ne bouge : pas d'animation du barrage des cases visible, pas de transition, site figé à l'arrêt (`desktop.idleMotion` false). |
| Contenu (10 %) | 7,3 | Données réelles du client (adresse, TVA, prix 55/75/150 € HTVA, garanties 5 et 2 ans, horaires, 14 services, 21 marques), faits RGIE justes (18 mois après la vente, contrôle tous les 25 ans en habitation), avis sourcé, données à confirmer marquées « illustratif ». Retenu : une note interne publiée telle quelle (Zone : « certaines pages citent aussi Liège, Charleroi et le Brabant »), « à préciser par l'entreprise » deux fois sur Devis, voix qui passe du « je » (Tarifs) au « nous » (Dépannage). |

| Développeur | Note | Preuve |
|---|---|---|
| Semantics/SEO | 8 | un h1 par page sur les 11 (journal extra), titres uniques, vraie 404 (statut 404, `404.html` du gabarit titré « Page introuvable \| Dyvelec »), robots.txt et sitemap présents dans le dist du gabarit (le WARN de l'audit vise la racine) |
| Animations/Transitions | 5 | aucune transition entre pages, survols principaux en couleur seule, aucun mouvement à l'arrêt |
| Accessibility | 8 | 0 violation grave sur les pages du site, lien d'évitement premier, focus visible, `hiddenText` 0 ; la seule violation (4,36:1) est sur la 404 de la collection |
| WPO | 8 | LCP mobile 0,9 s, CLS 0, JS 1 Ko gz, page la plus lourde 2,2 Mo (Réalisations, 12 photos en lazy, une seule avec srcset) |
| Responsive | 8 | 0 débordement à 360 et 390 (éléments de `main` mesurés), cases repliées en 6 × 3 composées pour le pouce, cibles ≥ 24 px |
| Markup/Meta-data | 8 | noindex, mention « Maquette KYW, certaines données sont illustratives » et pied KYW sur les 11 pages, og.jpg et favicon présents |

## Lecture étalon (heatgeek, `captures/heatgeek/desktop-haut.png`) : `proche`

Planche mentale à deux, hero contre hero (`home/d-01-hero.png` / heatgeek). Ce qu'il fallait égaler est tenu à la
lettre : un seul champ et une accroche nette, rangée de 18 cases pleine largeur en haut, titre à gauche, champ à droite,
sans écusson. Sur la typographie, le « 18 mois » est plus fort que l'accroche de heatgeek (chiffre-affiche, crénage
serré, hiérarchie en trois niveaux). Heatgeek garde l'avantage sur le soin du détail : champ dessiné (bord arrondi,
libellé de couleur, placeholder intégré) là où d12 laisse le champ date natif (« mm/dd/yyyy », icône système) ; et
heatgeek a une couleur de marque, d12 reste noir et blanc jusqu'au bandeau vert. Frame la plus forte, état rempli
(`extra/d-sig-9mois.png`, « 9 mois », cases barrées, « en cours » sous la case 10) : au niveau de l'étalon.

## Lecture métier

- **Parcours principal (PV négatif → devis conformité) :** trouvable en moins de 3 s (titre « PV négatif après un
  achat ? » et champ date au premier écran) et à 1 clic de chaque page (bouton Devis dans l'en-tête des 11 pages, en
  bureau, 390 et 360 ; « Appeler » collant sur mobile). Une fois la date entrée, le bouton « Envoyer mon PV pour un
  devis » apparaît sous le résultat ; délai dépassé, il devient « Appeler » en rouge.
- **Contenus obligatoires :** services par besoin (14, chacun avec accroche de situation, liste, prix « à partir de »
  quand prouvé) ; parcours RGIE (3 étapes + visite favorable + documents + délai 18 mois expliqué, page Conformité et
  Avant une vente) ; réalisations filtrables par type (12, commune pour certaines) ; urgence (dépannage dès 55 € HTVA,
  appel persistant) ; zone (13 communes + atelier) ; devis qualifiant (type de travaux, bâtiment, année, commune, photo
  du PV, photo du tableau, date de l'acte). Manquent : consignes de sécurité en attendant le dépannage, frais de
  déplacement, ce que fait l'électricien et ce que fait l'organisme dans le parcours.
- **Données d'exemple marquées :** « Certifications : à confirmer [illustratif] », « Formulaire de démonstration : rien
  n'est envoyé », calcul « indicatif, fait dans votre navigateur », mention KYW sur chaque page. Rien d'inventé non marqué
  relevé : prix, adresse, garanties, horaires, communes et avis sont dans `client/donnees.json`.

## Corrections, les plus rentables d'abord

1. `F2` `creativite` — Animer le barrage des cases quand la date est saisie (les cases passent une à une au gris barré,
   le grand chiffre décompte) et laisser respirer la case « en cours » ; c'est le moment signature et il apparaît d'un coup.
2. `F2` `usabilite` — Survol des boutons principaux (« Devis », « Demander un devis », « Préparer mon devis ») : remplacer
   le seul changement de couleur par un geste du site (case qui se remplit ou se barre, décalage du fond).
3. `F2` `contenu` — Zone : réécrire « certaines pages citent aussi Liège, Charleroi et le Brabant » (note de
   rapprochement de données) en phrase de client, par exemple « Interventions ponctuelles à Liège, Charleroi et dans le
   Brabant : appelez pour vérifier ».
4. `F2` `contenu` — Les « Trois étapes jusqu'à la visite favorable » décrivent des catégories de service (« Contrôles
   obligatoires : avant vente, avant un nouveau raccordement… ») plutôt que les étapes après un PV négatif ; les nommer
   comme un parcours (lecture du PV et diagnostic, devis, travaux et schémas, puis visite de l'organisme) en disant qui fait quoi.
5. `F2` `technique` — Ajouter une transition continue entre pages (les cases de l'en-tête qui se recomposent d'un
   compteur à l'autre suffiraient) ; aujourd'hui coupe franche.
6. `F3` `design` — Habiller les champs date et fichier du formulaire (Devis, bandeaux « Posez la date ») dans le langage
   du site ; le natif « Choose File » et le calendrier système cassent le soin du hero.
7. `F3` `design` — Bas de l'accueil : la section Certifications (deux lignes et un lien) flotte ; la fondre dans la
   bande précédente ou lui donner un compteur de cases comme les autres (« 5 + 2 » de la page Certifications).
8. `F3` `contenu` — Devis : remplacer les deux « à préciser par l'entreprise » par une seule ligne marquée illustratif
   (« Réponse sous 48 h ouvrables [illustratif] ») ou les retirer ; unifier la voix (« je » sur Tarifs, « nous » ailleurs).
9. `F3` `contenu` — Contact : « Yves Delecluyse » seul sous l'adresse, sans rôle ; ajouter « gérant » ou l'ôter.
10. `F3` `contenu` — Dépannage : ajouter les consignes de sécurité en attendant (couper au tableau, ne pas toucher) et
    les frais de déplacement s'ils sont connus, sinon marqués.
11. `F3` `technique` — Hors gabarit : la 404 servie à la racine parle de « maquettes de sites de restaurants » et sa note
    de pied est à 4,36:1 ; à traiter au niveau de la collection.

## Mesuré

LCP mobile ralenti 908 ms (accueil) et 948 ms (Conformité), CLS 0 partout, pas de loader, scroll 60 fps, 0 violation axe
grave sur les pages du site (1 sur la 404 de collection), 0 débordement à 1440/390/360 sur les 11 pages, 0 image cassée,
`noHoverChange` vide, `colorOnly` 3 boutons principaux, aucun mouvement à l'arrêt, mouvement réduit complet ; audit
0 FAIL, 10 WARN (phrases répétées, robots/sitemap à la racine). Non noté : le ressenti du mouvement (il n'y en a pas
de visible sur les captures).

## Verdict : **ACCEPTE**

Estimation jury 8,5 ≥ seuil 8, étalon `proche`, 0 F0, 0 F1. Les F2 ci-dessus (animation du barrage, survols, deux
reprises de texte) sont les gains les plus nets si une passe supplémentaire est ouverte.
