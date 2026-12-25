# Revue legacy · Cabinet d’avocats STUBLA · passe 1

Verdict : **BLOQUANT** (2 F0, 1 F1, 3 F2, 7 F3)

Lecture en une ligne de l’idée du site (sans avoir lu DESIGN.md) : un cabinet de fiscalistes présenté comme ses bureaux, blanc cassé, bleu pétrole, serif, et un cadre mouluré double qui reprend les boiseries.

Scores /10 :
- design 7 : hero sur la vraie pièce et cadre mouluré cohérents (planche accueil) ; pages intérieures sages, titre doublé en fin de liste.
- usabilité 8 : téléphone et adresse au premier écran des 11 pages de 320 à 1440 px et en 844x390, ancres à 72 px sous un en-tête de 72 px, retour arrière exact.
- créativité 6 : un seul motif (la moulure), le reste est une liste à deux colonnes.
- contenu 6 : fidèle au cabinet, mais le résumé des honoraires perd des conditions qui changent le prix.
- technique 9 : axe 0 violation (11 pages x 390 et 1440), 0 débordement, 0 erreur console, CLS 0, LCP mobile 976 ms, sloplint 0 FAIL par page (journaux de la construction).

## Findings

### F0

**F0-1 · deontologie · Base de l’honoraire de résultat tronquée** (`src/pages/contact.astro:57`)
- Site : « … sur base des montants récupérés ou des dettes évitées. »
- Source (CG 6.6, et la page Conditions générales du site) : « … des montants récupérés ou des dettes évitées, **en principal et intérêts, majorés des amendes, pénalités ou accroissements** ».
- En fiscal, amendes, accroissements et intérêts pèsent lourd : le résumé annonce une assiette plus petite que la vraie (déontologie § 2.7 et § 5).
- Correction : reprendre la phrase source entière.

**F0-2 · deontologie · Conditions de prix perdues dans le même bloc** (`src/pages/contact.astro:56` et `:58`)
- La majoration d’urgence a disparu. CG 6.3 : « Ce taux sera, par exemple, majoré en cas de demande d’intervention en urgence. » Le site définit les prestations urgentes sans dire qu’elles sont majorées (il dit seulement « ajusté à la hausse ou à la baisse »).
- Correction : ajouter « Le montant est notamment majoré en cas de demande d’intervention en urgence. » avant la définition.
- Le forfait de 10 % ne dit pas ce qu’il couvre. CG 6.4 : fonctionnement du cabinet, ouverture, gestion et clôture du dossier, courriers, fax, e-mail, téléphonie, photocopies, déplacements et parking.
- Correction : ajouter cette couverture à côté du 10 % (déontologie § 2.7).

### F1

**F1-1 · deontologie · « Expertises » comme intitulé des matières** (`src/data/site.ts:22`, `index.astro:16` et `:34`, `expertises-…astro:6-7`)
- Visible dans le menu, les H1 et H2, le bouton « Voir les expertises » et le title.
- La déontologie § 3 retient « matières » ou « domaines d’intervention » ; `donnees.json` classe le vocabulaire d’expertise du site actuel parmi les choses à ne pas reprendre.
- Classé F1 et non F0 : c’est le nom de rubrique du cabinet, sans « expert en » attribué à une personne.
- Correction : libellés « Matières » (« Matières en droit fiscal et droit patrimonial », « Voir les matières »). L’URL peut rester.

### F2

**F2-1 · « 13. Rgpd » sur les Conditions générales** (`src/data/site.ts:7`)
- `phrase()` met la capitale avant `.replace(/rgpd/g,'RGPD')`, qui ne trouve donc plus « Rgpd » (texte de `dist/…/conditions-generales/`).
- Correction : `/rgpd/gi`.

**F2-2 · Titre « Matières civiles et commerciales » doublé** (`src/data/site.ts:55-57`, accueil et page des matières)
- Le titre de groupe et le titre de la seule ligne sont identiques (planche bureau et mobile m-04), et l’accueil ajoute « Pour les clients du cabinet. », qui n’informe pas.
- Correction : un seul titre (groupe sans H3, ou groupe « Autres matières ») et le texte « Maître Urbain accompagne les clients du cabinet en ces matières. ».

