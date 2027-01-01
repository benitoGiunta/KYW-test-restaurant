# Revue raw-skills · Oh Happy Food · passe 1

Verdict : BLOQUANT

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la fiche recette de Gwen (carte scotchée, titres au feutre surlignés, étapes numérotées, plaque de goûters) sert à vendre des ateliers de cuisine, pas un restaurant.

Preuves : planches de `.shots-oh-happy-food-raw-skills-revue1/` (accueil, ateliers) et captures ciblées des 5 pages à 1440 et 390 px (dont gwen, infos et la vraie `404.html`, absentes du QA ; la « 404 » du QA est la page générique de la racine). Mesures : axe complet, débordement, console, liens, largeurs 360, 390 et 900.

## Scores /10
- Design : 7. La métaphore de la fiche tient sur les 5 pages (scotch, dentelure, surligneur) ; elle est affaiblie par le « 5 » orphelin de Gwen et les flèches du pied à la ligne.
- Usabilité : 5. Sur mobile, le 3e lien de la nav est rogné et l'indice de défilement des cinq formules ne s'affiche jamais.
- Créativité : 7. Cases à cocher des ingrédients, « plaque du goûter » et fiche réelle photographiée sont propres à ce client.
- Contenu : 5. Plan géographiquement faux, une phrase de tarif fausse, une procédure inventée, positionnement absent de l'accueil mobile.
- Technique : 7. 0 erreur console, CLS 0, LCP mobile 1,9 s, 0 débordement de page ; une violation axe sérieuse à 390 px.

## Findings

### F0 (bloquant)
- **F0-1 · Plan faux et inventé.** `src/pages/infos.astro:26-40`. Le SVG place « Sablonnière 8 » à l'est de la Meuse (à droite du fleuve, nord en haut). Wépion est sur la rive gauche, donc à l'ouest. La position, la route et le tracé ne viennent d'aucune donnée (`geo` : null, Nominatim sans résultat) et rien ne les marque comme illustratifs. Capture : infos 1440 et 390. Correction : retirer le plan (l'adresse et le lien « Itinéraire » suffisent). À défaut, un schéma sans épingle ni route, fleuve à droite du point, avec la légende « Schéma illustratif ».

### F1 (majeur)
- **F1-1 · Positionnement invisible sur mobile.** `src/styles/global.css:92` (`.scene__ingredients li:nth-child(n+4) { display: none }`). À 360 et 390 px, le `main` de l'accueil ne contient nulle part « sans gluten », « index glycémique » ni « végétarien / vegan » (mesure `innerText`). C'est l'argument principal du client. Correction : afficher les 6 ingrédients (2 colonnes ou liste compacte), et adapter le sélecteur de `.scene__note` (`mouvement.css`).
- **F1-2 · Navigation rognée sur mobile.** `global.css:61-62`. La nav mesure 356 px pour 350 disponibles à 390, et 320 à 360 (36 px cachés). Le dégradé de masque efface la fin de « Infos et réservation », la page de conversion (toutes les captures mobiles). Correction : faire tenir les 3 liens à 360 px (libellé « Réserver » ou « Infos », écart réduit, masque retiré).
- **F1-3 · Fait faux sur les tarifs.** `src/pages/ateliers.astro:15` : « deux formules ont un prix fixe ». Le teambuilding est « à partir de » 75 € HTVA (donnees.json, /teambuilding : « Différentes formules sont possibles à partir de »). Correction : « deux formules ont un prix affiché » ou « un prix fixe pour le parent-enfant, un prix de départ pour le teambuilding ».
- **F1-4 · Procédure inventée.** `src/pages/infos.astro:14` : « Un appel suffit pour choisir la formule, le groupe et le jour. » Aucune source ne le promet. La page se contredit plus bas (`:69`, le formulaire « reste la voie la plus simple »). Correction : « Appelez Gwen ou écrivez-lui pour choisir la formule et la date. », et supprimer « la voie la plus simple ».

