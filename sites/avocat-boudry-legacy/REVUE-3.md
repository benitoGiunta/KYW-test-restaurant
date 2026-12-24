# Revue legacy · Jean BOUDRY Avocats · passe 3

Verdict : **A_CORRIGER** (0 F0, 0 F1, 1 F2, 10 F3)

Les trois corrections de REVISION-2.md tiennent. Reste un texte coupé à 320 px : `PUBLIABLE` exige 0 débordement.

Idée du site : un registre typographique sobre (identité et appel à gauche, quatre matières réglées à droite), bandeau sombre, logo du cabinet, sans photo.

## Scores /10

- **Design 6** : hiérarchie nette et cohérente ; les pages restent des listes à filets (`.shots-avocat-boudry-legacy-revue3/`).
- **Usabilité 8** : le barème se lit désormais de 320 à 1440 px ; reste un lien rogné à 320 px.
- **Créativité 4** : le registre et la recherche restent les seules idées.
- **Contenu 8** : factuel, sans invention ; les deux passages confus sont clairs.
- **Technique 8** : build OK ; 12 pages à 320, 344, 360, 369, 390, 768 et 1440 px : 0 erreur console, 0 requête en échec ou externe, 0 lien interne mort, 0 cookie ni stockage, un `h1` par page.

## Corrections de REVISION-2.md : vérification

| id (passe 2) | état | preuve |
|---|---|---|
| F1-1 barème à 320 px | tenu | bord droit de la table à 304 px pour 320, 328/344, 344/360, 353/369, 374/390 ; 0 cellule débordante ; corps 17 px ; captures à 320, 360, 369 et 390 px lues (montants et taux entiers) ; les 27 montants et taux de la page figurent dans les textes source |
| F2-1 honoraire complémentaire | tenu | « déduits du montant calculé selon le barème : seul le solde s’ajoute » ; conforme à l’art. 2 (« dont à déduire les montants payés à titre d’honoraire de base ») |
| F2-2 texte interne, vie privée | tenu | « article 8 » retiré ; finalités des cookies conformes à la source ; « Cette maquette n’en dépose aucun » vérifié (0 cookie, 0 stockage) |

Autres contrôles : `noindex`, mention maquette, pied KYW et `lang` sur les 12 pages (logo chargé, 110 px) ; grep § 9 : seules des occurrences sourcées (expert, garanties, honoraire complémentaire, « 7 ans » de conservation). La violation `color-contrast` de `QA-revue3.md` vient de la 404 racine renvoyée par `serve.mjs`, pas de la `404.html` du site. Formulaire, recherche et menu non rejoués : la révision n’a touché que la page tarifs, la page vie privée et une règle `.bareme` sous 23rem.

## Findings

### F0 et F1

Aucun.

### F2

- **F2-1 · lien coupé à 320 px** (`utilisation-et-vie-privee/`, `src/pages/utilisation-et-vie-privee.astro`, lien « Autorité de protection des données » ; était F3-2 en passe 2)
  - Preuve : le texte va jusqu’à x = 326 dans une fenêtre de 320 px ; `html` et `body` sont en `overflow-x: clip`, donc aucun défilement et le « s » final est rogné (capture mobile 320 px).
  - Reclassé F2 : le critère de publication demande 0 débordement (WCAG 1.4.10).
  - Correction : autoriser le retour à la ligne de ce lien (`.cible` en `inline-flex` ou insécable : `white-space: normal; min-width: 0; max-width: 100%`), puis remesurer par `Range.getClientRects()` (`scrollWidth` reste à 320).

### F3 (hors blocage)

Inchangés depuis la passe 2 (fichiers non modifiés ou recontrôlés) :
- F3-1 : axe `landmark-no-duplicate-contentinfo` (moderate) sur les 12 pages.
- F3-3 : « Liège, Huy, Verviers » n’affiche que « Tribunal de première instance de Liège ».
- F3-4 : « Selon le litige : négociation, médiation… » clôt toute la page urbanisme.
- F3-5 : sur « Le cabinet », les matières restent sans lien.
- F3-6 : « rendez-vous » répété trois fois dans le bandeau final.
- F3-7 : pas de lien « Vie privée » près du bouton d’envoi.
- F3-8 : `og:image` est toujours le logo blanc sur fond transparent.
- F3-9 : `twitter:card` absent ; titre de la page famille à 75 caractères.
- F3-10 : sur Contact, « selon les conditions » ne renvoie pas vers la page tarifs.

Nouveau :
- F3-11 : à 369 px, « Total cumulé à 300.000,00 € » se casse en trois lignes avec « à » seul. Lier « à » au montant par une espace insécable ou élargir le seuil d’empilement.

## À signaler au cabinet (inchangé)

Renonciation générale à l’aide juridique (art. 13) ; alinéa de la politique de vie privée sur la transmission à des fins publicitaires, non repris par la maquette.

## Ce qui est bien (à ne pas casser)

1. Aucun contenu inventé ni cliché ; honoraires, frais et débours repris avec leurs montants exacts.
2. Barème empilé lisible sous 23rem, inchangé au-dessus.
3. Téléphone au premier écran, corps à 17 px, aucune requête externe, aucun cookie.
