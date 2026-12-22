# Jury 1 : entreprise-generale-d04-registre-des-chantiers

Direction `d04-registre-des-chantiers`, passe 1, seuil 8. Le 22/12/2026.
Estimation, sans lien avec Awwwards. **Auto-notation (`self`)** : cette session n'a pas d'outil Agent, aucun critique
neuf n'a donc pu être lancé (leçon commune). La note a été donnée sous le brief du critique, sur les preuves seulement :
le code source, DESIGN.md et les jurys précédents n'ont pas été lus.

Preuves : `.shots-entreprise-generale-d04-registre-des-chantiers-jury1/` (home, services, 404 : d-, m-, h-, k-, r-,
transitions d-90..92, report.json) et l'audit `.logs/entreprise-generale-d04-registre-des-chantiers-jury1-audit.log`.
Captures ajoutées, prises sur le même build (dist/ identique à dist/gabarits/…, serveur 4507 arrêté) dans le
scratchpad `d04-jury1-*` : fiche `realisations/maison-brique-baie-cintree/` (d0 à d5, mobile, mobile après défilement),
`entreprise/`, `devis/`, `404.html` (bureau et mobile), survol d'une ligne puis clic (`home-hover`, `home-clic-250`,
`home-clic-fin`). La « 404 » de QA-jury1 (`/__shoot-missing-page…`, h1 « Page introuvable ») est la réponse brute du
serveur et non la 404 du gabarit (« Ligne vide ») : sa violation de contraste et sa petite cible ne comptent pas ici.

## Score card

**L'idée, telle que le critique la lit :** l'accueil est un registre en tableau de sept chantiers ; une ligne survolée
s'éclaire et montre sa photo, cliquée elle se change en fiche.

