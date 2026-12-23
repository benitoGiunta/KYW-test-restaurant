# Jury 1 : gabarits/avocats-d09 (direction d09, « deux portes et la couture »), passe 1

Estimation, sans lien avec Awwwards. **Auto-notation** : aucun outil de sous-agent (Agent, Task) n'était disponible dans
cette session. Le juré a donc noté lui-même, sur preuves seules, sans lire le code, DESIGN.md ni les jurys précédents.
Le pitch et l'étalon de la direction étaient connus (le rôle les exige) : la note n'est donc pas aveugle au sens strict.
Pages vues le 23/12/2026, 13 types : accueil, /particuliers/ et 404 brute (captures QA-jury1) ; /entreprises/,
/matieres/famille/, /matieres/entreprises/, /avocats/, /honoraires/, /exposer-votre-situation/, /contact/, /mentions/
et /404.html du gabarit (pleines pages 1440 et 390 prises par ce jury, serveur port 4517). La couture a aussi été testée
par clic et par glisser (script Playwright).

Preuves : `.shots-avocats-d09-jury1/<page>/` (report.json, planche.png) ; audit `.logs/avocats-d09-jury1-audit.log` ;
pleines pages et planches de ce jury dans `/tmp/claude-0/s/467410499116/scratchpad/jury-avocats-d09-p1/` (`S1.png` à
`S4.png`, `c-apres-clic.png`, `c-apres-drag.png`, `etalon-d09.png`), journaux `.logs/jury-d09-pages.log` et
`.logs/jury-d09-couture2.log`.

**L'idée, telle que lue à l'écran :** un cabinet coupé en deux portes de même poids, particulier et entreprise, avec
sur la couture des matières qu'on fait passer d'un côté à l'autre pour voir la situation que chaque public y apporte et
les avocats qui la traitent.

