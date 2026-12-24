# Revue legacy · Terra Law · passe 1
Verdict : BLOQUANT (1 F0, 1 F1, 1 F2, 4 F3)

Lecture en une ligne de l'idée du site (avant DESIGN.md) : le site actuel remis au net, bleu nuit, photos du cabinet dans un cadre à grands angles opposés, annuaire direct des avocats et liste complète des matières.

Scores /10 :
- Design 7,5 : identité tenue (`home/planche.png`, `404-site/planche.png`, `cible/sheet1440.png`) ; les pages intérieures sont très sobres.
- Usabilité 7 : mobiles et e-mails directs, ancres justes (`scrollY` vérifié, titre à 112 px), menu et Échap corrects ; impasse pour Lucas Conroux, aucun numéro sur l'accueil.
- Créativité 6 : un seul geste propre (le cadre), le reste est une composition classique.
- Contenu 8 : textes rattachés au site du cabinet, aucun chiffre, avis ni montant ; un libellé de matière dépasse la source.
- Technique 9 : axe 0 sur 15 pages à 390 et 1440, 0 erreur console, 0 débordement de page de 320 à 1440, 0 lien interne ou ancre morts, CLS 0, sloplint render 0 FAIL 0 WARN (9 URL).

## Contrôles de déontologie
- Contrôle métier (`QA-revue1.md`) : aucune ALERTE. La ligne § 9 « litiges lors de l'exécution / Expertise » est un intitulé de situation du cabinet (`fr_matieres.txt` l. 28-29) : conforme.
- Couples avocat ↔ matière (script, fiches et page Matières contre `donnees.json`) : 43 couples sur les fiches, 0 en trop, 0 manquant ; 40 sur la page Matières (les 3 matières propres à L. Anciaux en sont absentes, comme prévu au dossier). Contre le texte source : un écart (R1). « Droit locatif » de J. Bouillard est prouvé par sa bio (« contentieux locatif »).
- Tarifs : aucun montant sur le site, aucun publié par le cabinet. Paragraphes Honoraires et Aide juridique conformes (§ 5 et § 6).
- Mentions contre le § 7 : SRL, adresse, BCE et TVA, 4 numéros d'entreprise, 8 avocats avec barreau, mobiles et e-mails en `tel:`/`mailto:`, les deux Ordres, `https://avocats.be/deontologie` (200), vie privée (0 cookie et 0 stockage mesurés). Aucun manque.
- Formulaire : mise en garde au-dessus du bouton ; JS coupé, bouton désactivé et Entrée n'envoie rien ; `mailto:` encodé (« Zoé & fils » intact) ; aucun « envoyé ».

## Findings

### R1 · F0 · deontologie · « Droit administratif et communal » attribué à S. Baudoin
- Où : `src/data/donnees.json` l. 134-140 (matières de Sophie Baudoin) et liste `avocats` de la matière, rendus sur `/avocats/sophie-baudoin/` et dans « Avec … » de `/matieres/#droit-administratif-et-communal`.
- Preuve : `site-actuel/textes/fr_avocats_sophie-baudoin.txt` dit « droit administratif » ; 0 occurrence de « communal » ; son bloc « Spécialités » (Marchés publics, Droit immobilier, Droit de la construction, Urbanisme) ne le contient pas ; l'annuaire dit « Droit administratif ». Déontologie § 3 (v2) : un libellé composé dont la source ne prouve qu'une partie se réduit à la partie prouvée. La page Matières la place ainsi en face de « Droit public communal », « Compétences communales » et « Litiges en matière de taxation communale ».
- Correction attendue : « Droit administratif » sur sa fiche ; dans la section de la page Matières, « Sophie Baudoin (droit administratif) » ou la retirer de cette liste. Les autres avocats de la liste sont prouvés : ne pas les toucher.

### R2 · F1 · parcours faux pour Lucas Conroux
- Où : `src/pages/contact.astro` l. 21 ; `src/components/RendezVous.astro` l. 3 (`filter((a) => a.email)`) ; `src/pages/avocats/[slug].astro` l. 24.
- Preuve : `/contact/` affiche « Par le formulaire ci-dessous ou à l'adresse du cabinet. » sous Lucas Conroux, mais la liste des destinataires ne compte que 7 noms sans lui (options lues dans le navigateur). Sa fiche propose « Contacter le cabinet », qui mène à cette page sans aucun moyen de le joindre à distance.
- Correction attendue : retirer « Par le formulaire ci-dessous » ; dire seulement ce qui existe (adresse du cabinet). Renommer le bouton de la fiche (« Adresse du cabinet »). Ne pas inventer d'e-mail ni de standard.

### R3 · F2 · aucun numéro de téléphone sur l'accueil
- Où : `src/pages/index.astro` (hero et section « Les associés », l. 23-28).
- Preuve : `tel:` absent de la page à toutes les largeurs (1440x900, 1280x720, 1024x700, 390, 360, 320) ; § 8 : appeler est le premier parcours. Le cabinet n'a pas de numéro général.
- Correction attendue : afficher le mobile publié sous chacun des trois associés (liens `tel:`, cible 44 px), sans en désigner un comme numéro du cabinet.

### R4 · F3 · chapeau sous le mauvais titre
- `src/pages/index.astro` l. 23-28 : la présentation du cabinet (« Nous offrons une large gamme de services… ») sert de texte à « Les associés » (`home/planche.png`, `d-02-scroll`). La placer avant le titre ou dans son propre bloc.

### R5 · F3 · espaces sécables avant ponctuation
- `src/pages/contact.astro` l. 48 (« de Namur ; ») et l. 49 (« ce cadre : ») : mettre `&nbsp;`.

### R6 · F3 · guillemets de publications
- `src/data/publications.json` l. 15 : « Le « stop béton« , … » ; fermer par » et retirer les espaces avant virgule (même défaut sur la fiche Baudoin, « la Justice ? » , »). La coquille vient du site du cabinet : la noter aussi en `a_verifier`.

### R7 · F3 · pied KYW à 12 px
- Mesure : `.kyw-footer__note` et « Réalisé par » à 12 px sur les 15 pages (§ 8 : 17 px). Composant partagé `packages/kyw-footer` : à traiter par une surcharge de taille dans le CSS du site si la règle du lot le demande, sans repeindre le bandeau.

## Ce qui est bien
1. Aucune note de travail, aucun contenu illustratif, aucun montant ; les bios retirent les formulations datées ou interdites (« spécialisés », « régulièrement »).
2. Contact : un mobile et un e-mail par avocat, formulaire honnête qui prépare un message et le dit.
3. Socle technique propre : axe 0, CLS 0, mouvement réduit respecté (0 animation, 0 élément masqué), aucune police tierce.

## Non vérifié
`https://kyngroup.be` (lien du paquet KYW) n'a pas répondu depuis cet environnement (code 000).

Mesures : scripts du scratchpad préfixés `terra-law-legacy-`, journaux `.logs/terra-law-legacy-{mesure,comport,liens,couples}.log`, captures ciblées `.shots-terra-law-legacy-revue1/cible/`. Serveur arrêté par son PID.