**Note pondérée du critique : 6,7** (0,4 × 6,5 + 0,3 × 7,0 + 0,2 × 6,5 + 0,1 × 6,5 = 6,65, barème strict)
**Estimation jury : environ 7,8** (critique + 1,1, décalage de `calibration.md`)
**Bande, d'après l'estimation :** fourchette Site of the Day (7,2 et plus), à prendre avec prudence : le décalage n'est
mesuré que sur des lauréats.

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 6,5 | `home/d-01-hero` : système net, grotesque unique, filets fins, colonnes alignées au cordeau, un seul accent (bleu du n° actif) ; mais le premier écran est un tableau sans image ni affiche, et le « Type » n'est qu'à ~36 px. `home/d-02-scroll` et `d04-jury1-home-hover` : la vignette de survol (~430 × 320 px) tombe au milieu de la ligne, les colonnes « Ce qu'on voit » et « Métiers » la traversent sur des pavés blancs, collision qui fait accident. Détail soigné : 404 « Ligne vide / N° · · Réalisation introuvable » (`d04-jury1-p404-d0`), pied de page, filets. Fiche (`item-d1` à `d5`) : une seule colonne de photos centrée, toutes de même largeur, grands blancs, photos molles à 990 px. |
| Usabilité (30 %) | 7,0 | Orientation immédiate : « Devis » noir en haut à droite sur toutes les pages, « Registre / Services / Entreprise » (d-01). Mobile composé (`home/m-01..m-04` : cartes photo + barre « Trier par » fixe en bas). Pas de préchargeur, `scrollFps` 59, focus visible sur 12 arrêts, lien d'évitement en premier arrêt (`keyboard.stops[0]` « Aller au contenu »), réduction du mouvement complète (`r-01`, `reduced.hiddenText` 0). Retenu : `hover.noHoverChange` = bouton de tri « Numéro » et lien « Registre », liens de nav et téléphone en `colorOnly` ; zones d'intervention et engagements soulignés comme des liens mais simples `<li>`. |
| Créativité (20 %) | 6,5 | Une idée propre au métier (le registre de chantier comme accueil, tri par numéro, type, phase), portée jusqu'à la morphose ligne → fiche (`home-clic-250` : le titre glisse, la photo grandit vers sa place de fiche). Mais la liste à vignette de survol est un motif courant de la saison, et l'idée s'arrête à l'accueil : fiche, services et entreprise sont des pages de tableau génériques. |
| Contenu (10 %) | 6,5 | Copie honnête et précise (légendes lues sur les photos, BCE et accès à la profession sourcés « KBO Public Search », étapes marquées « exemple »). Mais fiches minces : ni commune, ni année, ni surface, ni avant/après lisible ; un seul paragraphe par chantier. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7,5 | un h1 par page (home « 7 réalisations », fiche, « Services », « L'entreprise », « Devis », « Ligne vide »), titres uniques ; audit 0 FAIL ; WARN robots/sitemap = faux positif sous `base` ; noindex voulu |
| Animations/Transitions | 6 | morphose ligne → fiche réelle ; mais `d-90-transition-a` (clic sur « Services » depuis l'accueil) montre le registre à demi effacé avec un bandeau de photo coupé : la transition de ligne s'applique aussi à une navigation qui ne la concerne pas ; survols de nav en couleur seule |
| Accessibilité | 7,5 | axe 0 violation sur home et services, 1 contraste à revoir (services) ; focus visible partout ; lien d'évitement premier ; rien ne bouge en mouvement réduit |
| WPO | 8 | LCP mobile throttlé 1 064 ms, CLS 0, pas de loader, 59 fps, JS ~212 Ko non compressé, page la plus lourde ~938 Ko |
| Responsive | 7,5 | aucun débordement (390 et 1440, toutes pages), 0 petite cible sur les pages du gabarit, mobile recomposé en cartes ; fiche mobile correcte après défilement (images en chargement différé) |
| Markup/Méta | 7,5 | og:image, favicon, viewport, alt issus des sujets de photos ; « Choose Files / No file chosen » natif en anglais dans les formulaires |

Mesuré : LCP mobile 1,06 s (home), 1,05 s (services) ; CLS 0 ; loader aucun ; FPS 59 ; axe serious 0 sur les pages du
gabarit ; débordement aucun ; `noHoverChange` 2 (home) ; `colorOnly` 4 (home), 5 (services) ; mouvement au repos non ;
audit 0 FAIL, 3 WARN. Non noté : la sensation du mouvement.

## Lecture étalon

Planche à deux : `home/d-02-scroll.png` et `d04-jury1-home-hover.png` (frame la plus forte du gabarit : ligne active,
photo au survol) contre `data/portfolio-entreprise-generale/captures/builtenvirons/desktop-frame-4.png`.

**Verdict : `en_dessous`.**
- Composition : l'étalon pose une grande photo franche à gauche et une liste en capitales grasses de ~60 px, ferrée à
  droite, qui la chevauche d'un seul bloc. Le gabarit pose une vignette de ~430 px au milieu d'un tableau de six
  colonnes ; texte et image se coupent sur des pavés blancs, sans direction de lecture. L'image n'est pas « franche ».
- Typographie : l'étalon fait de la liste une image (display condensée, interlignage serré, une couleur pleine) ; le
  gabarit garde une grotesque de texte à ~36 px, de même valeur que le reste de la page. « Grands caractères » : non.
- Soin du détail : à égalité ou mieux sur l'alignement (colonnes au cordeau, une seule entrée active, les autres
  grisées, comme demandé) et sur les pages secondaires (404, pied, filets).

## Lecture métier

- **Parcours principal V5 (réalisations puis contact)** : trouvable en moins de 3 s (l'accueil est la liste, h1
  « 7 réalisations ») ; à 1 clic de chaque page par « Registre » ; chaque fiche finit par « Demander un devis pour un
  projet comparable » et « Réalisation suivante ». V2 (devis) : bouton « Devis » dans l'en-tête de toutes les pages,
  formulaire qualifiant (type, commune, surface, budget, échéance, projet, photos ou plans, nom, téléphone) et appel
  direct. Conforme.
- **Contenus obligatoires** : services (2+ blocs avec prestations et lignes du registre liées), réalisations (7
  fiches, champs absents passés à rien plutôt qu'inventés), méthode (5 étapes), demande de devis, zone d'intervention
  (Malonne, provinces de Namur, Hainaut, Brabant wallon), garanties (BCE, accès à la profession, sourcés) : tous
  présents. Pas de filtre par commune (aucune commune dans les données : normal) ; durées de méthode absentes (null).
- **Marquage des données d'exemple** : astérisque + note « Titre, texte, métiers et phase sont lus sur les photos :
  exemple à confirmer » sur l'accueil (bureau et mobile) et sur la fiche ; étapes illustratives marquées « exemple ».
  Écart : les mêmes titres s'affichent **sans astérisque** sur `services/` (« Au registre » : « Annexe en brique
  foncée », « Maison en brique à grande baie cintrée »…) et dans « Réalisation suivante, n° 04 » des fiches.
  Faits vérifiés dans `client/donnees.json` : 2010, 25 ans, bachelier, équipe, horaires 08:00-19:00, adresse, BCE,
  engagements, légendes des photos.

## Corrections, les plus rentables d'abord

1. **F1 · design** (`home/d-02-scroll`, `d04-jury1-home-hover`) : la photo de survol est petite et traversée par les
   colonnes de texte sur pavés blancs. Donner à l'image une place franche qui ne coupe pas le texte : grande (≥ 40 % de
   la largeur), dans une zone réservée (à droite, sur les colonnes « Métiers / Phases » qui s'effacent pendant le
   survol) ou derrière la liste avec les autres lignes grisées, sans pavé blanc. C'est le point qui sépare le gabarit
   de l'étalon.
