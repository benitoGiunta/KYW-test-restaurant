# Revue portfolio · Terra Law · passe 1

Verdict : **A_CORRIGER** (F0 : 0, F1 : 3, F2 : 2, F3 : 5)

Lecture en une ligne de l'idée du site (avant DESIGN.md) : une roue des 48 sujets publiés par le cabinet ; on la tourne jusqu'à son problème et la carte donne les avocats de la matière avec leur numéro direct.

## Scores /10

- Design : 7,5. Aplat par famille, serif slab et roue lisibles à 1440x900 (`d-01-hero`) ; moitié haute gauche vide au premier sujet et portraits flottants dans les cartes.
- Usabilité : 7. Adresse et trois mobiles au premier écran de 320 à 1366 px ; la roue de bureau gêne sur tablette et en paysage (F1-2).
- Créativité : 7,5. La signature (roue à inertie, carrousel à crans au téléphone, `?sujet=` depuis les fiches matière) n'est pas un gabarit interchangeable.
- Contenu : 8. 40 couples avocat ↔ matière conformes à `donnees.json`, aucun chiffre ni promesse ; un classement faux (F1-1) et trois matières absentes du parcours (F2-2).
- Technique : 8,5. axe complet à 0 sur 14 pages x 1440, 390 et 320 px, 0 erreur console, 0 débordement, 0 lien interne mort, LCP mobile 1,05 à 1,10 s, CLS ≤ 0,003.

## Contrôles de déontologie et de faits

- Grep du § 9 : seules occurrences « Construction : expertise » (intitulé de matière publié) et « %20 » de l'URL de la carte : faux positifs.
- Contrôle métier (`.logs/terra-law-portfolio-revue1-metier.log`) : les lignes « §9 » sont ces mêmes « expertise », jugées conformes ; aucune ligne ALERTE ; liens avocats.be en 200 ; 0 police tierce.
- Couples (script sur le `dist/`) : 12 matières, 40 couples, 0 écart. Julien Bouillard ↔ Droit locatif repose sur sa bio (« contentieux locatif », « baux »), pas sur son bloc de matières : admis.
- Tarifs : aucun montant publié par le cabinet ni sur le site ; aide juridique limitée aux six avocats que l'annuaire indique.
- Mentions contre § 7 (script + capture) : tous les éléments présents (dénomination, adresse, BCE des 4 structures, TVA, 8 avocats et barreau, `tel:` et `mailto:`, Ordre, code, vie privée ; aucun stockage navigateur).
- Formulaire : mise en garde au-dessus du bouton, `method="dialog"`, bouton désactivé sans JS, rien ne part JS coupé (testé).
- Photos : portraits et réunion du cabinet, aucune personne nommée hors portraits ; pied KYW et `noindex` présents.

## Findings

