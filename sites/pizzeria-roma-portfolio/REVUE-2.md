# Revue portfolio · Pizzeria Roma · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans relire DESIGN.md) : pizzeria de quartier en affiche crème, vert et orange, tirages de photos inclinés à attraper, carte de 94 plats lisible, signature « Buon appetito ! » ; la page Réserver, elle, régresse (titre rogné en grand écran).

Méthode : `QA-revue2.md` annoncé mais absent (aucune planche) ; `dist/` (02:53) postérieur à `src/` (`find -newer` vide) et à REVISION-1 (02:51). Serveur propre sur le port 4790 (PID 2515, arrêté). Scripts maison : axe-core complet à 2 positions de défilement + console + requêtes + débordement + `Range.right` des titres et du pied + `img.offsetWidth` contre l'intérieur du cadre, 6 pages x 1440/390/360 (18 cas) ; largeur du `h1` contre le cadre du héros à 7 largeurs (390 à 1920) sur 4 pages ; 5 captures par page (accueil, histoire, livraison, réservation à 1440 et 390 px, planches) ; texte du `dist/` extrait et confronté au dossier.

## Vérification des corrections annoncées (REVISION-1)
| id | annonce | constat |
|---|---|---|
| F1-1 photos / cadre | refusé (artefact) | **Confirmé.** `offsetWidth` de l'img = intérieur du cadre : 0 écart sur 18 cas ; captures (`home-390-0/1`, `histoire-390-2`, `livraison-390-1`) : photos pleines, marges égales. Refus justifié. |
| F2-1 finale mobile | corrigé | **Confirmé.** « Buon appetito ! » entier à 390 et 360 (`home-390-4`, `histoire-390-4`), 0 texte hors fenêtre sur tout `.footer *`. |
| F2-2 « Livré » | corrigé | **Partiel.** axe : plus aucun `color-contrast`, mais le mot est maintenant un `::before` (invisible à axe) en `#C2410C` à opacité 0,55, soit ≈ 2:1 : lisible et net en 1440 (`livre-1440.png`, flou 0,5 px), décoratif et `aria-hidden`. À 390 px les cartes le recouvrent à moitié (`livre-390.png`). F3. |
| F2-3 Contact | corrigé | **Corrigé mais régression** : nav « Réserver », `<title>` et h1 harmonisés, plus de « formulaire » ni de lien vers le site actuel ; en revanche le nouveau h1 « Réserver ou commander » est rogné (voir F1-2). |
| F2-4 texte | corrigé | **Confirmé** : « modestie » et « noms simples » absents du dist, « Du frais, du fait maison » en place. |
| F2-5 répétitions | partiel | **Partiel** : accueil et `/histoire/` ouvrent encore par la même phrase (« née début 2003… crise du Covid ») ; horaires encore 3 fois sur Réserver (bandeau, « Quand venir », pied). Annoncé comme tel. |
| F2-6 patrons | partiel | **Partiel** : 4 cartes remplacées par une liste compacte (`histoire-390-1`), eyebrows retirés, 2 italiques conservés ; 6 pictogrammes flottants du hero toujours là (annoncé). |
| F3-1 horaires | corrigé | **Confirmé** : « 11 h 30 à 14 h, 18 h à 22 h » sans retour à la ligne à 390 (`histoire-390-4`, `resa-liv-390`). |
| F3-2 coquilles | corrigé | **Confirmé** : « chair », « olives noires », « veau braisé » dans le dist. |

Aucune des 94 lignes de carte n'a été modifiée en dehors des 3 coquilles (build identique en prix ; non rejoué ligne à ligne, grep ciblé).

## Scores /10
- Design 7 : mêmes qualités qu'en passe 1, finale et photos nettes ; le titre rogné de Réserver déçoit (`h1-resa-1440.png`).
- Usabilité 7 : 0 cible < 24 px, 0 débordement à 1440/390/360 ; nav « Réserver » et bouton « Commander » mènent à la même page.
- Créativité 6,5 : inchangée (tirages, pictogrammes ; schéma reconnaissable).
- Contenu 7 : une répétition et une page Contact plus honnêtes ; une promesse « table par téléphone » non prouvée.
- Technique 7 : 0 erreur console, 0 requête en échec, 0 lien mort (5 internes uniques, 200), axe : 2 violations modérées par page ; mais h1 rogné de 1281 à 1920 px.

