# Revue legacy · Themisambre · passe 1

Verdict : BLOQUANT

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un registre juridique sobre sur papier crème, serif Didone et filets doubles, qui met le téléphone et les domaines avant tout effet.

Scores /10 :
- design 7 : hiérarchie et grille tenues (planche accueil), mais filets fins du Bodoni à opsz 96 (« U n litige ») et nom de la secrétaire plus gros que ceux des avocats.
- usabilité 7 : téléphone et adresse au premier écran à 1440 et 390, formulaire validé ; petites cibles et une rubrique vide (« Droit des étrangers »).
- créativité 5 : composition typographique propre, sans idée propre au cabinet au-delà du registre.
- contenu 6 : presque tout est sourcé, mais une phrase de droit périmée, un sens modifié et des formules de note interne.
- technique 9 : 14 pages x 4 largeurs (1440, 768, 390, 360) : 0 débordement, 0 erreur, 0 requête en échec, 47 liens et ancres internes sans mort, axe 0 serious/critical ; LCP mobile 820 ms, CLS 0,036 (QA-revue1.md).

## Findings

Chemins relatifs à `sites/themis-ambre-legacy/src/`.

### F0 bloquant

**F0-1 · deontologie (§ 1, exactitude en droit belge)** · `pages/droit-civil-et-entreprises.astro:14`
Preuve : « Le droit commercial régit l'exercice de la profession de commerçant et les actes de commerce. » La loi du 15 avril 2018 (en vigueur le 1/11/2018) a supprimé les notions de commerçant et d'actes de commerce au profit de l'entreprise. La phrase vient d'une page du site client marquée « en cours de rédaction ».
Correction : supprimer le paragraphe (ou seulement « Entreprises et sociétés » en titre, suivi du texte propre au cabinet).

### F1 majeur

**F1-1 · T-faux (sens modifié)** · `data/site.ts` (domaine `societes`), `pages/droit-civil-et-entreprises.astro:15` ; visible sur l'accueil, /cabinet/domaines/ et la page civil
Preuve : la source dit « Fort de son expérience en la matière au travers notamment du mandat de curateur de faillite et de conseil lors de procédures de redressement judiciaire, Themisambre accompagne […] votre entreprise […] ». Le site dit que le cabinet accompagne « dans les démarches administratives et les difficultés, notamment lors de procédures de redressement judiciaire ». La curatelle disparaît et « notamment » change d'objet.
Correction : « Themisambre accompagne votre entreprise ou votre société, quelle que soit sa forme, dans les démarches administratives et les difficultés. Le cabinet s'appuie notamment sur le mandat de curateur de faillite et sur le conseil lors de procédures de redressement judiciaire. »

**F1-2 · deontologie (exactitude)** · `data/textes/actualites.txt:3`, `pages/actualites.astro:12`
Preuve : « Une fois le protocole de médiation établi, le juge n'intervient que dans un deuxième temps pour l'homologuer ». Le protocole de médiation est la convention d'entrée en médiation ; l'homologation porte sur l'accord de médiation (C. jud., art. 1731 à 1733). Classé F1 et non F0 : article daté (2018) et signé, repris tel quel, pas un texte générique rédigé pour le site.
Correction : retirer cette phrase (ou la faire corriger par le cabinet) et garder le reste de l'article.

### F2 mineur