2. **F1 · design** (`home/d-01-hero`) : passer la colonne « Type » en vrai display (6 à 8 vw, interlignage serré)
   et alléger les colonnes secondaires (corps plus petit, gris) pour que la liste soit l'image du premier écran ;
   envisager une ligne active par défaut avec sa photo au chargement, pour que la frame d'arrivée tienne seule.
3. **F2 · design** (fiche, `item-d1` à `d5`) : la galerie est une colonne unique de photos égales, centrée, avec de
   grands blancs ; les photos paraissent molles à 990 px. La mettre en registre : photos numérotées avec leur phase
   (gros œuvre / finitions), rythme varié (pleine largeur, paires côte à côte, avant/après accolés), largeur d'affichage
   bornée à la netteté réelle des sources.
4. **F2 · technique** (`home/d-90-transition-a`) : la morphose de ligne se déclenche aussi en allant vers
   « Services » ; le registre s'y affiche à moitié effacé avec un bandeau de photo coupé. Ne nommer les éléments de
   transition que pour la ligne cliquée vers sa fiche ; transition simple et continue pour la navigation générale.
5. **F2 · usabilite** (`home/h-01`, `h-06`, `report.hover`) : le bouton de tri « Numéro » et le lien « Registre » ne
   réagissent pas au survol, les liens de nav et le téléphone ne changent que de couleur. Un même geste pour tous les
   liens primaires (le trait du lien actif qui se dessine, par exemple).
6. **F2 · contenu** (`services/`, pied des fiches « Réalisation suivante ») : ajouter l'astérisque aux titres de
   réalisation affichés hors du registre, comme sur l'accueil et la fiche.
7. **F3 · design** (`devis/`, `home/d-06-scroll`) : champ fichier natif « Choose Files / No file chosen » en anglais ;
   le styler dans la voix du site avec un libellé français.
8. **F3 · usabilite** (`home/d-04-scroll`, `entreprise-d1`, `entreprise-d2`) : communes et engagements soulignés comme
   des liens alors que ce sont des `<li>` ; retirer le soulignement ou en faire des étiquettes non soulignées.
9. **F3 · contenu** (audit, `services/`) : « Annexe bardée de bois et terrasse » répété 3 fois sur la page ; varier
   ou regrouper les renvois.

Aucun F0 : rien de faux ou d'inventé non marqué trouvé, aucune page cassée.

## Verdict

**A_REVISER.** Note pondérée du critique 6,7 sous le seuil 8 ; étalon `en_dessous` ; 2 F1 (design). 0 F0.