### F2 (mineur)
- **F2-1 · Tarif généralisé.** `ateliers.astro:62` : « Tarif sur demande pour ces prestations » couvre aussi l'e-book et les stages avec Les Epicurieux, dont le mode de tarif est inconnu. Le site client dit « prix variables selon les recettes » (ateliers à thème) et « demander un devis » (teambuilding). Correction : limiter la phrase aux ateliers à thème et au traiteur.
- **F2-2 · Minimum de 8 personnes mal placé.** La page source /ateliers exige 8 personnes pour un atelier à thème en groupe privé ; `ateliers.astro:46` dit « En groupe privé » sans ce minimum. La page /teambuilding n'en donne aucun, mais `data.js:36-37` l'y affiche (repris de `donnees.json`, champ `specialites`). Correction : ajouter « dès 8 personnes » aux ateliers à thème, et le garder une seule fois au teambuilding.
- **F2-3 · Prix ambigu.** Accueil, carte « Stages et cours pour enfants » (`data.js:45`) : « 65 € le duo parent-enfant » se lit comme le prix des stages. Correction : « Atelier parent-enfant : 65 € le duo ».
- **F2-4 · Allégation non prouvée.** `index.astro:55` : « petites mains comprises » laisse entendre que des enfants ont préparé les six collations. Correction : retirer.
- **F2-5 · Listes numérotées qui répètent.** Carte teambuilding : « 1. Cuisiner en équipe, 2. Sur place ou chez vous, 3. Dès 8 personnes » redit le texte et l'étiquette juste au-dessus ; « Dès 8 personnes » apparaît deux fois (planche ateliers, m-03). Les numéros ne marquent aucun ordre. Correction : supprimer la liste du teambuilding, et passer le « compris » du parent-enfant en coches.
- **F2-6 · « 6. » après cinq formules.** `index.astro:69` : la section « Une date à fixer ensemble » se lit comme une sixième façon de cuisiner, après « Cinq façons ». Correction : retirer le numéro.
- **F2-7 · Défilement des cinq formules non signalé.** `global.css:109` (`.etapes__indice { display: none }`) écrase le `display: block` de la media query placée avant (`:107`) : « Faites glisser pour voir les cinq » n'apparaît à aucune largeur. À 390 px, l'`ol` défilant n'est pas focalisable (axe `scrollable-region-focusable`, sérieux). Correction : déplacer la règle de base avant la media query, ajouter `tabindex="0"` et un `aria-label` à la liste.
- **F2-8 · Flèches externes à la ligne.** Pied de page, toutes les pages, 1440 et 390 : la flèche de « Formulaire de contact » et de « Les Epicurieux » tombe seule sous le lien. Cause : `.pied a { display: inline-block }` (`global.css:221`) bat `.lien-externe { display: inline-flex }` (`:216`).
- **F2-9 · La phrase du client manque.** « Parce que manger, c'est la santé ! » (dossier, matière 1) n'est sur aucune page. Correction : la citer sur la page Gwen ou dans le hero.
- **F2-10 · « 5 » orphelin.** Page Gwen : un grand « 5 » flotte hors de la fiche (marge gauche à 1440) et laisse à 390 px un vide d'environ 120 px avant la carte. Il redit « Cinq ingrédients ». Correction : le supprimer ou l'intégrer à la fiche.

### F3 (finition)
- **F3-1** Gwen, premier bocal (photo 22) : l'étiquette d'une marque tierce (« Agave Syrup ») est lisible en haut à gauche ; recadrer.
- **F3-2** Répétitions : « La recette de la maison » suivi de « Cinq ingrédients de la maison » ; « Local et raisonné » suivi de « Une production locale et raisonnée. »
- **F3-3** Un surtitre au-dessus de presque chaque titre (« Fiche n° 2 », « Côté goûter », « Le reste de la fiche », « Comment ça se passe »…) ; en garder un par page.
- **F3-4** Hero : les cases à cocher n'annoncent pas ce qu'elles font (libellé seulement en `aria-label`) ; ajouter une courte invite visible.
- **F3-5** Accueil mobile : le numéro des cinq formules est posé sur une ellipse jaune très étirée (environ 140 px), qui ressemble à un défaut de rendu.
- **F3-6** Plaque du goûter : `alt` identique à la légende (axe `image-redundant-alt`, 6 cas) ; décrire la photo ou mettre `alt=""`.
- **F3-7** À confirmer avec le client, sans changement sur le site : la page contact d'origine affiche `gwen@ohhappyfood.be` (site : gmail, selon `donnees.json`) ; le teambuilding peut aussi se tenir à La Plante.

## Ce qui est bien
1. La réinterprétation « ateliers et traiteur » est nette : aucun faux menu, aucun faux horaire ni avis, le stage passé de décembre 2026 n'est pas annoncé, les deux prix affichés (65 € et 25 €, 75 € HTVA) sont conformes.
2. Les photos sont toutes celles du client, avec des `alt` justes, sans enfant identifiable, et une page à 100-400 Ko à l'arrivée.
3. Base technique saine : `noindex`, `lang="fr"`, un `h1` par page, JSON-LD `LocalBusiness`, pied KYW et mention sur les 5 pages, 404 designée, 0 erreur console, 0 lien interne mort.
