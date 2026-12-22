# Jury 2 · entreprise-generale-d06-projet-en-quatre-questions

Estimation, sans lien avec Awwwards. **Note du critique : auto-notation (`self`)** : cette session d'agent n'a pas d'outil Agent, donc pas de sous-agent neuf. Le juge n'a ni construit ce gabarit ni lu son code source, n'a ouvert ni DESIGN.md, ni JURY-1, ni REVISION-1, ni `calibration.md` avant d'avoir fixé ses notes. Il a noté uniquement sur les captures et les mesures. Pages vues : accueil, services, 404 (QA-jury2), réalisations et contact (captures ciblées), plus le parcours complet du bon rempli à la main dans Playwright. Date : 22/12/2026.

Preuves :
- QA : `.shots-entreprise-generale-d06-projet-en-quatre-questions-jury2/` (home, gabarits-item = `/services/`, 404) ;
- captures ciblées : `.shots-entreprise-generale-d06-projet-en-quatre-questions-jury2b/` (realisations, contact) ;
- parcours du bon : `/tmp/claude-0/s/467410499116/scratchpad/pw/` (`d-q1`, `d-q3`, `d-q5`, `d-q6`, `m-q1`), journaux `.logs/jury2-bon*.log` ;
- planche étalon : `/tmp/claude-0/s/467410499116/scratchpad/etalon.png`.

**L'idée telle que le critique la lit :** une entreprise générale qui remplace la page d'accueil par un bon de demande imprimé en quatre cases (travaux, commune, âge du logement, surface), et dont chaque page renvoie à une case de ce bon.

