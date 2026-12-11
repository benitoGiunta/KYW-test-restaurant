# Revue portfolio · Brasserie Le Bovesse · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir relu DESIGN.md) : une brasserie de quartier racontée comme une table de service (polaroïds posés, objets au trait, sapin, or et crème), avec carte complète, état d'ouverture et réservation Zenchef ; inchangée depuis la passe 1.

Preuves : `dist/` (10:28) postérieur à `src/` et à REVISION-1 (10:26), QA-revue2 (10:35) postérieur au `dist` : captures du QA réutilisées. Mesures propres de cette passe sur le `dist/` servi (port 4871, arrêté) : axe-core complet (node_modules) après défilement, 7 pages dont `404.html` réel à 1440 et 390 px (+ accueil à 360, carte à 360 non rejouée faute de temps), console, requêtes, `scrollWidth`, `nav`, balises, mention, logo, noindex ; 191 liens internes vérifiés dans `dist/` (0 mort) ; photos floutées ouvertes en planche ; captures ciblées (manifeste 390, terrasse et maison 1440, haut des pages 390). QA-revue2 limité à 3 pages : ses « pas de robots.txt / sitemap » sont faux (présents dans `dist/`), sa « 404 » est la réponse brute du serveur.

Scores /10
- Design 7,5 : même signature, parasol du manifeste désormais sous les boutons (capture manifeste-390) ; zones vides de 250 à 300 px de /histoire/ et /terrasse/ toujours là (F3-2 non traité), page /histoire/ réduite à une photo et trois lignes.
- Usabilité 7,5 : plus de formulaire qui jette les saisies, deux boutons clairs (Zenchef, Appeler) ; barre de navigation mobile complète (6 liens, `scrollWidth` 325 = `clientWidth` 325), mais corps à 0,73 rem (≈ 11,7 px).
- Créativité 7,5 : inchangée.
- Contenu 7,5 : plus de faux avis étoilés, plus de « Toute l'histoire », 1 mention « cent couverts » par page, 0 « oeuf/boeuf » ; reste une répétition interne à /histoire/ et un visage de client net sur la salle.
- Technique 8,5 : build OK, 0 erreur console, 0 requête en échec, 0 débordement (19 cas), 0 violation axe (hors « à vérifier » de contraste, aucun sous 4,5:1 mesuré), 1 `<footer>` par page, `aria-prohibited-attr` et `region` disparus, 0 cible < 24 px, 0 lien mort.

## Vérification des corrections annoncées (REVISION-1)
| id | annoncé | constat | statut |
|---|---|---|---|
| F1-1 | formulaire supprimé | 0 `<form` sur les 7 pages ; page Réserver : 2 boutons (Zenchef, Appeler) ; phrase « au-delà de 18 personnes : téléphone ou e-mail » conforme au dossier | corrigé |
| F1-2 | 6 photos floutées | planche des 6 fichiers `dist/…/photos/` : visages floutés sur les 6, quelques petits visages lointains restent lisibles (annoncé). Voir F2-1 et F3-1 | corrigé en partie |
| F2-1 | nav mobile tenue | `nav` 325/325 à 390 et 360 sur toutes les pages, 6 liens visibles (capture haut 390) | corrigé |
| F2-2 | parasol hors du titre | h2 bas à 6089 px, parasol haut à 6395 px (390 px) : plus de recouvrement | corrigé |
| F2-3 | impossible (paquet KYW) | `.kyw-footer__note` mesuré rgb(85,100,106) sur rgb(243,242,239) ≈ 5,3:1 ; 0 violation axe sur la 404 réelle | résolu côté paquet, rien à faire |
| F2-4 | `<footer>` unique, `region`, SplitText `aria:none` | 1 `<footer>` par page, 0 violation et 0 `region`, 0 `aria-prohibited-attr` (axe complet, 19 cas) | corrigé |
| F2-5 | étoiles et « Ils en parlent » retirés | grep `dist/` : 0 occurrence, 0 nœud `etoile` ; intitulé « Exemples d'avis (à remplacer) » présent | corrigé |
| F2-6 | « La maison » | bouton, `<title>` et h1 « La maison » ; « Toute l'histoire » absent | corrigé |
| F2-7 | doublons réduits | paragraphe d'accueil plus recopié ; « cent couverts » 1 fois sur /terrasse/ ; mais voir F2-3 ci-dessous (marquee et répétition /histoire/) | corrigé en partie |
| F3-1 | ligatures | 0 « oeuf/boeuf » dans le texte rendu des 7 pages | corrigé |

