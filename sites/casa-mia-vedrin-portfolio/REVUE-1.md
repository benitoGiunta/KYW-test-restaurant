# Revue portfolio · Casa Mia (Vedrin) · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : pizzeria de village traitée en guinguette ludique, fond crème, corail et bleu-gris, pictos au trait (parasol, pizza, bouteille) qui flottent autour d'un titre serif « La pizza, en famille », et une « table » de photos inclinées à déplacer à la souris.

Scores /10
- Design 7 : hiérarchie claire et palette tenue (d-01-hero, m-01-hero) ; mais le héros desktop n'a aucune photo du lieu et seul le pied de page KYW rogne « À table ! » à moitié (d-07).
- Usabilité 8 : nav à 6 entrées, bouton Réserver constant, nav basse mobile, 0 cible < 24 px sur 5 pages x 3 largeurs (mesure maison), pas de piège clavier (QA-revue1).
- Créativité 8 : la table de photos manipulable (« Attrapez un tirage ») et le mot « Avis » flou puis net donnent une signature réelle ; la carte avec pastilles de prix (d-02 carte) est lisible.
- Contenu 6 : faits exacts (150 plats / 150 sans écart de prix ni de description, téléphone, adresse, horaires, Facebook, fiche Google) mais du jargon interne affiché au public (F1) et un bandeau incomplet (F2).
- Technique 8 : build OK 7 pages, 0 erreur console, 0 requête en échec, 0 violation axe sur accueil et carte, LCP mobile 2160 ms, CLS 0,006, 675 Ko, 0 débordement.

## Findings (par gravité)
Aucun F0. Conditions PUBLIABLE vérifiées : build OK, 0 erreur console, 0 lien mort, 0 fait faux, 0 invention non marquée, 0 débordement, 0 axe critique, mention + logo KYW + noindex présents.

### F1 majeur
- **C-1 · Jargon de production affiché aux clients** (`T-pertinence`). Phrases rédigées pour l'équipe, pas pour le public :
  - `src/pages/reservation.astro:11` : « Le dossier ne signale aucun outil de réservation en ligne : le plus simple est d'appeler la maison. » (+ étiquette « à confirmer »).
  - `src/pages/traiteur.astro:13` : « Le service traiteur est signalé sur la fiche la-carte.be ; carte, délais et tarifs ne sont pas documentés et sont à confirmer ».
  - `src/pages/sur-place.astro:31` : « Nombre de places, jours et horaires de la terrasse : non documentés, à confirmer avec le restaurant ».
  - Preuve : texte du dist des 3 pages (extraction HTML). Correction : réécrire côté client sans citer « dossier », « la-carte.be » ni « documentés » (ex. « Pour réserver, appelez le +32 81 21 50 22. », « Pour le traiteur, appelez la maison »). Garder la mention « illustratives » du pied de page et un `placeholder` discret là où une donnée est réellement incertaine ; ne pas expliquer la source.

