# Revue legacy · Bayti · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un site vert sapin très sobre, photo de mezzés plein cadre et deux grosses tuiles de prix (45 € le soir, 28 € le comptoir) qui racontent « deux adresses, deux moments » ; les routes du site d'origine sont gardées.
Scores /10 :
- design 6 : cohérent et lisible (home `d-01-hero`), mais monochrome vert sur toutes les pages, une seule carte crème en accent, `notre-histoire` à demi vide (`bayti-item/d-01-hero`).
- usabilité 8 : burger popover fonctionnel (Échap ferme, 7 liens, `404/m-burger.png`), formulaire validé champ par champ, 0 cible < 24 px, réservation et téléphone sur chaque page.
- créativité 5 : l'idée « deux adresses » est claire mais la mise en page est celle d'un gabarit ; peu de rythme entre les pages (menu, avis, galerie très proches).
- contenu 6 : faits conformes au dossier (adresses, horaires, 45 €, 28 €, 8 services, téléphone, liens Barestho/réseaux) ; texte d'accueil et d'histoire repris tel quel du site d'origine, donc générique.
- technique 8 : 0 erreur console et 0 requête en échec sur 6 pages (report.json), axe 0 serious, 0 débordement 390 et 1440, CLS 0 ; galerie lente (LCP mobile 3384 ms).

Preuves : home, menu, carte-restaurant, avis, galerie, bayti-chez-vous : report.json complets (captures ciblées lancées en passe 1, `.shots-bayti-legacy-revue1/<page>/`) ; notre-histoire : planche partielle (pas de report.json, captures lues) ; 404 : capture mobile `404/m-404.png` + 0 erreur console. Liens internes confrontés à `dist/` : 0 mort ; 8 pages avec `noindex`, mention « Maquette KYW… », `kyw-signature`, `lang="fr"`, 1 seul h1, title et description uniques, JSON-LD Restaurant (adresse, géo, horaires). Build non relancé : `dist/` (30/11 16:58) postérieur à `src/` (27/11).

Correction de QA-revue1.md : « mouvement réduit non respecté » est une mauvaise lecture (`reduced.moving=false` signifie que rien ne bouge, donc respecté) ; « lien d'évitement non premier » est contredit par `keyboard.stops[0] = "Aller au contenu"`. Ni l'un ni l'autre n'est un finding.

## Findings
F0 : aucun. F1 : aucun.

**F2-1 · Galerie lourde et lente** · `src/pages/galerie.astro:3-18`. Preuve : `galerie/report.json` mobile LCP 3384 ms (> 2,5 s) ; audit : 2485 Ko dont 2418 Ko d'images. Correction : `sizes` plus étroit (`(min-width: 60rem) 30vw, 100vw` sert du 1600 px en mobile), `loading="lazy"` hors des deux premières photos, `fetchpriority="high"` sur la première seule.

**F2-2 · Notre histoire mince et générique** · `src/pages/notre-histoire.astro:15-30`. Preuve : `bayti-item/d-01-hero.png` (bandeau panoramique 1344 x 584 avec grand vide, lead « Un foyer. Une passion. » en petit) ; citation « Une expérience culinaire unique… passionnée… exotisme » sans auteur, suivie de « voyage culinaire unique » (deux fois « unique »). Correction : retirer « Une passion. » et la citation sans source (ou l'attribuer à « le site d'origine ») ; remplacer par un fait du dossier (cuisine de l'enfance, table familiale, deux adresses voisines Rue du Pont 6 et 15) ; recadrer le hero sur la photo ou supprimer le vide.

**F2-3 · Accueil : section « foyer » en prose de brochure** · `src/pages/index.astro:41-47`. Preuve : « approche innovante », « mariage harmonieux », « éventail de saveurs à la fois excitantes et réconfortantes », « Notre vision » s'appliquent à n'importe quel restaurant. Correction : réécrire en 2 phrases tirées de la carte (kumquat, miel fermenté, ashta, musakhan) et de « Bayti = foyer ».

**F2-4 · Bande de réservation fausse en contexte sur la carte traiteur** · `src/components/Reservation.astro:8`, vue sur `menu/m-05-scroll.png`. Preuve : la page du comptoir (11 h 00 à 19 h 00, à emporter) se termine par « Du mardi au samedi, de 18 h 00 à 21 h 00. Réservez en ligne ». Correction : prop `heures`/texte propre à la page traiteur (« Comptoir : de 11 h 00 à 19 h 00 », appel ou passage sur place, pas de réservation Barestho).

**F2-5 · Note de méthode affichée dans la copie publique** · `src/pages/avis.astro:15`. Preuve : `avis/m-01-hero.png` « (chiffre affiché par le site d'origine, à vérifier) » ; le titre « notre plus belle récompense » est du filler et l'avis unique n'est pas daté. Correction : « 4,9 / 5 sur Google (+150 avis) » et, si une réserve est voulue, la mettre en note de bas de page ou dans la mention de maquette.

**F3-1 · Horaires : étiquette après l'heure** · `src/components/Horaires.astro:11`. `11 h 00 à 19 h 00 Comptoir 18 h 00 à 21 h 00 Restaurant` (WARN audit « phrase répétée 5 fois ») : mettre le lieu avant l'heure, une ligne par lieu. « Fermé » le lundi et le dimanche est déduit dans le dossier (« à confirmer ») : l'illustratif est couvert par la mention globale, à signaler dans RAPPORT.
**F3-2 · Typographie des données** · `src/data/carte.json`. « Sambousek de boeuf » (description : « bœuf ») ; apostrophes droites (`d'agneau`, `d'olive`, `l'ail`) contre `’` ailleurs ; « rakatat » (carte restaurant) contre « rakakat » (`site.ts`, Menu Découverte) ; « Purée de Houmous… Crème de betterave » (majuscules). Uniformiser.
**F3-3 · Hover** : `report.json` home, `noHoverChange` = téléphone et logo ; `colorOnly` = lien de carte et deux tuiles. Ajouter un soulignement ou un décalage.
**F3-4 · En-tête mobile** : deux pastilles larges « Menu » et « Réserver » prennent ~100 px (`m-01-hero.png`) ; « Menu » prête à confusion avec la carte. Libellé « Navigation » ou icône.
**F3-5 · JSON-LD** : horaires du restaurant seulement ; le comptoir (Rue du Pont 6, 11 h à 19 h) manque.
**F3-6 · robots.txt absent** (WARN audit) alors qu'un sitemap est généré ; inutile sur une maquette noindex, retirer le sitemap ou ajouter robots.txt.
**F3-7 · sloplint** (rendu file://, polices et logo non chargés : FAIL d'image et de polices ignorés) : retenir `overflow-x: clip` absent sur html et body, aucun `:active`, bouton `a.btn` de 17 px de haut signalé (à mesurer en vrai : 0 cible < 24 px en shoot), sections minces (`.citation`).

## Ce qui est bien (à ne pas casser)
1. Faits irréprochables : adresses, horaires, 45 € / 28 €, menu 8 services et Menu Découverte conformes au dossier ; aucune donnée inventée ; réserve honnête sur les 150 avis.
2. Technique propre : 0 erreur, 0 axe, 0 débordement, popover natif pour le menu, formulaire accessible avec messages d'erreur, noindex + mention + logo KYW partout.
3. Les cartes en lignes (`Rows`) : prix à droite, régimes en texte orange, numérotation 01 à 08 lisible à 390 px (`carte-restaurant/m-03-scroll.png`).
