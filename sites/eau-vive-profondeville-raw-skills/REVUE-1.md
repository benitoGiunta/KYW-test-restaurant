# Revue raw-skills · L'Eau Vive (Profondeville) · passe 1

Verdict : **A_CORRIGER** (aucun F0 ; 4 F1, 8 F2, 8 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : le seuil en gradins de la rivière sous le moulin devient la découpe de toutes les sections et l'escalier des trois menus.

## Scores /10
- **Design 7** : hero sur la vraie cascade et gradins cohérents ; cartes de menus en grande partie vides, sur-titre au-dessus de presque chaque titre.
- **Usabilité 6** : menu mobile rogné (« Infos et accès ») et « Réserver » qui renvoie à l'accueil de l'ancien site.
- **Créativité 7** : l'idée du seuil vient du lieu ; la frise « échelle de crue » force la métaphore.
- **Contenu 6** : 18 plats sans écart de prix ; saison périmée, photo répétée, maison d'hôtes absente.
- **Technique 9** : build OK, 0 erreur console, 0 violation axe (5 pages × 1440 et 390), CLS 0, LCP mobile 2,13 s (accueil) et 0,89 s (carte), 258 Ko à l'accueil.

## Contrôles passés
5 pages × 6 largeurs (1440, 1024, 768, 390, 360, 320) : 0 débordement de page, un seul h1, `lang="fr-BE"`, noindex, mention et signature KYW, lien d'évitement au premier Tab (le « non » du QA est un faux positif), JSON-LD avec adresse et horaires, sitemap présent (le WARN de l'audit est faux). Liens internes : 4 routes, toutes construites. Les 19 tirets signalés sont des demi-cadratins d'horaires (0 cadratin) : pas un défaut. Liens externes non suivis.

## Findings

### F1 majeur

**F1-1 · Menu mobile rogné** · `src/styles/site.css:54-55`
Preuve : `nav.nav` demande 356 px pour 350 disponibles à 390, 320 à 360, 280 à 320. À 320, le dernier lien finit à x=344 dans une nav qui s'arrête à 300 : on lit « Infos et » ; à 390, « accès » est estompé par le `mask-image`. Barre de défilement masquée, donc rien n'indique qu'on peut faire glisser.
Attendu : les 4 liens entiers à 320 px (retour à la ligne, grille, ou corps et écarts réduits), sans masque.

**F1-2 · Même photo deux fois sur la carte, et sur-titre non sourcé** · `src/pages/carte.astro:28`, `:56`, `:59`
Preuve : `stJacques2` sert au hero puis au bloc « La pièce de la saison », à un écran d'écart ; le même Saint-Jacques est ensuite répété en tête des entrées (planche carte, d-01 et d-03). L'accueil montre un cliché quasi identique (`26-saint-jacques`). « La pièce de la saison » ne figure pas dans les données.
Attendu : supprimer le bloc, ou y mettre un autre plat avec sa photo sous un intitulé neutre.

**F1-3 · Saison périmée** · `src/pages/index.astro:61`
Preuve : « À la carte cet automne » alors que la date de revue est le 02/01/2027 ; la carte source est « automne-hiver ».
Attendu : « À la carte en ce moment » ou « Carte d'automne-hiver ».

**F1-4 · « Réserver » mène à l'accueil de l'ancien site** · en-tête, hero, appels de fin et pied de toutes les pages
Preuve : tous les liens « Réserver », « Réserver une table » et « Réserver en ligne » pointent vers `https://www.eau-vive.be` (racine, site d'abord consacré aux chambres d'hôtes, bandeau cookies). C'est l'URL de `donnees.json` : pas un lien faux, mais le visiteur doit retrouver lui-même le bouton, et au mobile aucun appel en un geste n'est proposé dans le premier écran.
Attendu : « Réserver » de l'en-tête et du hero vers un bloc de réservation interne (`/infos/#reserver`) avec `tel:+3281411151` en action principale et e-mail ; lien externe secondaire libellé honnêtement (« Réserver sur eau-vive.be »). Ne pas inventer d'URL de module.

### F2 mineur

**F2-1 · Cartes de menus vides et faux signal de clic** · `site.css:72-74`, `:250-257`
Preuve : 240, 312 et 384 px de haut pour trois lignes de texte à 1440 (d-03) ; la bande claire en pied (`::after` à `scaleY(.1)`) se lit comme un défaut de rendu ; au survol la carte se soulève alors qu'elle n'est pas cliquable.
Attendu : hauteurs resserrées en gardant l'escalier ; retirer le soulèvement au survol (ou faire de chaque carte un lien).