### F2 mineur
- **C-2 · Bandeau haut et méta incomplets sur le vendredi midi.** `src/components/Marquee.astro:5` produit « Service du soir du mercredi au dimanche » ; la méta description de l'accueil (« Ouvert du mercredi au dimanche soir ») et le JSON-LD reprennent cette phrase, alors que `donnees.json` donne vendredi 12:00-13:30 en plus. Preuve : d-01-hero (bandeau), dist/index.html. Correction : « Du mercredi au dimanche soir, et le vendredi midi » (bandeau, description, JSON-LD `description`).
- **C-3 · Phrase répétée deux fois dans le DOM** (WARN audit, 7 pages) : le bandeau est dupliqué pour le défilement continu. Vérifier que la copie porte `aria-hidden="true"` (le texte « Horaires du jour Service du soir… » apparaît deux fois dans l'extraction) ; sinon lecteur d'écran lit tout deux fois.
- **C-4 · Contrastes jamais tranchés** : QA-revue1 indique 27 (accueil) et 17 (carte) contrastes « à vérifier » (texte sur fonds mouvants ou photos). Aucun n'a été mesuré. Correction : mesurer après 2 s de repos (axe `color-contrast` incomplete), surtout le slogan corail italique sur crème et les textes de la scène « table » sur fond bleu-gris.

### F3 finition
- **C-5 · « À table ! » rogné.** Le mot géant du pied de page est coupé de moitié par le bandeau KYW sur toutes les pages (d-07-scroll, capture mobile reservation/traiteur). Probablement voulu (révélation au défilement) mais, en bas de page, il ne se révèle jamais. Remonter le bandeau ou ajouter du `padding-bottom` pour montrer le mot en entier.
- **C-6 · Section Avis, composition.** À mi-défilement (d-05-scroll), les quatre cartes inclinées recouvrent « AVIS » et laissent la moitié droite vide ; sur mobile les cartes passent sous la nav basse (m-04). Quatre cartes à 5 étoiles identiques = motif « témoignages » générique ; elles sont bien étiquetées « Exemple d'avis » (pas une invention non marquée), mais les 5 étoiles ajoutent une note fictive : retirer les étoiles ou garder une seule carte.
- **C-7 · Typographie française.** 0 espace insécable (U+00A0) dans index.html : 14 occurrences de « mot : mot » et « 10 octobre 2023 : prix » en espace simple, risque de deux-points ou € en début de ligne à 390 px ; apostrophes mêlées droite et courbe (« Ce qu'on » mais « Plateaux d’antipasti », « d’accord ») : unifier en ’.
- **C-8 · Héros desktop sans photo.** Le premier écran n'a que des pictos ; la seule photo de salle n'arrive qu'à l'écran suivant (m-01 mobile idem). Les photos du four et des plats sont les vraies preuves de la maison : en glisser une dans le héros ou le bandeau.

### Écartés (faux positifs, voir leçons)
- `skipLinkFirst: false` : le 1er arrêt est « Aller au contenu ».
- « 404 : 1 violation axe 4,36:1 et cible 128x20 » : la sonde a touché la 404 racine générique de `dist/404.html` (« Page introuvable · KYW », hors site, produite par `scripts/index.mjs`). La 404 du site (`/casa-mia-vedrin/portfolio/404.html`) est designée, titre « Page introuvable | Casa Mia », noindex, 0 cible < 24 px, 0 débordement à 1440/390/320 (mesure maison). Axe non relancé sur cette page.
- WARN robots.txt et sitemap : présents dans `dist/casa-mia-vedrin/portfolio/` (robots.txt, sitemap-index.xml), faux positif sous `base`.
- Traiteur « plateaux d'antipasti et charcuteries » et « deux salles » : ancrés dans `photos/index.json` (sujet « service traiteur ») et le dossier (salle sombre, salle à nappes vichy), pas des inventions.

## Preuves de contrôle (cette passe)
- dist (16:05) antérieur aux captures (16:08, planche 16:13) : captures réutilisées ; `src/styles/tokens.css` (16:03) et `index.astro` (16:04) antérieurs au dist.
- Carte : 150 plats comparés à `donnees.json` par script (nom, description, prix) : 0 écart ; les 3 notes de catégorie correspondent.
- 7 pages dist : 0 lien interne mort (href/src résolus sur dist), 0 `img` sans alt, `lang="fr"`, un seul h1, `noindex, nofollow` partout (conforme au prompt de production), mention KYW sur chaque page, JSON-LD `Restaurant` avec adresse, géo et horaires, og:image présent, favicon.
- Liens externes : Facebook `1492433131067959` et `g.page/pizzeria-casa-mia-vedrin` identiques au dossier ; `tel:+3281215022` correct ; aucun e-mail affiché (voulu : adresse de société à confirmer).
- Mesure maison (histoire, sur-place, traiteur, reservation, 404.html x 1440/390/320 après molette) : scrollWidth = largeur, 0 élément hors fenêtre, 0 cible < 24 px, 1 h1, console et réponses 0 erreur.

## Ce qui est bien (à ne pas casser)
1. La table de photos manipulable avec légendes issues des `sujet` du dossier (alts fidèles) : signature propre à Casa Mia.
2. Carte complète et exacte (150 lignes, pastilles de prix, note honnête « carte du 10 octobre 2023 : à confirmer »).
3. Mobile pensé (nav basse, boutons pleine largeur, titre recomposé sur 2 lignes, 0 débordement jusqu'à 320 px) et performances (LCP mobile 2,2 s, CLS 0,006).
