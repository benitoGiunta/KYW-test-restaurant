# Revue legacy · Themisambre · passe 2

Verdict : PUBLIABLE

Lecture en une ligne de l'idée du site : un registre juridique sobre sur papier crème, serif Didone et filets doubles, qui met le téléphone et les domaines avant tout effet.

Scores /10 :
- design 7 : hiérarchie tenue, titres désormais lisibles (« Un litige », `opsz` 11 graisse 500) ; les trois noms de l'équipe sont à la même taille (25 px).
- usabilité 8 : téléphone au premier écran, menu et Échap corrects, formulaire contrôlé, aucun lien isolé sous 44 px ; la sous-navigation du cabinet reste sur quatre rangées à 390 px.
- créativité 5 : composition typographique propre, sans idée propre au cabinet au-delà du registre (inchangé).
- contenu 8 : le F0 et les deux F1 sont levés, plus de rubrique vide ; restent des détails de formulation.
- technique 9 : 14 pages x 4 largeurs (1440, 768, 390, 360) : 0 débordement, 0 erreur console, 0 requête en échec, 0 violation axe (toutes gravités) ; 47 liens sans mort interne.

## Corrections de REVISION-1 (vérifiées sur dist/, build postérieur aux sources)

| id | état | preuve |
|---|---|---|
| F0-1 | levé | « commerçant », « actes de commerce » : 0 occurrence |
| F1-1 | levé | texte avec curatelle sur accueil, /cabinet/domaines/ et page civil ; conforme à `site-actuel/textes/accueil.txt:67` |
| F1-2 | levé | « homologu » : 0 |
| F2-1 | levé | « Ce site n'enregistre aucune donnée… » |
| F2-2 | levé | « repris de son site », « cite aussi » : 0 ; « Le cabinet traite aussi les litiges familiaux. » |
| F2-3 | levé | « Droit des étrangers » a un texte ; l'ancre du héros y arrive (voir F3-b) |
| F2-4 | levé | entrée « est en ligne » absente |
| F2-5 | levé | équipe h1 puis h2 (25 px pour les trois), accueil h3, axe sans `heading-order` |
| F2-6 | levé | droit pénal, médiation et lien vers les domaines sur /cabinet/ |
| F2-7 | levé | citation entre guillemets, « Source : AVOCATS.BE » liée, « peut demander moins » |
| F2-8 | levé | captures d-01-hero et og.png : jambages du « U » visibles |
| F2-9 | levé | mesure aux 4 largeurs : seuls le lien d'évitement (42 px, hors écran) et le pied KYW (24 px) sous 44 px |

## Findings

Aucun F0, F1 ni F2. Chemins relatifs à `sites/themis-ambre-legacy/src/`.

### F3 finition (nouveaux)

- **F3-a** · `pages/mediation.astro` : la citation mise en chapeau commence sans contexte par « Les parties en conflit peuvent en effet ». Correction : « Les parties en conflit peuvent […], avec l'aide d'avocats, … ».
- **F3-b** · `data/site.ts` (`etrangers`) : « Avec les droits intellectuels, c'est l'une des disciplines plus récentes vers lesquelles le cabinet est tourné. » Phrase raide, sans terme de comparaison sur l'accueil. Correction : « Une discipline plus récente, vers laquelle le cabinet est tourné, comme les droits intellectuels. »
- **F3-c** · `data/site.ts`, `pages/droit-civil-et-entreprises.astro` : « redressement judiciaire » est le mot du site client ; la procédure belge s'appelle « réorganisation judiciaire ». Ne pas changer sans l'accord du cabinet : à confirmer avec le porteur.
- **F3-d** · `data/textes/actualites.txt` : l'article daté et signé affirme sans réserve « plus rapidement, à moindre coût » et dit « win-win ». Repris tel quel du cabinet : acceptable, à signaler au porteur (la signature de Me Canvat en 2018 précède aussi son serment de 2020, telle que publiée).

### F3 de la passe 1, non traités (hors périmètre de la révision)

- F3-1 « de l' aide juridique » (espace en trop, /honoraires/ et conditions générales).
- F3-2 « Vous avez un litige » sans « ? » sur l'accueil, « Litiges traités » sur /domaines/.
- F3-3 sous-navigation du cabinet sur quatre rangées à 390 px (h1 à 393 px).
- F3-4 taux horaire enfoui dans les conditions reproduites sur /honoraires/ (7 844 px à 390).
- F3-5 lien de la page civil et entreprises avec `?matiere=civil`.

## Contrôles passés

- Grep du § 9 : « expert-conseil » et « honoraire de résultat en cas de succès », dans les conditions publiées et reprises complètes (admis).
- Mention KYW, logo et `noindex` sur les 14 pages ; JSON-LD `LegalService` avec adresse sur l'accueil, sans horaires inventés.
- Formulaire : mise en garde au-dessus du bouton, champs obligatoires, téléphone exigé si rappel, message « Rien n'a été envoyé ».
- Sloplint sur 12 URL servies : 11 FAIL, tous de la règle 58 (densité de mots sur des pages de texte juridique), non retenus. REVISION-1 annonçait 0 FAIL : résultat non reproduit avec ces options (`--genre editorial`).
- Logo KYW absent de certaines captures pleine page : chargement paresseux, présent après défilement.

## Ce qui est bien (à ne pas casser)

1. Téléphone, adresse et « Demander un rendez-vous » au premier écran, bureau comme mobile.
2. Fiches d'avocats précises et sourcées, mentions légales complètes.
3. Sobriété sans cliché ni promesse de l'ancien site.

## À confirmer avec le porteur (repris de la passe 1)

SPRL (conditions générales) contre SRL (mentions) ; droits du portrait de Me Sohet ; portrait de Coralie Metzler surexposé ; taux horaire de 2018 non indexé.
