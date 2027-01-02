# Revue raw-skills · La Piste Mettet (Diabolo Events) · passe 1

Verdict : **A_CORRIGER** (F0 : 0 · F1 : 3 · F2 : 10 · F3 : 5)

Lecture en une ligne de l'idée du site : un programme de course pour une soirée raclette en équipes, au circuit de Mettet (encre, crème, fromage, damier, coulée, grille de départ).

Base de la revue : captures de `QA-revue1.md` (accueil, carte, 404 serveur) et captures ciblées des 5 pages à 1440 et 390 en reduced-motion (Grand Prix, Infos et `404.html` n'étaient pas capturés). Mesures : 0 erreur, 0 débordement, 0 lien interne mort (200 sur les 5 pages), `noindex`, mention et logo KYW présents. Build exit 0 (QA). Les URL externes n'ont pas été appelées.

## Scores /10

- **Design : 7.** Système cohérent et propre au lieu, tenu sur 5 pages ; OG et ordre des formules à reprendre.
- **Usabilité : 6.** Prix lisibles, mais l'ancre des virages tombe à côté et l'en-tête mobile prend 116 px (plus de 170 px avec les virages).
- **Créativité : 7.** Coulée, grille de départ et meule d'ouverture ; le concept du classement n'est pas raconté.
- **Contenu : 5.** Carte complète et exacte sur les prix, mais « à volonté » sans condition, privatisation absente, règlement vidé.
- **Technique : 8.** CLS 0, LCP mobile 976 ms, page la plus lourde environ 409 Ko, axe 0 sur les pages du site.

## Findings

### F1 (majeurs)

**F1-1 · T-faux : « fromage à volonté » présenté sans condition.**
`src/pages/index.astro:23` (« chaque table court en écurie : fromage à volonté, charcuteries, grenailles »), `index.astro:15` (meta « Raclette à volonté en écurie »), `src/pages/grand-prix/index.astro:10` (« Raclez : Raclette à volonté (Jura, Morbier, fumé)… »).
Preuve : `site-actuel/infos.json`, « ESSAIS LIBRES : la carte, ouverte à toutes les tables. Les formules écurie s'ouvrent à partir de 4 pilotes, avec la raclette à volonté » ; suppléments payants « rab de fromage 8 € ». Une table de 2 (inscription possible dès 2) attend du fromage illimité avec une Chicane à 25 €.
Correction : « à volonté dans les formules écurie, dès 4 pilotes » sur les trois textes.

**F1-2 · Privatisation absente, devis sans lien.**
`index.astro:81` (« Pour une entreprise, un devis sur demande en ligne ») et `src/pages/infos/index.astro:69` n'ont aucun lien vers le devis ; le seul bouton va à `#inscription`. « 30 à 75 personnes » et « y compris hors jours d'ouverture » ne figurent sur aucune page (texte visible des 5 pages vérifié).
Preuve : dossier, « Matière à site » 9 ; `site-actuel/pages/entreprises/infos.json`.
Correction : bloc Entreprises (30 à 75 personnes, hors jours d'ouverture, devis) avec un bouton « Demander un devis » vers `https://lapiste-bistro.be/entreprises/`.

**F1-3 · Le règlement du Grand Prix est vide.**
`grand-prix/index.astro:8-12` : les trois tours redisent « écurie, table, classement » (« Visez le podium : Le Grand Prix de la Raclette : classement des tables en écuries »). On ne sait ni qui classe ni sur quoi.
Preuve : site actuel, commissaires de piste à chaque table, critères « la façon de racler », « la bonne humeur », « le nom d'écurie », et « chaque soir, une écurie monte sur la 1re marche ».
Correction : trois tours sur ces faits (ajouter ces données à `donnees.json` avec leur source).

### F2 (mineurs)

**F2-1 · Ordre des formules inversé.** `index.astro:64`, `carte/index.astro:31` : « P1 » désigne La Grande Tablée (44 €) et « P3 » Le Podium (95 €). Le client fait l'inverse (POLE POSITION = Le Podium, P2 Grand Prix, P3 Grande Tablée). Correction : reprendre son ordre ou retirer les « P ».

**F2-2 · Suppléments et mentions de carte manquants.** La carte n'affiche pas « rab de grenailles 5 € · fromage 8 € · charcuteries 9 € », ni « allergènes : informations sur demande », ni « Prix TVAC » (tous dans `site-actuel/infos.json`, absents de `donnees.json`). Correction : les transcrire et les afficher sous la carte.

**F2-3 · L'ancre des virages tombe trop haut (double décalage).** `mouvement.css:10-11` (`scroll-padding-top` 150/184 px) s'ajoute à `carte/index.astro:97` (`scroll-margin-top: 150px`). Mesure sur `carte/#virage-2` : haut de section à 334 px (390) et 300 px (1440), barre des virages finissant à 184 et 146 px. Sur mobile on arrive sur le « Concerto pour pilotes » puis la photo : aucun des trois prix Chicane n'est à l'écran, alors que les liens de l'accueil mènent là. Correction : retirer `scroll-margin-top`.

**F2-4 · Texte superposé pendant la transition de page.** Capture `.shots-diabolo-events-raw-skills-revue1/diabolo-events-item/d-90-transition-a.png` (carte vers accueil) : « au circuit de Mettet » par-dessus le chapeau et « Dès 4 pilotes », le titre de l'accueil en transparence sur la carte. `CONTROLE.md` R10 annonce le contraire. `mouvement.css:93-102`. Correction : retirer le groupe `titre` partagé ou masquer l'ancien titre sans fondu.

**F2-5 · En-tête mobile trop haut.** 116 px collants (logo sur une ligne, navigation sur une autre), plus la barre des virages sur la carte : environ 170 px sur 844 (`diabolo-events-item/m-02-scroll.png`). Correction : une ligne (logo, « Réserver », menu) d'environ 64 px.

**F2-6 · Plan du circuit inventé.** `infos/index.astro:48-49` : tracé fermé de fantaisie avec « La tour » à l'intérieur de la piste, présenté comme « plan du circuit », sans mention illustrative (capture Infos, section Accès). Correction : le retirer, ou le légender « schéma illustratif » sans titre de plan.

**F2-7 · Note Google en JSON-LD, invisible et non vérifiée.** `src/layouts/Base.astro:20` publie `aggregateRating` 4,6 sur 10 avis sur les 5 pages ; `donnees.json` la dit relevée via Rankeat, pas sur Google, et aucune page ne l'affiche. Correction : supprimer `aggregateRating`.

**F2-8 · Texte de dossier recopié pour le client final.** `grand-prix/index.astro:20` (« Un restaurant éphémère d'hiver à thème course automobile » = champ `positionnement`) et `:56-58` (« De Diabolo Events à La Piste… Aujourd'hui, son enseigne est La Piste » : historique de société issu de la recherche BCE). Correction : un chapeau en voix du lieu ; retirer la section société (ou la réduire à une ligne au pied).

**F2-9 · Images OG.** `dist/diabolo-events/raw-skills/og/carte.jpg` : « VIRAGE PAR VIRAGE » touche la photo ; `og/accueil.jpg` et `carte.jpg` sont composées en DejaVu, hors typographie du site. Correction : régénérer avec Big Shoulders et une marge avant la photo.

**F2-10 · Accroche du client absente.** « À table. Prêts. Raclez. » est exportée (`src/data.js:14`) mais n'apparaît sur aucune page. Correction : la placer à l'ouverture de l'accueil ou du Grand Prix.

### F3 (finitions)

- **F3-1** Apostrophes mêlées : droites sur la carte (« L'Échappée », « D'Arrivée », « à l'huile »), courbes ailleurs (« L’écurie »). Normaliser en « ’ » dans `data.js`.
- **F3-2** `infos/index.astro:29` : « P1 Lundi … P7 Dimanche » sont des numéros décoratifs sans sens. Les retirer.
- **F3-3** Infos à 1440 : « 2e / étage » coupé en fin de ligne. Mettre une espace insécable partout (« 2e étage »).
- **F3-4** Accueil à 390 (`home/m-01-hero.png`) : le sur-titre chevauche le bas de la photo et laisse « éphémère » seul sur la seconde ligne. Le raccourcir ou le descendre.
- **F3-5** Accueil à 390 : les trois lignes Jura, Morbier, Fumé sont des liens sans aucun signe au repos. Ajouter la flèche visible au tactile.

## Écartés (faux positifs)

- Violation axe et cible 128 × 20 du « 404 » : page brute de `serve.mjs`, pas `404.html`.
- WARN tirets : noms réels des plats. WARN robots et sitemap : effet du chemin de base (`sitemap-index.xml` présent).

## Ce qui est bien (à garder)

1. Carte complète, prix conformes à `donnees.json` (« 19,50 € »), familles nommées comme chez le client et index de virages collant.
2. Identité propre au lieu (damier, coulée de raclette, quart de meule, grille de départ), tenue jusqu'à la 404 « Sortie de piste » ; aucun bloc générique.
3. Socle solide : contenu entièrement peint en reduced-motion, aucun débordement à 390 et 1440, horaires et saison affichés clairement dès le premier écran.