**F2-2 · « Échelle de crue / Trois repères sur la rive »** · `src/pages/maison.astro:36`
Preuve : une échelle de crue évoque l'inondation et ne dit pas qu'il s'agit de l'histoire de la maison.
Attendu : « La maison en trois dates », sans le sur-titre.

**F2-3 · Maison d'hôtes et accès absents** · pages maison et infos
Preuve : 0 occurrence de « Medissey » et de « Le Cube » dans `dist/`, alors que le dossier les donne (« Matière à site » 9) ; aucune des gares ou aéroports de la page contacts du client.
Attendu : un bloc court « Dormir sur place » (Medissey, Le Cube) et une ligne d'accès (gares de Lustin, Namur, Dinant). Rien sur le parking (inconnu).

**F2-4 · Logo du client non utilisé** · en-tête et pied
Preuve : `data/restaurants/eau-vive-profondeville/photos/00-logo-blanc.webp` (logo aux deux fleurs) absent de `dist/` ; le nom est composé en texte.
Attendu : le logo dans l'en-tête sombre, `alt="L'Eau Vive"`.

**F2-5 · Réflexes génériques** · toutes les pages
Preuve : sur-titre en capitales au-dessus de presque chaque titre (4 à l'accueil, plus carte, maison, infos) et « l'eau vive » mis en couleur dans le h1 (d-01, liste anti-slop du § C).
Attendu : ne garder que le sur-titre du hero d'accueil (étoiles et lieu) ; h1 d'une seule encre, ou justifier la couleur autrement que par l'effet.

**F2-6 · En-têtes collants trop hauts au mobile**
Preuve : en-tête 97 px à 390 et 320 ; sur la carte, la barre des rubriques descend à 154 px, soit 18 % d'un écran de 844 et 24 % d'un écran de 640.
Attendu : en-tête sur une rangée ou replié au défilement (à traiter avec F1-1).

**F2-7 · Description « à confirmer » présentée comme sûre** · carte, « Filet pur Black Angus »
Preuve : `donnees.json` note « à confirmer : lecture du PDF en colonnes mélangées » ; le site affiche le texte sans réserve.
Attendu : vérifier contre `site-actuel/carte.pdf` ; à défaut, ne garder que ce qui est lisible sans ambiguïté.

**F2-8 · Appel de fin de carte bancal** · `src/pages/carte.astro:87`
Preuve : « Choisir son menu à table, réserver dès maintenant » : deux consignes collées ; aucune source trouvée pour le choix du menu à table.
Attendu : « Réservez votre table au moulin ».

### F3 finition
- **F3-1** Apostrophes mélangées : 30 droites et 11 courbes dans le texte de `dist/`. Uniformiser en ’.
- **F3-2** 8 « : » précédés d'une espace sécable : mettre U+00A0.
- **F3-3** Infos : « Mardi | Fermé | (vide) », idem mercredi : `colspan="2"`.
- **F3-4** Carte à 1440 : les rubriques (Entrées, Plats…) sont en retrait d'environ 40 px sur la gouttière du contenu (capture pleine page).
- **F3-5** `ul.espaces` défile horizontalement à 768 et 1024 (1227 px pour 1024), 4e vue coupée, sans commande : grille 2 × 2 sur ces largeurs.
- **F3-6** Plan SVG des infos : libellés à 10 px à 390 ; tracé schématique non signalé comme tel. Agrandir et écrire « Plan schématique ».
- **F3-7** Liens isolés de 20 px de haut (L'Avenir, Guide Michelin, bons cadeaux, e-mail, Instagram, Facebook) : porter à 24 px au moins.
- **F3-8** Hero à 1440 × 900 : le bouton « Réserver une table » finit exactement sur l'arête du gradin (y=759) ; le remonter de 24 px.

## Ce qui est bien (à ne pas casser)
1. Le hero sur la cascade réelle et la découpe en gradins reprise partout : une idée propre à ce lieu, lisible au bureau comme au mobile.
2. Les faits : 18 plats et prix conformes à `donnees.json`, citation attribuée et datée, aucun avis ni chiffre inventé repéré, horaires cohérents entre pied, tableau et JSON-LD.
3. Le socle technique : axe propre, CLS 0, page légère, contenu visible en mouvement réduit.

## Hypothèses et limites
- Captures du QA réutilisées (accueil, carte) ; maison et infos capturées en plus par script ciblé.
- Contraste du hero mesuré sur les pixels du fond (médiane ≥ 4,1:1 pour le grand titre vert, ≥ 8,7:1 pour le texte clair) : pas de finding.
- Pas d'artefact de suivi publié (hors du périmètre de cette étape).
