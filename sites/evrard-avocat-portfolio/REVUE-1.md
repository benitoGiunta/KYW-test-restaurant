# Revue portfolio · Avocats Evrard · passe 1

**Verdict : BLOQUANT**

L'idée du site, lue sans DESIGN.md : un panneau routier à messages lumineux fait défiler neuf situations (tribunal de police, vitesse, alcool, accident…), et chacune mène à la réponse du cabinet et au téléphone.

## Scores /10
- **Design : 7.** Système tenu sur toutes les pages (noir, jaune LED, bleu signalisation, titres condensés), lisible à 1440 comme à 390 (`v-hero-d`, planches `home` et `matieres`).
- **Usabilité : 6.** Appel et rendez-vous sont partout. Le premier écran ne dit ni le métier en toutes lettres ni la ville, et les liens font 30 à 34 px de haut.
- **Créativité : 7,5.** Le panneau est une signature propre au droit routier, sans cliché du métier. Il reste utilisable en motion réduite et sans JS (liste).
- **Contenu : 5.** Ancré dans le dossier, mais une règle de droit est fausse, deux phrases sont inventées et des notes de rédaction restent visibles.
- **Technique : 8.** 18 pages, 0 erreur console, 0 lien ni ressource interne en échec, CLS 0, LCP mobile 1,1 s, 0 débordement à 1440, 390 et 320.

## Méthode
- Base : `QA-revue1.md` et les planches `home` et `matieres`.
- Captures ciblées : 11 pages en 1440 et 390, contrôle de largeur en 320, motion réduite, sans JS, panneau ouvert, menu mobile, formulaire vide.
- Texte extrait de `dist/` et comparé à `donnees.json`, `dossier.md` et `site-actuel/textes/`.
- Grep du § 9 : « spécialiste » est prouvé par le site du cabinet ; « expert », « expertise », « expérimentés » et les `%` d'URL ou de CSS ne sont pas des manquements (sauf F3-5).

## Findings

### F0 (bloquants)

**F0-1 · deontologie · règle de droit inexacte** · `src/data/site.ts:68`
- Preuve : « Les piétons, les cyclistes et les passagers bénéficient d'une indemnisation automatique de leurs préjudices corporels, sans qu'une responsabilité doive être démontrée. » Cette phrase apparaît sur `/victimes/`, `/matieres/`, le volet d'accueil et `/message/accident-avec-blesse/`.
- La condition a disparu : il faut qu'un véhicule automoteur soit impliqué (loi du 21/11/1989, art. 29bis). Un cycliste qui tombe seul n'est pas couvert. Le site client le dit : « lorsqu'un véhicule automoteur soumis à l'obligation d'assurance automobile est impliqué ».
- Correction : « Lorsqu'un véhicule automoteur est impliqué, les piétons, les cyclistes et les passagers bénéficient… ».

**F0-2 · T-invente · services couverts par le forfait** · `src/pages/honoraires.astro:27`
- Preuve : « Ils couvrent les démarches de recouvrement convenues avec vous. » Aucune trace dans `site-actuel/textes/` ni dans `donnees.json`. Le site client dit seulement : « nos tarifs sont forfaitaires afin de vous éviter toute surprise ».
- Correction : supprimer la phrase.

**F0-3 · T-invente · procédure avant le premier rendez-vous** · `src/pages/honoraires.astro:21`
- Preuve : « Vérifiez vos contrats d'assurance avant le premier rendez-vous et signalez-le au cabinet. » Le cabinet ne publie aucune consigne de ce type.
- Correction : supprimer la phrase.

