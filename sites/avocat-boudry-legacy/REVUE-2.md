# Revue legacy · Jean BOUDRY Avocats · passe 2

Verdict : **A_CORRIGER** (0 F0, 1 F1, 2 F2, 10 F3)

Idée du site : un registre typographique sobre (identité et appel à gauche, quatre matières réglées à droite), bandeau sombre, logo du cabinet, sans photo.

## Scores /10

- **Design 6** : hiérarchie nette et cohérente ; toutes les pages restent des listes à filets (planches `.shots-avocat-boudry-legacy-revue2/`).
- **Usabilité 7** : matières visiblement cliquables, recherche juste sur « garde » et « héritage » ; le barème est coupé à 320 px.
- **Créativité 4** : le registre et la recherche restent les seules idées.
- **Contenu 8** : factuel et complet (barème, débours, paiement, vie privée), sans invention ; deux passages sont confus.
- **Technique 8** : 12 pages à 320, 390, 768 et 1440 px : 0 erreur console, 0 requête en échec, 0 lien interne mort, un `h1` par page ; un débordement masqué à 320 px.

## Corrections de REVISION-1.md : vérification

| id | état | preuve |
|---|---|---|
| F0-1 barème, frais, débours | tenu (affichage à 320 px : voir F1-1) | cumuls 300/600, 1.650/4.050, 11.775/36.450 identiques à la source ; 5 % « de l’ensemble des frais » ; art. 4 repris |
| F1-1 lieux et 150 € | tenu | « Où rencontrer l’avocat » est séparé, déplacements à 0,50 € / km HTVA |
| F1-2 matières cliquables | tenu | soulignement permanent à 390 et 1440 px |
| F1-3 recherche | tenu | garde, héritage, pension, succession : famille seule ; suspension : urbanisme seul |
| F2-1 vie privée | tenu, voir F2-2 | finalités, destinataires, cookies présents |
| F2-2 conditions | tenu | art. 7, 9, 10, 12 présents, couverture RC sourcée (`fiche-legale.txt`) |
| F2-3 aide juridique | tenu | première partie de l’art. 13 avant la renonciation |
| F2-4 paraphrases | tenu | « pourraient », « fixés par le client » |
| F2-5 contact | tenu | 150 € TVAC et « sans obligation » au-dessus du formulaire |
| F2-6 prix sur l’accueil | tenu | h2 au corps des autres, phrase sur les frais |
| F2-7 SEO | tenu, voir F3-8 | canonical, `og:*`, JSON-LD `LegalService` sans horaires ; pas de canonical sur la 404 |
| F2-8 cibles et corps | tenu | aucun texte de `main` sous 17 px ; restent le lien en ligne « avocats.be » (dans une phrase) et le pied KYW (24 px) |

Autres contrôles : `noindex`, mention maquette, logo KYW sur les 12 pages ; grep § 9 : seules des occurrences sourcées (expert judiciaire, garanties, honoraire complémentaire, « 7 ans » de conservation) ; formulaire : mise en garde, 4 champs signalés à vide, « Rien n’a été envoyé » une fois rempli, 0 requête non GET ; menu mobile (cibles de 52 px, fermeture par Échap). La violation `color-contrast` de `QA-revue2.md` vient de la 404 brute de `serve.mjs` : `404.html` n’a que F3-1.

## Findings

### F0

Aucun.

### F1

**F1-1 · responsive · le barème est coupé à 320 px** (`src/styles/page.css:185`, `.bareme td { white-space: nowrap; }`, page `conditions-generales-et-tarifs/`)
- Preuve : la table fait 331 px et finit à x = 347 dans une fenêtre de 320 px ; `body` est en `overflow-x: clip`, donc aucun défilement. La capture montre « Maximu », « 2 » au lieu de « 20 % », « 1 » au lieu de « 15 % » et « 12 % », « 600,0 », « 36.450,0 », et « 3 % » absent. Des montants publiés sont lus faux (WCAG 1.4.10, déontologie § 2.7 et § 8). À 360 et 390 px, la table tient.
- Correction : sous 23rem, autoriser la première colonne à se resserrer (corps des cellules inchangé à 17 px, `padding` réduit, unités sur une ligne) ou empiler chaque tranche (libellé, puis minimum et maximum). Remesurer `getBoundingClientRect().right` de la table à 320 px : `scrollWidth` ne voit rien.

### F2

- **F2-1 · honoraire complémentaire confus** (`src/pages/conditions-generales-et-tarifs.astro:41`) : « dont sont déduits les honoraires de base déjà payés. Il s’ajoute à l’honoraire de base » se lit comme une contradiction (déduit ou ajouté ?). Correction : « Les honoraires de base déjà payés sont déduits du montant calculé selon le barème : seul le solde s’ajoute. L’honoraire de base reste dû dans tous les cas. »
- **F2-2 · texte interne visible dans la vie privée** (`src/pages/utilisation-et-vie-privee.astro:15`) : « La politique publiée par le cabinet (article 8) mentionne des cookies… » parle du cabinet à la troisième personne et renvoie à un article 8 absent du site. Correction : « Cookies : des cookies fonctionnels et un cookie de statistique et de mesure d’audience. Cette maquette n’en dépose aucun. »

### F3

- F3-1 : axe `landmark-no-duplicate-contentinfo` (moderate) sur les 12 pages, aux deux largeurs.
- F3-2 : à 320 px, « Autorité de protection des données » est coupé (x = 326 pour 320).
- F3-3 : « Liège, Huy, Verviers » n’affiche toujours que « Tribunal de première instance de Liège » (la source précise les divisions).
- F3-4 : « Selon le litige : négociation, médiation… » clôt toute la page urbanisme ; la source l’écrit pour les baux.
- F3-5 : sur « Le cabinet », les matières restent sans lien (liens de `main` : téléphone et contact).
- F3-6 : « rendez-vous » répété trois fois dans le bandeau final.
- F3-7 : pas de lien « Vie privée » près du bouton d’envoi.
- F3-8 : `og:image` est le logo blanc sur fond transparent (224 × 63, luminance moyenne 244) : invisible sur un aperçu de partage clair. Composer une image sur fond sombre.
- F3-9 : `twitter:card` absent sur 11 pages ; titre de la page famille à 75 caractères (audit).
- F3-10 : sur Contact, « selon les conditions » ne renvoie pas vers la page tarifs.

Non revérifié : F3-8 de la passe 1 (sloplint en mode `--url`).

## À signaler au cabinet (inchangé)

Renonciation générale à l’aide juridique (art. 13) ; alinéa de la politique de vie privée sur la transmission à des fins publicitaires, non repris par la maquette.

## Ce qui est bien (à ne pas casser)

1. Aucun contenu inventé ni cliché ; honoraires, frais et débours repris avec leurs montants exacts.
2. Matières soulignées en permanence et recherche par début de mot avec synonymes.
3. Téléphone au premier écran, corps à 17 px, formulaire étiqueté avec mise en garde, menu natif.