### F1-1 · Droit des assurances rangé sous « Construction et immobilier »
- Où : `src/data/cabinet.json:563` (`"famille": "bati"`, et le script qui le génère s'il existe).
- Preuve : `/matieres/droit-des-assurances/` affiche « Matières · Construction et immobilier » ; la roue (48/48) et le panneau donnent « Droit des assurances · Construction et immobilier », aplat paille ; accueil et `/matieres/` le listent dans cette famille. La seule source qui décrit la matière (fiche de Loïc Anciaux) parle de circulation routière, tribunal de police et indemnisation d'accident : rien de la construction.
- Correction : sortir la matière de cette famille (quatrième groupe « Autres matières » ou « Assurances et personnes », avec F2-2), sans la rattacher à la construction.

### F1-2 · La roue de bureau est servie aux tablettes et aux téléphones en paysage
- Où : `src/components/Roue.astro:70` (`max-width: 800px`) et `:241` (Draggable `type: 'y'`), `src/styles/base.css:59`, `:73`, `:118`, `:255`.
- Preuve 1 (geste tactile CDP) : à 844x390, 834x1112 et 1024x700 en contexte tactile, un glissement vertical sur la roue (38 % de la largeur) laisse `scrollY` inchangé (453, 293, 278) et fait passer le compteur de 1 à 3 ou 4 ; à 844x390 la roue occupe toute la hauteur utile.
- Preuve 2 (premier écran) : à 900x700 et 820x700 le sujet choisi est coupé ou sous la ligne de flottaison (cran à y 670-757 pour 700 de haut), les boutons Précédent et Suivant sont à y 911-965 ; à 844x390 le cran est à y 687 pour 390. Les boutons de famille passent sur deux lignes.
- Correction : basculer sur la liste horizontale à crans pour `(max-width: 1023px)` et `(pointer: coarse)` ou `(max-height: 560px)`, avec la même condition en CSS et en JS ; revérifier à 844x390, 834x1112, 900x700 et 1024x700.

### F1-3 · « Chaque titre ouvre l'article sur terra.law. »
- Où : `src/pages/actualites.astro:7`.
- Preuve : phrase visible en chapô de `/actualites/`. Le site parle à la voix de Terra Law et renvoie à « terra.law » comme à un autre site, c'est-à-dire au site actuel (déontologie § 1 v2, limite de la note de travail ; non signalé par le contrôle métier).
- Correction : supprimer le chapô ou écrire « Urbanisme, voiries, marchés publics : les articles du cabinet. » Les liens restent.

### F2-1 · Focus clavier masqué sous la barre fixe et sous l'en-tête
- Où : `src/styles/engine.css:6` (aucun `scroll-padding`).
- Preuve (`elementFromPoint` pendant Tab) : à 390x844, « Julien Bouillard » et « Louise Kramski » du panneau d'accueil à y 822 sous la barre Appeler / Écrire (haut 777) ; sur `/matieres/urbanisme/`, « 0473 76 42 05 » à y 788 ; à 1440, en Maj+Tab, « 0496 80 50 02 » à y 48 sous l'en-tête.
- Correction : `html { scroll-padding-top: <hauteur en-tête + marge>; }` et, sous 800 px, `scroll-padding-bottom: <hauteur barre + marge>`.

### F2-2 · Circulation routière, droit social et droit des étrangers introuvables par le parcours « matière »
- Où : `src/data/cabinet.json` (matières), `src/pages/contact.astro:28`, `src/pages/matieres/index.astro:7`, `src/pages/matieres/[id].astro`.
- Preuve : les trois matières figurent dans `donnees.json` (Loïc Anciaux de Faveaux) et sur sa fiche et `/avocats/` en texte simple, mais pas dans la roue, `/matieres/` ni la liste « Matière » du formulaire. La page `/matieres/droit-des-assurances/` se réduit à une carte d'avocat (capture pleine page 1440).
- Correction : ajouter les trois matières (au moins à `/matieres/` et au formulaire, dans le groupe créé en F1-1), et reprendre sur la page assurances la phrase de la fiche (« défense devant le tribunal de police, indemnisation du dommage consécutif à un accident »), en intitulé nominal, sans question à la victime.

### F3-1 · Roue au premier écran : voisins tronqués et moitié haute vide
- `src/styles/base.css:77` ; `d-01-hero` à 1440 : « … devant le Con… » (texte de 975 à 1059 px pour 853 de boîte) et rien au-dessus du premier sujet. Piste : voisins sur deux lignes, ou roue qui boucle ou démarre plus bas dans la liste.

### F3-2 · Portraits des cartes avocat alignés à gauche dans une carte bien plus large
- `src/styles/base.css:174` (`max-width: 16rem`) ; à 1440, `/avocats/` et les pages matière laissent environ un tiers de chaque carte vide à droite du portrait. Retirer la limite ou passer la carte en portrait à côté du texte.

### F3-3 · Crans mobiles en grandes cartes blanches presque vides
- `src/styles/base.css:128` ; à 390 px, « Bail… » ou « Droit des assurances » tient sur une ligne en haut d'une carte étirée à la hauteur du plus long sujet (`terra-law-portfolio-roue-fin-390`, `m-01-hero`). Centrer le texte verticalement (`align-content: center`).

### F3-4 · Mentions : « Société de Gautier Beaujean » sans dénomination
- `src/data/site.ts:32`. Reprendre la dénomination publiée à la BCE pour 0766.942.574 (et la noter dans `donnees.json`), sinon écrire « Gautier Beaujean : BCE … ».

### F3-5 · Deux fautes de ponctuation dans les publications
- Fiche Beaujean : « « stop béton« , » (guillemet fermant à l'envers) ; fiche Baudoin : « Justice ? » , avec » (espace avant la virgule). Fautes du site source, corrigeables sans toucher aux titres.

## Ce qui est bien (à ne pas casser)

1. La roue relie chaque sujet publié à des avocats nommés et à leur mobile ; clavier (flèches, Fin), boutons, familles, glisser à la souris et `?sujet=` fonctionnent, et la molette verticale fait bien défiler la page au bureau.
2. Fidélité aux sources : matières, bios sans « spécialisé », « matières préférentielles » retiré pour Gattucci, aucune note de provenance visible ailleurs qu'en F1-3, Mentions complètes.
3. Robustesse : replis sans JS et mouvement réduit lisibles, ancres `#numeros`, `#ecrire` et `#public` justes après navigation (haut à 96 px), menu mobile fonctionnel, formulaire filtré par matière.

## Méthode

Captures et audit de l'agent captures (`QA-revue1.md`) ; en plus, mesures ciblées sur le `dist/` servi sur le port 5820 (axe complet, débordement, premier écran à 11 tailles, roue, gestes tactiles, focus, formulaire avec et sans JS), scripts dans le scratchpad préfixés `terra-law-portfolio-`. Hors périmètre : le pied KYW partagé reste à 12 px et sa cible « Réalisé par » à 24 px.
