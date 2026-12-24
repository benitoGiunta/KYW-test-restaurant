# Revue portfolio · Avocats Evrard · passe 2

**Verdict : PUBLIABLE** (0 F0, 0 F1, 3 F2, 7 F3)

L'idée du site, lue sans DESIGN.md : un panneau routier à messages lumineux nomme neuf situations ; chacune mène à ce que fait le cabinet et au téléphone.

## Scores /10
- **Design : 7,5.** Système noir, jaune LED et bleu tenu sur les 18 pages ; les accents des titres du panneau entrent dans la ligne du dessus (F2-1).
- **Usabilité : 8.** Métier, deux adresses et appel visibles au premier écran (ligne à y 316-367 sur 390 x 844, 298-374 sur 360 x 640, 474-502 sur 1280 x 650).
- **Créativité : 7,5.** Signature propre au droit routier, sans cliché ; liste complète sans JS et en motion réduite (captures 390).
- **Contenu : 8.** Faits rattachés au dossier, règle de l'art. 29bis conditionnée, plus de note de rédaction ni de question adressée à une victime.
- **Technique : 8,5.** 0 erreur console, 0 réponse HTTP >= 400, 39 liens internes et 0 mort, 0 débordement à 1440, 1024, 390, 360 et 320, axe sans violation sérieuse ou critique.

## Corrections annoncées par REVISION-1 : vérification

| Finding | État | Preuve |
|---|---|---|
| F0-1 règle 29bis | corrigé | « Lorsqu’un véhicule automoteur est impliqué » sur victimes, matières, accueil |
| F0-2, F0-3 phrases inventées | corrigé | grep `dist/` : 0 |
| F0-4 sollicitation | corrigé | intitulés neutres (panneau, H1, listes, titres, descriptions) ; 0 question adressée au visiteur dans le texte ; `og.jpg` = logo seul |
| F1-1 notes de rédaction | corrigé | grep `dist/` : 0 |
| F1-2 identification au premier écran | corrigé | mesures ci-dessus, captures 1440 et 390 |
| F2-1 cibles 44 px | **partiel** | liens et boutons de texte OK ; les 9 points du panneau font 40 x 44 à 390 et 37 x 44 à 360 (F2-2) |
| F2-2 texte 17 px | corrigé | restent sous 17 px le bouton d'en-tête à 1440 (15 px) et le pied KYW (12 px), voir F3-6 |
| F2-3 contraste mention KYW | corrigé | couleur calculée rgb(95, 107, 112), axe sans violation de contraste |
| F2-4 « Accueil » | corrigé | en-tête à 1440 |

## Méthode
- `QA-revue2.md` et ses planches `home` et `matieres` (postérieures au `dist/`, `src/` non modifié depuis le build).
- Script ciblé : 18 pages à 1440, 1024, 390, 360, 320 (axe à 1440 et 390), premier écran, volet, Échap, motion réduite, sans JS.
- Texte extrait de `dist/` confronté à `dossier.md`, `donnees.json` et `site-actuel/textes/`.
- Grep du § 9 : « spécialiste » est prouvé par le site du cabinet (non recoupé à l'annuaire) ; « expert(ise) » désigne les médecins et l'expertise ; les `%` sont du CSS ou des URL.

## Findings

### F0 (bloquants)
Aucun.

### F1 (majeurs)
Aucun.

### F2 (mineurs)
**F2-1 · accents des capitales avalés sur le panneau** · `src/styles/base.css` (règle du message à points, `line-height: 0.98`)
- Preuve : `/matieres/` à 1440 et 390, l'accent du È de « MATIÈRES » se greffe sous le E de « LES » : on lit « LĘS MATIERES ». `/message/creances-impayees/` à 1440 : l'accent de « IMPAYÉES » se greffe sous « FACTURES ».
- Correction : `line-height` à 1,12 au moins sur ce message (valeur déjà posée en mobile dans `Panneau.astro:97`), puis recadrage 2x de « Les matières » et « Factures impayées » à 1440 et 390.

**F2-2 · points du panneau sous 44 px de large** (§ 8) · accueil
- Preuve : `button.voyant` 40 x 44 à 390, 37 x 44 à 360 (le seuil AA de 24 px est tenu). La mesure « 0 cible < 44 px » de REVISION-1 ne vaut pas pour eux.
- Correction : points sur deux rangs ou gouttière réduite pour atteindre 44 px de large.

**F2-3 · le lien « Code de déontologie » ouvre l'accueil d'avocats.be** (§ 7) · `src/data/site.ts:52`
- Preuve : `deontologie_url: 'https://avocats.be'` ; les données citent `https://avocats.be/fr/deontologie`.
- Correction : pointer vers la page du code, après avoir vérifié qu'elle répond.

### F3 (finitions)
- **F3-1** : Échap ne ferme pas le volet (`aria-expanded` reste `true` aux quatre fenêtres testées).
- **F3-2** : `dist/…/photos/vehicule.webp` (196 Ko) n'est citée par aucune page.
- **F3-3** : `/rendez-vous/` enchaîne « Appeler 083 611 081 » sur le panneau, le grand numéro et le bouton d'appel.
- **F3-4** : la liste des mentions donne l'e-mail sans le téléphone (il figure au pied de la même page).
- **F3-5** : page avocat, « Ordre : Reconnu par l’Ordre … depuis le 01/10/2004 » suit la ligne « Spécialité » et peut se lire comme la date du titre ; écrire « Avocat reconnu par… ». « cabinets flamands expérimentés » qualifie toujours des tiers.
- **F3-6** : bouton d'appel de l'en-tête à 15 px (1440) ; mention et « Réalisé par » du pied à 12 px (paquet partagé, à surcharger localement si souhaité).
- **F3-7** : axe « moderate » : `landmark-no-duplicate-contentinfo` (pied du site et pied KYW) et `region` sur `.barre-appel` à 390.

## Ce qui est bien (à ne pas casser)
1. La signature du panneau, avec pause, flèches, volet et liste de repli sans JS.
2. Le formulaire : mise en garde au-dessus du bouton, `mailto:`, ni partie adverse ni pièce jointe.
3. La retenue factuelle : aucun avis, chiffre commercial, tarif ni portrait inventé ; adresses, horaires et BCE conformes au dossier.

## Hypothèses
- La violation `color-contrast` de la « 404 » du QA vient de la réponse brute de `serve.mjs` pour une URL inconnue : `404.html` du site passe axe sans violation sérieuse.
- « Aller au contenu » et l'en-tête au milieu des captures pleine page sont des artefacts de capture.
- L'artefact de suivi prévu par `CLAUDE.md` n'a pas été publié par cet agent (tâche limitée à la revue dans le workflow).