**Note du critique : 7,25** (0,4 × 7,0 Design + 0,3 × 7,5 Usabilité + 0,2 × 7,5 Créativité + 0,1 × 7,0 Contenu, sur l'échelle stricte du critique)
**Estimation jury : environ 8,4** (note du critique + 1,1, décalage mesuré sur deux sites seulement)
**Bande, d'après l'estimation :** fourchette Site of the Day (7,2 et plus). Le verdict se prend sur la note stricte du critique.

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | Points forts :<br>- `home/d-01-hero.png` : écran partagé net, avec les questions à gauche et le ticket ardoise à droite (perforation, encoches, curseur bloc). Trois voix typographiques tenues : grotesque étendue, mono, sans-serif.<br>- `d-q5.png` : la fiche remplie, en mono, avec un carré vert par case. C'est une vraie image de marque.<br>- Ligne de points du talon reprise entre toutes les sections (`home/d-03`, `gabarits-item/d-02`).<br>- Photos en cadres égaux (`home/d-03`, `realisations/d-01`).<br><br>Points faibles :<br>- Sous le hero, le site redevient une suite de listes à filets : `home/d-05`/`d-06` (méthode), `gabarits-item/d-02` (services) et `contact/d-03`.<br>- « Deux voies » (`home/d-03`) : deux cartes beiges génériques.<br>- Le titre de page « Préparez votre demande… » (`d-01`) est plus petit que la question : la hiérarchie s'inverse. |
| Usabilité (30 %) | 7,5 | Le parcours fonctionne de bout en bout :<br>- `d-q1` → `d-q3` → `d-q5` : réponse, puis la case se remplit, avec « Modifier » par ligne et « Question précédente ». À la fin : « Envoyer cette fiche ».<br>- Mobile : barre fixe « 1/4 remplies · Rénovation ▲ » (`m-q1.png`) et « Reprendre le bon » (`home/m-03`).<br>- Lien d'évitement visible (`home/k-01-focus.png`), 0 erreur console, CLS ≤ 0,002.<br><br>Points faibles :<br>- Navigation mobile coupée au bord, « L'entrepr… », et Contact hors champ sans indice de défilement (`home/m-01`, `realisations/m-01`, `contact/m-01`).<br>- Le téléphone du ticket ne réagit pas au survol : `home` `noHoverChange` h-03, `contact` h-04.<br>- Changements de couleur seuls sur l'étape « 1 », « Voir toutes les réalisations » et « Modifier les réponses ». |
| Créativité (20 %) | 7,5 | Le concept porte maintenant tout le site :<br>- « Case 1 · Travaux, réponse 1 sur 6 » sur chaque service (`gabarits-item/d-02`), avec le bouton « Remplir le bon avec ce type » qui se coche (h-01 rest/hover, vert).<br>- Chaque chantier a sa mini-fiche à quatre cases numérotées (`realisations/m-02`, `m-03`).<br>- La page contact reprend le ticket à côté du formulaire (`contact/d-02`).<br>- Le bloc « À vérifier à la visite » apparaît une fois la fiche remplie (`d-q5`).<br><br>Limite : ce bloc ne contient qu'une ligne, la TVA, alors que la promesse est que chaque case dise ce qui se vérifiera. La commune n'annonce rien sur le permis, et la surface n'annonce rien non plus. |
| Contenu (10 %) | 7,0 | Points forts :<br>- Textes précis et honnêtes. Page TVA avec renvois SPF Finances et SPW (`home/d-06`).<br>- Inscriptions BCE et accès à la profession, sourcés « KBO Public Search » (page entreprise, grep).<br>- Zone annoncée : Namur, Hainaut et Brabant wallon (entreprise et FAQ du contact).<br>- Légendes Avant / Pendant / Après (`realisations/m-03`).<br><br>Points faibles :<br>- Beaucoup d'étiquettes « d'exemple » : 12 sur l'accueil, 8 sur les réalisations, où titres, communes, années et surfaces sont tous à confirmer. L'ensemble paraît encore provisoire.<br>- Fiches chantier sans durée, contrainte ni budget en fourchette.<br>- « Remplir le bon » reste affiché dans « Deux voies » alors que la fiche est déjà remplie (`d-q6`). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7,5 | Audit : 0 FAIL ; 2 WARN (robots.txt et sitemap absents à la racine du serveur, mais présents dans le dossier du gabarit). La 404 sondée est celle de la racine `dist/`, pas celle du gabarit. |
| Animations/Transitions | 6,5 | Transitions de page présentes : volet ardoise puis découpe (`home/d-90-transition-a`→`c`, `gabarits-item/d-90-*`). La case se coche au survol (gabarits-item h-01). Mais le téléphone a `noHoverChange`, il y a 3 `colorOnly` sur l'accueil et `idleMotion: false`. Le mouvement du curseur et du remplissage n'est pas jugeable sur des images fixes. |
| Accessibilité | 8,0 | Pages du gabarit : 0 violation axe serious. Lien d'évitement en premier focus (k-01), focus visibles (k-03), 0 texte caché en mouvement réduit. La seule violation serious relevée (contraste 4,36:1) porte sur la 404 racine, hors gabarit. |
| WPO | 8,0 | LCP mobile throttlé : 1,18 s (accueil) et 2,18 s (services). CLS ≤ 0,002, pas de loader. Page la plus lourde : `/realisations/`, ~2,1 Mo, dont 2 Mo d'images (sous 3 Mo). |
| Responsive | 7,0 | Aucun débordement, 0 petite cible sur les pages du gabarit. Mise en page mobile composée : options en pleine largeur, barre fixe du bon. La nav se coupe en bord d'écran sans indice (`m-01`). |
| Markup/Métadonnées | 7,5 | Audit : 0 FAIL ; `og.jpg` et favicon présents dans le build ; `noindex` et mention « Maquette KYW » sur chaque page vue. |

## Lecture étalon : `proche`

Planche `/tmp/claude-0/s/467410499116/scratchpad/etalon.png` : `home/d-01-hero` et `d-q5` (fiche remplie) en face de `captures/cover/desktop-frame-4.png` et `desktop-haut.png` (cover.build, 7,8).

- **Composition** : même logique d'interface produit calme, avec un grand panneau sombre et une seule action par étape. Le bon de `d-q5` tient la comparaison avec le panneau « Introductory Call / Site Visit / … » de Cover. Il est même plus utile, puisqu'il affiche les réponses.
- **Typographie** : Cover respire davantage, avec un sérif de grande taille, des gris en dégradé de lecture et beaucoup de vide. Ici, trois voix sont bien tenues, mais le haut gauche est dense : surtitre mono, h1 de 24 px, puis la rangée de pastilles.
- **Soin du détail** : Cover arrondit et adoucit tout (cartes à grands rayons, ombres diffuses). Ici, les angles sont vifs et les cartes d'options en filet gris clair sont plus proches d'un formulaire standard (`d-01`, `d-q3`). Les photos du client restent des photos de chantier d'amateur, là où Cover montre des rendus éditoriaux.
- **Bilan** : le hero et la fiche remplie sont au niveau. Les sections du bas (« Deux voies », méthode, services) restent en dessous.

## Lecture métier

- **Parcours principal V2 (demande de devis qualifiée)** : trouvable en moins de 3 s et à 1 clic depuis chaque page.
  - Sur l'accueil, le premier écran est le formulaire.
  - « Le bon » est le premier lien de la nav, et « Demander un devis » figure dans le pied de page.
  - Chaque service a son bouton « Remplir le bon avec ce type ».
  - Les fiches chantier ont « Un projet comme celui-ci ».
  - Sur mobile, la barre fixe « Reprendre le bon » reste visible.
  - Contact : formulaire (nom, téléphone, échéance, message), avec le bon à côté et « Appeler ».
- **V5 (réalisations)** : fiches avec titre, type, commune, année, surface et photos légendées, filtrables par type. Pas de filtre par commune.
- **Contenus obligatoires** :
  - Services : 6 types.
  - Réalisations : présentes.
  - Méthode : 6 étapes, de la visite à la réception provisoire puis définitive, avec durées marquées « d'exemple ».
  - Demande de devis : étapes et téléphone. Aucun délai de réponse n'est inventé (la donnée client est absente).
  - Zone d'intervention : présente.
  - Garanties et conformité : BCE, TVA et accès à la profession, sourcés. L'assurance décennale n'est pas affirmée, ce qui est correct puisqu'elle n'est pas prouvée.
  - Aides et fiscalité : page TVA et permis, sans montant inventé, avec liens officiels.
- **Données d'exemple** : marquées là où elles s'affichent (« Étape d'exemple », « Durées d'exemple », « Titre, texte et données d'exemple » par chantier, chapeau des réalisations). Mention « Maquette KYW, certaines données sont illustratives » au pied de chaque page. Rien d'inventé sans marque n'a été relevé.

## Corrections, les plus rentables d'abord

1. **F2 · design** : `home/d-05`, `d-06`, `gabarits-item/d-02`, `contact/d-03`. Sous le hero, tout est en « titre puis liste à filets pointillés ».
   - Donner aux sections clés une composition tirée du ticket. « Ce qui se passe ensuite » peut devenir un talon détachable à 6 cases numérotées, sur fond ardoise ou papier, avec durées en mono.
   - Faire de « Deux voies » deux souches de ticket, au lieu de deux cartes beiges identiques.
   - C'est le seul levier qui fait passer le Design de 7 à 8.
2. **F2 · creativite** : `d-q5`. « À vérifier à la visite » ne liste que la TVA. Il faut que chaque case remplie ajoute sa ligne, comme le promet le concept :
   - commune : permis ou urbanisme à vérifier auprès du service communal ;
   - surface : visite et métré ;
   - travaux : corps de métier concernés.
   Le bloc se construirait ainsi au fil des réponses, et pas seulement à la fin.
3. **F2 · usabilite** : `home/m-01`, `realisations/m-01`, `contact/m-01`. La nav mobile coupe « L'entrepr… » et cache Contact sans indice. Ajouter un fondu ou une flèche en bout de rangée, ou bien raccourcir les libellés (« Bon », « Services », « Chantiers », « TVA », « Nous », « Contact ») pour que tout tienne à 390 px.
4. **F2 · contenu** : `realisations/m-02` et `m-03`. Les fiches chantier n'ont ni durée, ni contrainte résolue, ni budget en fourchette (même marqués d'exemple). Ajouter au moins « Durée » et « Contrainte », en une ligne chacune, sur le modèle des quatre cases numérotées.
5. **F3 · design** : `home/d-01`. Le h1 « Préparez votre demande de devis en quatre réponses » (~24 px) est plus petit que la question (~64 px). Assumer l'inversion en traitant le h1 comme un en-tête de formulaire mono en capitales, ou le grossir pour qu'il ne flotte pas entre le surtitre et les pastilles.
6. **F3 · technique** : `home` h-03 et `contact` h-04. Le téléphone du ticket a `noHoverChange`. Lui donner le trait qui se dessine de la nav. Par ailleurs, `colorOnly` sur l'étape « 1 » (h-01), « Voir toutes les réalisations » (h-06) et « Modifier les réponses » : ajouter un soulignement qui se dessine ou un remplissage.
7. **F3 · contenu** : `d-q6`. Une fois la fiche remplie, « Deux voies » affiche encore « Remplir le bon ». Passer à « Envoyer la fiche » quand le compteur vaut 4/4.
8. **F3 · usabilite** : `realisations/d-01`. Filtre par type seulement : ajouter un filtre par commune (fiche métier V5). Le bouton « Tous » n'a pas de survol (`noHoverChange` h-01).
9. **F3 · technique, hors gabarit** : la 404 servie à la racine de `dist/` dit « maquettes de sites de restaurants namurois » et échoue au contraste (4,36:1). À signaler à la session mère (paquet commun), pas au réviseur du gabarit.

## Mesures

- LCP mobile : 1,18 s (accueil), 2,18 s (services), 0,29 s (404). CLS mobile : ≤ 0,002. Pas de loader. FPS : 60 (headless).
- Axe : 0 violation serious sur les pages du gabarit, et 1 sur la 404 racine.
- Débordement : aucun.
- `noHoverChange` : accueil 1 (téléphone du ticket), réalisations 1 (« Tous »), contact 1 (téléphone).
- `colorOnly` : accueil 3, services 2, réalisations 2, contact 3.
- `idleMotion` : false.
- Audit : 0 FAIL, 2 WARN.
- Parcours du bon : 4/4 remplies sans erreur ; persistance du compteur (« 2/4 », « 4/4 »).

Non noté : ce que les images fixes ne montrent pas (rythme du curseur qui tape, sensation des transitions).

## Verdict : **A_REVISER**

- Note pondérée du critique : 7,25, sous le seuil de 8.
- Étalon : `proche`.
- Corrections : 0 F0, 0 F1, 4 F2, 5 F3.

Gain par rapport au jury 1 (6,85) : +0,4, porté par la créativité (le ticket sur toutes les pages) et le contenu. Pour la passe 3, traiter d'abord les points 1 à 3. Le point 1 est la condition pour atteindre 8.