## Findings

### F0 bloquant
Aucun. Build OK, mention « Maquette KYW, certaines données sont illustratives », 1 logo KYW, `noindex, nofollow`, `lang="fr"`, 1 `h1` sur les 6 pages ; aucun fait faux.

### F1 majeur
- **F1-2 (nouveau, introduit par la révision) Titre de `/reservation/` rogné en grand écran.** `.hero--page h1` est en `white-space: nowrap` et `flex: 0 0 min-content` (`styles/base.css:202`) ; « Réserver ou commander » fait 1 260 px à 1440 (1 322 à 1920) dans un héros `overflow: clip` de 1 152 px : le « R » et le « r » final sont coupés des deux côtés (`h1-resa-1440.png` ; `Range` 90 à 1350 pour un cadre visible 144 à 1296 ; même chose à 1536 et 1920 ; juste à 1280, correct à 1024 et en dessous). Invisible à `scrollWidth` et à axe. Correction : autoriser le retour à la ligne pour ce titre (`white-space: normal` ou `flex-basis: 100%`) ou revenir à un titre court (« Réserver ») ; vérifier `Range.left/right` du h1 contre le héros à 1280, 1440, 1536, 1920.

### F2 mineur
- **F2-7 Phrase non prouvée** (`reservation.astro`, lead) : « Le plus direct est de téléphoner, pour une table comme pour une commande ». Le dossier dit : réservation par formulaire de contact + téléphone pour commander ; rien ne prouve que le téléphone prend les tables. Correction : « Pour commander, appelez le +32 81 73 49 38 » et marquer la réservation de table comme à confirmer, ou garder la phrase en la faisant valider.
- **F2-5 (reste) Répétitions.** Mêmes deux phrases d'ouverture sur l'accueil (« née début 2003… Covid ») et `/histoire/` ; « Plus de 20 ans d'expérience » juste sous « plus de vingt ans » (histoire, `histoire-1440-2`) ; horaires 3 fois sur Réserver. Correction : teaser d'une phrase différente sur l'accueil ; retirer « Plus de 20 ans » de la liste ; ne garder que « Quand venir » et le pied.
- **F2-6 (reste) Patrons.** 6 pictogrammes flottants autour du hero (`home-1440-0`) ; nav « Réserver » et bouton « Commander » vers la même URL. Correction : garder 3 pictogrammes, fusionner le libellé du bouton avec la nav ou pointer le bouton vers `tel:`.

### F3 finition
- **F3-3 (non traité par la révision) Axe modéré sur chaque page** : `landmark-no-duplicate-contentinfo` (`.footer` + `kyw-footer`) et `region` (`.marquee`) ; correction côté site seulement (`.footer` en `<section aria-label>`, marquee dans `role="region"` nommé), sans toucher à `packages/kyw-footer`.
- **F3-5 Apostrophes droites** (« L'art », « n'existe », « Pizzeria dans… ») : 0 à 3 par page ; remplacer par U+2019 (le titre de la 404 et la carte « Prêt à l'arrivée » sont déjà en U+2019 ailleurs, d'où l'incohérence).
- **F3-6 « Livré » à 390 px** recouvert à moitié par les cartes et à ≈ 2:1 sur fond clair ; descendre le mot ou l'éclaircir, ou le retirer en mobile.

## Ce qui est bien (ne pas casser)
1. Photos : cadres pleins, légendes manuscrites cohérentes, aucune bande blanche à 390 et 1440 px.
2. Finale « Buon appetito ! » et horaires typographiquement corrects (« 11 h 30 à 14 h »), mention KYW et logo uniques, noindex partout.
3. Carte de 94 plats et page Livraison (quartiers, seuils 2 et 3 plats) fidèles au dossier, 0 console en erreur, 0 lien mort.