**F0-4 · deontologie § 2.6 · sollicitation de personnes en état de faiblesse** · `src/data/site.ts:82-84`, `src/pages/victimes.astro:10-11`
- Preuve : le panneau affiche en très grand « Victime d'un accident ? », « Blessé dans un accident ? » et « Un proche est mort sur la route ? », avec « Appeler le cabinet » juste dessous. Ce sont aussi des H1 (`d-message_accident_mortel_.png`, `m-victimes_.png`).
- C'est proche de l'exemple interdit (« Vous venez d'avoir un accident ? Appelez-nous »). La signature du gabarit ne lève pas la règle.
- Correction : intitulés nominaux et neutres sur le panneau, les H1, les listes et les descriptions : « Accident de la circulation : les victimes », « Accident avec blessé », « Accident mortel : les droits des proches ». Pour rester cohérent, passer aussi les six autres situations en intitulés (« Tribunal de police », « Excès de vitesse »…).

### F1 (majeurs)

**F1-1 · notes de rédaction visibles sur le site du cabinet** (§ 1 : aucune étiquette de réserve)
- Preuves :
  - « Aucun montant n'est publié par le cabinet : posez la question au téléphone. » (`honoraires.astro:14`)
  - « Le droit de la famille figure aussi parmi les matières annoncées par le cabinet » (`matieres.astro:15`)
  - « (numéro affiché par le cabinet) » et « (selon le cabinet) » (`mentions.astro:14` et `:17`)
  - « Selon la Banque-Carrefour des Entreprises : … » (page avocat, `site.ts:28`)
  - « Ce site de maquette n'envoie aucune donnée » et « Images : Reprises du site actuel du cabinet. » (`mentions.astro:19-20`)
- « (selon le cabinet) » fait douter du titre de spécialiste.
- Correction : retirer les parenthèses et les attributions. Honoraires : « Pour connaître les honoraires, contactez le cabinet. » Famille : « Le cabinet traite aussi le droit de la famille : renseignez-vous par téléphone. » Ordre : « Reconnu par l'Ordre … depuis le 01/10/2004. » Données : « Le site n'envoie aucune donnée : le formulaire ouvre votre messagerie. » Supprimer la ligne Images.

**F1-2 · le premier écran n'identifie pas le cabinet** (§ 8) · accueil
- Preuve : `v-hero-d.png` et `v-hero-m.png` montrent le logo, le panneau et les boutons. Le H1 « Avocats Evrard, à Assesse et à Namur : droit de la circulation routière… » est en `sr-only` (1 × 1 px). Ni Assesse, ni Namur, ni l'adresse ne sont visibles.
- Correction : rendre visible sous le panneau (avant les points à 390 px) une ligne du type « Avocat en droit de la circulation routière · Mianoye 11, Assesse · Rue de Bruxelles 57, Namur ».

### F2 (mineurs)

**F2-1 · cibles sous 44 px à 390 px** (§ 8)
- Preuve : liens du pied à 30 px, « Voir « … » » (matières) et « Voir sur la carte » à 34 px, lien de matière des pages `message` à 34 px, « Revenir à l'accueil » à 34 px.
- Correction : `min-height: 44px` en `inline-flex`.

**F2-2 · texte sous 17 px** (§ 8)
- Preuve : 15 px sur la navigation, le pied, l'aide du panneau et surtout la mise en garde de confidentialité du formulaire (`.garde`).
- Correction : au moins 17 px pour la mise en garde, l'aide et le contenu du pied.

**F2-3 · contraste de la mention du pied KYW**
- Preuve : axe « serious » sur la 404, `.kyw-footer__note` à 4,36:1 (#6b787d sur #fbfaf8, requis 4,5:1). Le composant est le même sur toutes les pages.
- Correction : surcharger la couleur dans les styles du site (par exemple #5f6b70), sans toucher au paquet partagé.

**F2-4 · « Le panneau » dans la navigation** · `components/Header.astro:5`
- Preuve : le nom interne de la signature sert de libellé au lien d'accueil (planche `home`, menu mobile `v-menu-m.png`). Un visiteur ne le comprend pas.
- Correction : « Accueil ».

### F3 (finitions)
- **F3-1** : Échap ne ferme pas le volet du panneau (`aria-expanded` reste `true`, `v-esc-d.png`). Ajouter la touche et rendre le focus au panneau.
- **F3-2** : `public/photos/vehicule.webp` (196 Ko) part dans `dist/` sans être utilisée. La supprimer.
- **F3-3** : `/rendez-vous/` répète le numéro trois fois d'affilée (panneau « Appeler 083 611 081 », grand numéro, bouton). Titrer le panneau « Rendez-vous ».
- **F3-4** : la liste des mentions donne l'e-mail sans le téléphone (§ 7), présent seulement dans le pied. L'ajouter.
- **F3-5** : « cabinets flamands expérimentés » (repris du client) qualifie des tiers ; écrire « des cabinets flamands ».

## Ce qui est bien (à ne pas casser)
1. La signature du panneau : bouton Pause, flèches, points, volet avec la réponse, liste complète en motion réduite et sans JS.
2. Le formulaire : mise en garde exacte au-dessus du bouton, `mailto:` sans envoi par le site, aucune partie adverse ni pièce jointe demandée.
3. La retenue factuelle : aucun avis, chiffre, tarif ni portrait ; deux adresses, horaires et BCE conformes au dossier.

## Hypothèses
- F0-4 relève d'une lecture stricte du § 2.6 : une question adressée à une victime ou à un proche en deuil, suivie d'un appel à téléphoner, compte comme sollicitation.
- Les messages de validation en anglais sur `v-form-err.png` viennent de la langue du navigateur de test ; ils ne sont pas comptés.
- Le « Aller au contenu » visible au milieu des captures pleine page est un artefact de capture ; il n'est pas compté.