**Note stricte : 7,15** (0,4 × 7,0 Design + 0,3 × 7,5 Usabilité + 0,2 × 7,0 Créativité + 0,1 × 7,0 Contenu)
**Estimation jury : environ 8,25** (note stricte + 1,1)
**Bande (estimation) :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuves |
|---|---|---|
| Design (40 %) | 7,0 | Points forts. `home/d-01-hero.png` : écran partagé net, crème à gauche, pétrole à droite, deux titres en grotesque de même corps alignés chacun sur son bord, deux boutons de même poids (pétrole / jaune). La couture pointillée jaune descend au milieu et les pilules jaunes la chevauchent. La palette est réduite à trois couleurs et tenue sur toutes les pages (`S1.png`, `S2.png`) ; portraits en noir et blanc, réguliers (`d-07-scroll.png`). Points faibles. Sous les titres, la moitié gauche de `d-01-hero` est vide de 400 à 900 px pendant que les pilules s'empilent au centre. Les ouvertures des pages internes répètent un même gabarit : bloc pétrole vide sur 25 à 45 % de la largeur, avec un badge jaune à cheval et une ligne de texte en bas (`gabarits-item/d-01-hero.png`, `S1.png` Droit de la famille et Honoraires, `S2.png` Exposer et Contact), sans image ni contenu. Les listes du parcours (`d-02-scroll.png`) se réduisent à titre + citation + filet, sans hiérarchie visuelle. Les cartes de matière sont de hauteur inégale, deux presque vides à côté d'une pleine (`S1.png`, famille). Le pied de page noir est générique. |
| Usabilité (30 %) | 7,5 | Points forts. « Exposer votre situation » est en tête de chaque page, en bureau comme en mobile (« Exposer », `m-01-hero.png`). Sur les pages internes, un sélecteur Particulier / Entreprise dans l'en-tête permet de changer de porte (`gabarits-item/d-01-hero.png`). La couture marche au clic sur les flèches comme au glisser : la situation et les visages des avocats apparaissent du côté choisi (`c-apres-clic.png`, `c-apres-drag.png`). Ses boutons sont nommés et atteignables au clavier (« Assurances : Côté particulier », journal couture). En mobile, chaque matière devient une carte à deux boutons « Côté particulier / Côté entreprise » (`m-02-scroll.png`). Le formulaire tient en cinq champs et porte un avertissement de secret professionnel et de conflit d'intérêts (`d-05-scroll.png`). 0 erreur console, 0 débordement à 1440 et 390 sur les 10 pages. Points faibles. Honoraires ne dit ni le coût du premier rendez-vous ni la provision. Sur les pages internes, l'ouverture fait tenir le contenu utile sous un grand vide (`gabarits-item/d-01-hero.png` : la première section commence à 700 px). |
| Créativité (20 %) | 7,0 | Points forts. La couture est une vraie idée de métier : le même droit (Assurances, Pénal) vu par deux publics, rendu par un geste qu'on fait soi-même (`c-apres-drag.png`). Elle se lit dès le premier écran et revient dans le titre partagé « Les mêmes avocats / et les mêmes noms » (`S2.png`, `S4.png`). Points faibles. En dehors de l'accueil, l'idée se réduit au bloc pétrole des ouvertures. Les listes, cartes et formulaires sont des composants standards, et rien ne se passe en défilant (`reduced.moving` false, aucune transition notable entre les cadres `d-90`). |
| Contenu (10 %) | 7,0 | Points forts. Les situations sont celles du client et citées comme telles. Le contenu est réel : grille d'honoraires (125 € HTVA, proportionnels de 15 % à 6 %, frais d'ouverture de 50 €), fiches d'avocats complètes (barreau, année, formations, publications), horaires, TVA. Les données d'exemple portent un badge « exemple » là où elles s'affichent (langues, visioconférence, conditions, premier rendez-vous, à apporter, police RC). Le Pénal côté entreprise dit honnêtement « Le cabinet ne désigne pas d'avocat en ligne pour cette matière ». Points faibles. Sur /matieres/famille/, la carte « Divorces et Séparations » répète mot pour mot le paragraphe « En bref » (`S1.png` ; l'audit relève 44 « sentence repeated » sur les pages matières). Les capitales du client sont reprises telles quelles (« J'ai été Victime d'un Accident… Réparation des Dommages », `d-02-scroll.png` ; « Récupération de Créances », « Divorces et Séparations »). L'indemnité de procédure, l'aide juridique et la voie de contestation des honoraires ne figurent nulle part (grep dist). |

| Développeur | Note | Preuves |
|---|---|---|
| Sémantique/SEO | 7,0 | Un h1 par page (accueil : « HEGER Association d'avocats, avocats à Namur : particulier ou entreprise ? »), titres de page propres, 17 pages, audit 0 FAIL. WARN : un title de 85 signes (/matieres/entreprises/), 44 phrases répétées. robots/sitemap : faux positif sous base. |
| Animations/Transitions | 6,5 | Couture animée au clic et au glisser, retour propre. Survols : translation des boutons, couleur des liens. Aucun mouvement au repos ni en mode réduit (`reduced.moving` false sur les 3 pages : le mode réduit est **respecté**, contrairement à la ligne de QA-jury1). Transition de page en glissé horizontal (`d-90-transition-b.png`), où deux entrées de menu sont soulignées un instant. |
| Accessibilité | 7,0 | 0 violation axe sérieuse sur l'accueil et la page Particuliers ; la violation de la 404 vient de la 404 racine du dépôt, pas du gabarit. Focus visible sur tous les arrêts, lien d'évitement en premier arrêt Tab (vérifié). 6 contrastes à revoir. Libellé de champ date au format du navigateur. |
| WPO | 7,5 | LCP mobile ralenti de 1 288 / 1 080 ms, CLS 0, FPS mobile 49 à 60, page la plus lourde ~182 Ko. |
| Responsive | 7,5 | Aucun débordement à 390 sur les 10 pages mesurées. Couture repensée en cartes à deux boutons, titre partagé tenu en deux colonnes à 390 (`S4.png`). |
| Markup/Meta-data | 7,0 | `noindex, nofollow`, mention « Maquette KYW, certaines données sont illustratives » et pied KYW sur les 10 pages contrôlées. |

## Lecture étalon : `proche`

Planche : `etalon-d09.png` (accueil d09 au repos | d09 après passage de trois matières | octopuslegacy
`desktop-haut.png`). À égaler : « deux options de même poids, lisibles en une seconde, sans menu à ouvrir ».

- **Clarté du choix : égale, voire meilleure.** d09 donne à chaque option une moitié d'écran pleine hauteur, un titre
  à la deuxième personne et un bouton. Octopus met deux boutons côte à côte sous un seul titre.
- **Composition : en dessous.** Octopus équilibre texte à gauche et mosaïque de photos décalée à droite sur toute la
  hauteur. Sous les titres, d09 laisse la moitié gauche vide et ramasse les pilules au centre ; l'équilibre ne revient
  qu'après manipulation (`c-apres-drag.png`).
- **Typographie : comparable.** Même famille de grotesque, d09 en plus grand corps et mieux tendu (titres au fer de
  chaque bord).
- **Soin du détail : en dessous.** Octopus a une barre de navigation en pilule, une preuve sociale et des images qui
  donnent chair à l'écran. d09 n'a aucune image au premier écran ; sa bulle « Sur la couture » est petite et peu
  visible.

## Lecture métier

- **Parcours principal V2 (exposer sa situation)** : trouvable en moins de 3 s et à 1 clic depuis chaque page, via le
  bouton d'en-tête en bureau et « Exposer » en mobile (vérifié sur les 10 pages). Le formulaire qualifie le profil,
  la matière, la partie adverse (conflit d'intérêts), l'échéance ou l'audience et la protection juridique, avec un
  avertissement de confidentialité. Conforme à la preuve V2 de la fiche métier pour le formulaire.
- **Contenus obligatoires** :
  - Matières : présentes (9) ; elles partent de situations concrètes, avec avocats référents et 5 à 6 questions
    fréquentes. Conforme.
  - Avocats : statut, année de barreau, formations, matières, langues (marquées exemple) et publications présents.
    Portraits réels ou initiales, sans visage inventé. Conforme.
  - Honoraires : présents (taux horaire, TVA 21 %, frais, débours, proportionnels, protection juridique, forfait « non
    publié »). Il manque le coût du premier rendez-vous, la provision, l'indemnité de procédure, l'aide juridique et la
    contestation (Ordre). La preuve V2 cite expressément provision et indemnité de procédure.
  - Premier rendez-vous et documents à apporter : présents sur /exposer-votre-situation/, marqués exemple.
- **Données d'exemple** : marquées à l'endroit où elles s'affichent (badge jaune « exemple »). Aucune donnée inventée
  non marquée n'a été trouvée.

## Corrections, les plus rentables d'abord

1. **F2 · design** : remplir les ouvertures des pages internes. Le bloc pétrole est vide sur 25 à 45 % de la largeur
   (`gabarits-item/d-01-hero.png`, `S1.png`, `S2.png`). Y faire vivre la couture : la matière ou l'avocat de la page vu
   de l'autre côté, une situation de l'autre public, les visages. Remonter aussi la première section au-dessus du pli.
2. **F2 · design** : équilibrer le premier écran de l'accueil sous les titres (`d-01-hero.png`, 400 à 900 px). La
   moitié gauche est vide pendant que les pilules s'empilent au centre. Répartir les matières de part et d'autre dès
   le chargement (deux de chaque côté avec leur situation, comme dans `c-apres-clic.png`) et rendre la consigne
   « Sur la couture » plus lisible.
3. **F2 · contenu** : compléter Honoraires avec le coût du premier rendez-vous, la provision, l'indemnité de procédure,
   l'aide juridique (acceptée ou non) et la contestation auprès de l'Ordre. Faute de donnée client, une ligne marquée
   « exemple » ou « non publié ».
4. **F2 · contenu** : supprimer les répétitions des pages matières. La carte « Divorces et Séparations » redit
   « En bref » (`S1.png`) et l'audit compte 44 phrases répétées sur 8 pages matières : une carte ne doit pas reprendre
   le chapeau.
5. **F2 · creativite** : prolonger l'idée hors de l'accueil. Listes du parcours (`d-02-scroll.png`) et cartes de
   matière en composants standards : donner aux rangées la couture (côté du public, passage vers l'autre porte) plutôt
   qu'un filet.
6. **F3 · contenu** : normaliser la casse des textes repris du client (« Victime d'un Accident », « Réparation des
   Dommages », « Récupération de Créances », « Divorces et Séparations ») sans changer le fond.
7. **F3 · contenu** : afficher « Avocate, collaboratrice » pour les quatre avocates. Leur fiche dit « avocate » alors
   que le statut affiche « Avocat, collaborateur ». Le site client écrit « COLLABORATEUR » pour tous : à harmoniser au
   moins avec la biographie.
8. **F3 · design** : uniformiser les pastilles d'initiales (cercles noirs sur l'accueil, `c-apres-clic.png`, contre
   carrés pétrole sur /avocats/) et les cartes de matière de hauteur inégale (famille).
9. **F3 · technique** : raccourcir le title de /matieres/entreprises/ (85 signes, au plus 70). Pendant la transition
   de page, un seul lien de menu devrait être souligné (`d-90-transition-b.png`).

## Mesuré

LCP mobile ralenti : 1 288 ms (accueil), 1 080 ms (Particuliers). CLS 0 partout. Pas de préchargeur. FPS desktop 60,
FPS mobile 49 à 60. Axe : 0 violation sérieuse sur les pages du gabarit (1 sur la 404 racine du dépôt, hors gabarit).
Débordement horizontal : aucun (10 pages × 1440 / 390). `noHoverChange` : 2 sur Particuliers (logo et lien de menu
actif, faux positifs). `colorOnly` : 2 à 3 liens. Mouvement au repos : non. Mode réduit : rien ne bouge. Audit :
0 FAIL, 47 WARN (44 phrases répétées, 1 title long, robots/sitemap faux positifs sous base).

Non noté : ce que des images fixes ne montrent pas (sensation du glisser, inertie).

## Verdict : **ACCEPTE**

Estimation jury 8,25 ≥ seuil 8 ; étalon `proche` ; 0 F0, 0 F1. Les corrections F2 ci-dessus restent recommandées pour
la passe suivante si elle a lieu.