- **F2-1 · étiquette de maquette en plus du pied** · `pages/cabinet/informations-legales.astro:27` : « Ce site de maquette n'enregistre aucune donnée saisie dans le formulaire. » Seule la mention du pied KYW est permise. Correction : « Ce site n'enregistre aucune donnée saisie dans le formulaire. »
- **F2-2 · texte de production visible** · `pages/cabinet/conditions-generales.astro:10` « Texte publié par le cabinet, repris de son site. » et `pages/droit-famille-et-personnes.astro:13` « Le cabinet cite aussi les litiges familiaux parmi les litiges qu'il traite. » Le site du cabinet parle de lui à la troisième personne comme un dossier de recherche. Correction : supprimer le premier ; remplacer le second par « Le cabinet traite aussi les litiges familiaux. »
- **F2-3 · rubrique vide** · `data/site.ts` (`etrangers`) : « Droit des étrangers » est un titre sans texte ni lien (accueil et /cabinet/domaines/, capture d-03-scroll) ; le lien « Étrangers » du héros mène à ce vide. Correction : reprendre la phrase sourcée de /cabinet/ (discipline citée avec les droits intellectuels) ou fondre la mention dans une ligne de la liste, sans bloc ni ancre.
- **F2-4 · actualité vide** · `pages/actualites.astro:15` : « Le site web de Themisambre est en ligne » n'a qu'un titre et la date du 16 novembre 2018 ; la page paraît cassée. Correction : retirer l'entrée.
- **F2-5 · hiérarchie de l'équipe** · `components/Equipe.astro`, `pages/cabinet/equipe.astro` : « Coralie Metzler » (h2, taille de titre de section) écrase « Me Isabelle Sohet » et « Me Raphaël Canvat » (h3) ; axe `heading-order` (h1 puis h3) sur /equipe/ et /domaines/. Correction : avocats en h2, secrétaire en h2 de même taille ou plus petite ; h2 (au besoin masqué) avant la liste des domaines.
- **F2-6 · page Le cabinet incomplète** · `pages/cabinet.astro:11` : liste civil, entreprises, famille, droits intellectuels, étrangers, sans droit pénal ni médiation, présents partout ailleurs. La page tient en quatre phrases, sans lien vers les domaines. Correction : ajouter « droit pénal » et « médiation » (sourcés par l'accueil) et un lien vers les domaines.
- **F2-7 · médiation** · `pages/mediation.astro:8` et `:13` : le chapeau reprend une citation d'avocats.be que le site client attribue (« Extrait de… ») et que la maquette présente comme son texte ; « demande moins d'énergie et moins d'argent qu'une procédure » affirme, sans réserve, un résultat. Correction : attribuer la citation à AVOCATS.BE avec lien ; « peut demander moins d'énergie et moins d'argent ».
- **F2-8 · lisibilité des titres** · `styles/page.css:41` et `:54` (`"opsz" 96`) : à 1440, le second jambage du « U » disparaît presque et le titre se lit « U n litige » (d-01-hero ; aussi og.png). Public âgé ou stressé. Correction : `opsz` 24 à 48 sur les h1, ou graisse 500.
- **F2-9 · cibles sous 44 px** (§ 8) : « info@themisambre.be » et « Ouvrir le plan d'accès » (22 px, /contact/), « Lire la page Médiation » (22 px, /actualites/), « La déontologie sur avocats.be » (22 px). Correction : `display: inline-block; padding-block: .7rem` sur ces liens isolés.

### F3 finition

- **F3-1** · `data/textes/conditions-generales.txt` : « de l’ aide juridique » (espace en trop, /honoraires/ et CG), « l'Etat », « SPF Economie », « indemnité de déplacement: ».
- **F3-2** · `pages/index.astro:35` : « Vous avez un litige » sans « ? » ; /domaines/ intitule la même liste « Litiges traités » : harmoniser.
- **F3-3** · sous-navigation du cabinet à 390 px : quatre rangées avant le h1 (h1 vers 430 px sur 780). Correction : rail défilant sur une ligne.
- **F3-4** · section 4 des CG reproduite en entier sur /honoraires/ (7 844 px à 390) : sans sommaire, le taux horaire (art. 4.8) est enfoui. Ajouter des ancres en tête, sans isoler le montant.
- **F3-5** · le lien de la page « civil et entreprises » présélectionne « Droit civil » (`?matiere=civil`), même pour une entreprise : ne rien présélectionner.

### À confirmer avec le porteur (pas de correction par l'agent)

- Les CG disent « S.P.R.L. THEMISAMBRE », les mentions « SRL ».
- Droits du portrait de Me Sohet ; portrait de Coralie Metzler très surexposé.
- Taux horaire publié sur base de septembre 2018 ; montant indexé actuel inconnu.

## Contrôles passés

Grep du § 9 : deux occurrences seulement (« expert-conseil », « honoraire de résultat en cas de succès »), toutes deux dans les conditions publiées et reprises complètes : admises. Aucun avis, chiffre d'activité, « spécialiste » ni cas client. Formulaire : mise en garde exacte au-dessus du bouton, aucun envoi, champs obligatoires et téléphone exigé si rappel. Menu mobile et Échap corrects. Mention, logo KYW, `noindex`, un seul h1 et description sur les 14 pages ; 404 désignée.

## Ce qui est bien (à ne pas casser)

1. Téléphone, adresse et « Demander un rendez-vous » au premier écran, bureau comme mobile.
2. Fiches d'avocats précises et sourcées (formation, serment, langues) et mentions complètes (BCE, Ordre, assurance, siège).
3. Sobriété sans cliché : ni balance, ni Thémis, ni devise latine ; rien des promesses de l'ancien site (« experts », « 35 ans », pourcentages).