## Findings (par gravité)

### F0 : aucun

### F1 : aucun

### F2 (mineurs)
- **F2-1 · Visages de clients encore nets sur /histoire/** · captures histoire-1440-full et histoire-390-haut : `salle-comptoir` (photo 01, « comptoir et équipe en salle ») montre au premier plan une cliente en rouge et un client de dos/profil à 330 px de large, non flouté ; `serveur-plateau` (photo 07) montre un visage net à ~90 px, en pleine page /terrasse/ et /histoire/. Le dossier dit des 9 photos de salle : « clients reconnaissables : recadrer ou flouter » ; la liste de REVUE-1 n'avait pas cité 01 et 07. Correction : flouter ou recadrer 01 (tablée au premier plan) et 07 (ou l'omettre).
- **F2-2 · Phrase du marquee répétée** : audit.mjs signale toujours 6 WARN « sentence repeated 2x » (« Horaires du jour… »), la copie `aria-hidden` du défilement est conservée (choix annoncé). Impact lecteur d'écran nul, mais le texte visible de chaque page contient la phrase deux fois pour les outils de texte. Correction : un seul exemplaire hors `aria-hidden` (c'est le cas) ; accepter ou construire la boucle en CSS sans doublon de texte.
- **F2-3 · /histoire/ répète sa propre information** : « La bolognaise, les boulettes sauce tomate, le tiramisu, la mousse au chocolat et les crêpes sont faits maison » (section « Une brasserie à Jambes ») puis « Plats préparés maison : bolognaise, boulettes, tiramisu, mousse au chocolat, crêpes » (section « Fait maison ») ; la phrase se retrouve en partie dans le manifeste de l'accueil. La page est mince (un titre, une photo, trois lignes, une liste de deux puces). Correction : garder une des deux, et soit enrichir avec des faits du dossier, soit fusionner /histoire/ dans l'accueil et la terrasse.

### F3 (finitions)
- **F3-1** Le floutage est ovale et très marqué : sur les tirages à 260–400 px les blobs gris sont visibles et donnent un aspect « censuré » ; pixelliser ou recadrer serait plus propre (planche des 6 photos).
- **F3-2** (reste de REVUE-1) zones vides de 250 à 300 px sur fond sapin avant le pied et aplat or de /terrasse/ sous les pastilles (terrasse-1440-full, histoire-1440-full) ; `Les groupes à table` a un grand vide à gauche de la colonne de polaroïds.
- **F3-3** (reste) lien « Itinéraire » vers les coordonnées GPS « à confirmer » ; un lien par adresse serait plus sûr.
- **F3-4** (reste) page À emporter : bandeau « Maquette : le restaurant mentionne la vente à emporter… » (marqué, toléré) ; l'intitulé est désormais « Petite restauration », meilleur.
- **F3-5** Nav mobile à 11,7 px (0,73 rem) : lisible mais petit ; barre fixe en bas qui recouvre le pied de la 404 et des pages en fin de défilement (artefact de capture, pas de contenu perdu).
- **F3-6** Contraste : 16 à 31 nœuds « à vérifier » par page côté axe (texte sur polaroïds/fonds en reveal), aucun inférieur à 4,5:1 dans les données d'axe ; pas de violation. À confirmer par contraste canvas si publication.

## Ce qui est bien (à ne pas casser)
1. Exactitude et honnêteté : plus de fausse réputation, avis marqués « Exemples d'avis (à remplacer) », adresse « Avenue Gouverneur Bovesse 4F », Zenchef et téléphone corrects ; groupes > 18 conformes au dossier ; aloyau « Bleu Blanc Belge » conforme à `donnees.json`.
2. Technique : 0 erreur console, 0 débordement, 0 violation axe, 1 `<footer>`, JSON-LD présent, mention KYW + logo + `noindex, nofollow` sur les 7 pages, `robots.txt` et sitemap présents.
3. Page Réserver et navigation mobile : deux CTA nets, barre à 6 liens qui tient en 325 px, parasol replacé sous les boutons.

## Verdict
0 F0, 0 F1, 3 F2, 6 F3. Les F1 de la passe 1 sont réglés ; le verdict reste A_CORRIGER à cause de F2-1 (visages de clients non traités sur deux photos, exigence du dossier). Dès F2-1 traité, le site est publiable.