**F2-3 · Matière de la fiche de Me Stubla absente de l’index** (accueil et page des matières)
- « Responsabilité civile professionnelle en matière fiscale » ne figure que sur la page Équipe, alors que « Matières civiles et commerciales », propre à la fiche de Me Urbain, a sa section dans l’index (déontologie § 9.7).
- Correction : ajouter l’entrée avec « Me Fatmir Stubla » seul, sans texte inventé.

### F3

- **F3-1** « nous vous conseillons, assistons, négocions et défendons » (`site.ts:42`) : « nous vous négocions » est incorrect (faute reprise de la source). Proposition : « nous vous conseillons, assistons et défendons, et négocions pour vous ».
- **F3-2** Chèques-entreprises (`equipe.astro`, `expertises-…astro`) : « peuvent financer l’assistance » est plus fort que « Vous pouvez bénéficier de chèques-entreprises pour l’assistance ». La fiche cheques-entreprises.be (200) ne nomme que Me Stubla, alors que la page des matières écrit « les avocats du cabinet » comme la source : noter `a_verifier`.
- **F3-3** Formulaire (`page.css:161`) : le H2 « Écrire au cabinet » touche le premier libellé, et les aides vides (`min-height: 1lh`) creusent de grands blancs entre les champs (capture contact 1440 et 390).
- **F3-4** `og.jpg` montre la statuette à balance (Thémis) sur la cheminée et le mur de reliures : recadrer l’image de partage.
- **F3-5** `twitter:card` absent partout ; description de Cookies de 31 caractères (audit).
- **F3-6** Lien « Réalisé par » du pied KYW : 24 px de haut (cible 44 px, à surcharger dans la feuille du site).
- **F3-7** À confirmer par le cabinet, sans corriger : « barreau de Namur » (CG) contre « Namur-Dinant » (Mentions) ; titres 5 et 6 identiques et double numéro 8 dans la politique de vie privée.

## Alertes jugées

- Titres en question (vie privée 2, 7, 8) : titres juridiques neutres du cabinet, pas de défaut.
- « Matières préférentielles » : confirmé à l’annuaire AVOCATS.BE pour Me Stubla (5 matières identiques, consulté le 25/12/2026). Me Urbain : « Accepte l’aide juridique », confirmé, et aucune préférentielle.
- « expert agréé » : mots exacts du cabinet, attribués au seul Me Stubla. La fiche cheques-entreprises.be confirme ses compétences transmission et création, sans le mot « agréé » ; reste en `a_verifier`.
- « succès » : clause d’honoraire de résultat, en complément, dans le bloc de la méthode de base (voir F0-1).
- Pied KYW : 17 px calculé. Polices tierces : 0. Liens avocats.be : 200.

## Contrôles passés

- Couples avocat ↔ matière : restructuration et transmission (les deux), civil et commercial (Me Urbain seule) conformes aux fiches ; seul écart : F2-3.
- Mentions : SRL, les deux avocats et leur barreau, les deux BCE, adresse, `tel:`, `mailto:`, Ordre, code de déontologie et protection des données présents.
- 15 actualités : dates et intitulés conformes à la source (le second intitulé du 22/04/2020, doublon de celui du 14/02/2022, n’est pas repris).
- Formulaire : mise en garde présente, bouton désactivé sans JavaScript, 0 requête à l’envoi.
- Tab et Maj+Tab à 390, 900 et 1440 : aucun focus sous l’en-tête (à 900, le bas du champ message dépasse l’écran sans être masqué).

## Ce qui est bien (à ne pas casser)

1. Le cadre mouluré et la vraie photo du bureau : identité propre au cabinet, sans image de banque.
2. Le premier écran à toutes les largeurs : nom, ville, adresse et téléphone visibles, en-tête et ancres réglés au pixel.
3. La retenue du texte : « spécialisé », « garantie » et la satisfaction client du site actuel sont écartés ; l’aide juridique n’est attribuée qu’à Me Urbain.
