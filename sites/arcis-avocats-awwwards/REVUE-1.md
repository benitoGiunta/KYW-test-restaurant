# Revue awwwards · Arcis Avocats · passe 1

Verdict : A_CORRIGER (0 F0, 1 F1, 4 F2, 7 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : deux avocates « au pied de la citadelle », les matières posées en pierres et éclairées selon l'avocate choisie.

Scores /10 :
- Design 7 : système clair et tenu (pierres, filets, deux polices) sur `cabinet-1440` et `mur-cd` ; titre cassé en quatre lignes à 900 px.
- Usabilité 7 : filtre, ancres, menu, clavier et formulaire vérifiés par clics réels ; le retour arrière perd la position.
- Créativité 6 : le mur filtrable est propre à ce cabinet ; les autres pages sont sages.
- Contenu 7 : faits tous rattachés à la source ; « trois assises » prête à confusion et un chapeau promet plus que la page.
- Technique 8 : axe 0 (6 pages, 390 et 1440), 0 erreur console, 0 débordement de page (10 largeurs), 194 liens internes sans casse, polices locales.

## Contrôles de déontologie et de faits (passe 1)

- Contrôle métier : aucune ligne ALERTE, « à juger » ni montant. Les trois liens avocats.be répondent 200.
- Grep du § 9 : « spécialiste » (titre affirmé par la fiche du cabinet et l'annuaire, deux matières), « finalité spécialisée » (diplôme), « Expertise » (titre d'ouvrage), `%20` d'une URL. Rien à retirer.
- Couples avocat / matière : les 12 matières comparées à `donnees.json` et aux deux fiches, 0 écart. Fonction publique et pénal social sans avocate, comme à la source.
- Tarifs : aucun publié, aucun montant sur le site.
- Mentions contre le § 7 : les deux avocates, barreau, deux BCE, adresse, deux `tel:`, deux `mailto:`, Ordre, AVOCATS.BE, code de déontologie, vie privée. Assureur et TVA non publiés par le cabinet. Ni cookie ni stockage dans `src/`.
- Publications : 30 titres confrontés au texte source (26 + 4), seuls écarts des traits d'union à la place de tirets dans les pages.
- Formulaire : mise en garde au-dessus du bouton ; JS coupé, bouton désactivé et rien ne part ; `mailto:` correct avec « Zoé & fils ».
- Ni avis, ni chiffre d'expérience, ni « clients satisfaits » repris du site actuel ; aucune note de travail ; aucune valeur fictive.

## Findings

### F1

**F1-1 · Titre de la section signature ambigu** (`src/pages/index.astro:35`, planche `home`).
« Douze matières, trois assises. » : en Belgique, « les assises » désigne la cour d'assises. Un visiteur peut lire que le cabinet plaide aux assises, alors qu'il ne présente aucune matière pénale hors pénal social. Le sens maçonnerie n'est expliqué nulle part.
Attendu : un titre sans « assises », par exemple « Douze matières, trois groupes. » ou « Les matières du cabinet. ».

### F2

**F2-1 · Retour arrière : la position est perdue** (`src/engine/astro.ts:21`, `src/engine/index.ts:99`).
Mesure : accueil défilé à `scrollY` 1200, clic sur la pierre « Droit de la jeunesse », retour : `scrollY` 0. `enter()` est appelé sans argument, donc `resetScroll()` passe aussi après un retour et écrase la restitution d'Astro. Le visiteur perd le mur et le filtre.
Attendu : pas de remise en haut quand la navigation est de type `traverse` ; vérifier par clic puis retour.

**F2-2 · Chapeau faux pour deux matières sur douze** (`src/pages/matieres.astro:10`, `src/pages/index.astro:36`).
« pour chaque matière, l'avocate qui la pratique et sa ligne directe » et « une matière pour savoir à qui parler » : fonction publique et pénal social n'ont ni avocate ni ligne (« Matière du cabinet. Joindre une avocate »).
Attendu : une phrase vraie pour les douze, par exemple « Le registre du cabinet : les matières et les lignes directes des avocates. ».

**F2-3 · Premier écran : adresse coupée, titre cassé** (captures `top-320`, `top-900` ; déontologie § 8).
- 320x640 : la ligne « Rue du Lombard 21, 5000 Namur » est rognée par le bas de l'écran.
- 900x700 : l'adresse est sous la ligne de flottaison (bas à 716 px) et le titre tombe en quatre lignes, « Deux » seul sur la première.
- Pages Cabinet (toutes largeurs), 404, et Mentions à 320 : aucun numéro au premier écran, seulement le bouton « Appeler ».
Attendu : réduire le corps du `h1` entre 56 et 64 rem et l'espacement du hero à 320x640 ; adresse entière au premier écran à 320, 360, 390 et 900 à 1100.

**F2-4 · Liens seuls sur leur ligne hauts de 22 à 25 px** (déontologie § 8 : cibles 44 px).
« Annuaire des avocats d'AVOCATS.BE » (`cabinet.astro:64`), « Conditions de l'aide juridique » (`rendez-vous.astro:36`), « Code de déontologie de l'avocat » (`mentions.astro:17`) : 22 px à 390 px.
Attendu : `inline-flex; min-height: 44px; align-items: center`, comme `.fiche .lien`. Les liens dans les phrases restent tels quels.

### F3

- **F3-1** `index.astro:45` : alt « Portrait de Hélène Preumont » ; écrire « Portrait de Me Hélène Preumont », comme sur la page Cabinet.
- **F3-2** `index.astro:28` : l'alt nomme « Me Coralie Devies et Me Hélène Preumont », la photo montre Me Preumont à gauche et Me Devies à droite ; inverser l'ordre.
- **F3-3** `site.css:119` : à 900 px le titre « Publications » déborde de sa colonne (294 px de contenu pour 267) et touche la liste (5 px d'écart, capture `pub-900`) ; idem moins fort à 1024 et 1100.
- **F3-4** Accueil, « Les associées » : le titre colle au portrait de Me Preumont (environ 10 px à 1440) ; ajouter la marge de `.tete`.
- **F3-5** `mentions.astro:22` : « Portraits en robe : Photographe : SophieLex. » (double libellé). La source ne publie que « Crédits photos · Photographe : SophieLex » ; écrire « Photographe : SophieLex » sans préciser quelles photos. La phrase de `dossier.md` (« placé sous la photo du duo ») n'a pas été retrouvée dans le HTML d'accueil.
- **F3-6** `Base.astro:61` : le bouton « Appeler » n'appelle pas, il mène aux deux lignes (l'ancre fonctionne). « Nous appeler » annoncerait mieux le choix.
- **F3-7** `Base.astro:22` : JSON-LD `jobTitle: "Avocat"` pour deux femmes ; « Avocate ».

## Vérifié sans défaut

Ancres après navigation (pierre, parcours, « Appeler », sommaire : cible à 16 px du haut, en-tête non collant) ; bouton du formulaire actif après navigation client et aller-retour ; menu à 320 px (Échap, focus rendu, fermeture à la navigation, réouverture) ; 45 tabulations sur trois vues, focus visible ; mouvement réduit, toutes les pierres affichées ; contraste du mur filtré ; portraits présents JS coupé ; texte d'au moins 17 px ; 404 du site ; `og.jpg` à jour.

## Ce qui est bien (à ne pas casser)

1. Le mur des matières filtré par avocate : lisible, attributions exactes, les deux matières sans avocate restent honnêtes.
2. Les deux lignes directes en grand sur Rendez-vous, et le formulaire qui ne promet aucun envoi.
3. Les photos réelles des associées en robe et les biographies reprises sans les superlatifs du site actuel.
