# Revue legacy · Helius Avocats · passe 2

Verdict : A_CORRIGER (0 F0, 1 F1, 0 F2, 6 F3)

Lecture en une ligne de l'idée du site : un cabinet de droit administratif et immobilier présenté sobrement, qui ouvre sur une porte entrouverte sur sa salle de réunion et range ses six matières avec les avocats concernés.

## Scores /10
- Design : 7. Logo désormais lisible (130 x 60 au bureau, 96 x 44 au téléphone, `og.jpg` refaite) ; composition calme, une seule photo de lieu en tête.
- Usabilité : 7. Page matières remise dans l'ordre, ancres et Maj+Tab corrects ; le bouton Menu recouvre le téléphone et l'adresse de 353 à 378 px.
- Créativité : 5. Une seule signature (la porte), puis deux colonnes répétées.
- Contenu : 8. Textes du cabinet, aucun fait inventé, page Cookies alignée sur le fait technique.
- Technique : 8. 0 violation axe sur les 9 pages à 390 et 1440, 35 liens et ancres internes sans mort, 0 erreur console, JSON-LD présent, sloplint 0 FAIL.

## Vérification des corrections de REVISION-1
| Annonce | Résultat | Preuve |
|---|---|---|
| F1-1 cookies | tenue | « Ce site ne dépose aucun cookie. » sur `/cookies/` ; `document.cookie`, localStorage et sessionStorage vides |
| F2-1 logo | logo agrandi, mais « aucun débordement, téléphone et adresse au premier écran » est faux à 360 px | voir F1-1 ci-dessous |
| F2-2 ordre page matières | tenue | texte et situations puis avocats à 320, 390 et 900 ; avocats à gauche sous le titre à 961, 1024, 1440 |
| F2-3 JSON-LD | tenue | un bloc `LegalService` valide par page ; nom, adresse, téléphone, e-mail seulement |

## Preuves (mesures de cette passe)
- `QA-revue2.md` et ses trois planches ; les six pages non capturées l'ont été à 390 et 1440.
- 9 pages x 13 largeurs (320x640 à 1440x900) : aucun `scrollWidth` excédentaire, un `h1` par page, aucun texte sous 17 px ; seul écart : F1-1.
- Maj+Tab à 390, 900 et 1440 (5 pages) : 0 focus masqué. Menu à 320, 360 et 844 : 4 liens, Échap ferme.
- Formulaire : sans JS, bouton désactivé, URL inchangée ; avec JS, 4 champs signalés à vide, « Zoé & fils » encodé dans le `mailto:`, aucun placeholder, mise en garde présente.
- sloplint `--render` sur 8 routes : 0 FAIL, 2 WARN (59 ; F3 faux positif déjà relevé).

## Déontologie et contrôles croisés : aucun F0
- Contrôle métier : liens avocats.be en 200, 0 police tierce, protection des données présente, pied KYW surchargé à 17 px.
- ALERTE « titre en question » (7) : questions neutres de FAQ et de vie privée, adressées à aucune personne en difficulté : permises.
- ALERTE § 9 « frais de justice, d'huissier ou d'expert » et grep « expert », « expertise », « expertises » : débours, situation de matière et bio du cabinet : permis.
- Matières des deux fiches identiques à `donnees.json` (2 et 7) ; libellés « avocats concernés » inchangés depuis la passe 1.
- Aucun montant. Mentions : forme (SRL), adresse, deux BCE, TVA, téléphone, e-mails, GSM, barreau, Ordre, code, protection des données.
- Mention maquette, logo KYW et `noindex` sur chaque page ; 9 titres et 9 descriptions uniques.

## Findings

### F1-1 · Le bouton Menu recouvre le téléphone et l'adresse de 353 à 378 px (régression de la révision 1)
- `src/styles/page.css`, bloc `@media (max-width: 40rem)` (`.marque img { width: 96px; }`) avec `.tete__contact` en `min-width: 0` et `.nw` insécable.
- Recouvrement horizontal mesuré : 26 px à 353, 19 px à 360, 9 px à 370, 4 px à 375, 0 à partir de 380. Sur les 9 pages à 360x740. À 360, `elementFromPoint` au bout droit du numéro rend le bouton Menu : toucher la fin du numéro ouvre le menu au lieu d'appeler. Capture : « 53 » et « 86, » passent sous « Menu ».
- Cause : le logo est passé de 64 à 96 px de large. Avec 64 px injectés, recouvrement 0 à toutes ces largeurs.
- Correction essayée par injection : `@media (max-width: 24rem) { .tete__contact .nw { white-space: normal; } }` donne 0 recouvrement de 320 à 390 (en-tête de 127 px à 353 et 356, 105 px de 360 à 378). Vérifier ensuite par intersection des rectangles à 353, 360, 375 et 390, pas seulement par `scrollWidth`.

### F3 (reprises de la passe 1, hors périmètre de la révision)
1. « aides d'état » au lieu de « aides d'État » : `src/data/site.ts` (matières d'Eve, bio, situations), `notre-cabinet.astro`.
2. Alt « Portrait de Eve Ramaekers » (2 occurrences dans `dist/`) : « Portrait d'Eve Ramaekers ».
3. Accueil et « Avocats concernés » : libellés qui répètent le titre (« Droit communal / Gilles Vandermeeren : droit communal »).
4. Vie privée : énumérations en paragraphes commençant par une minuscule, à baliser en `ul`.
5. Lien « Réalisé par » du pied KYW : 207 x 24 px à 390 et 1440 (cible de 44 px au § 8).
6. Ni `rel="canonical"` ni `twitter:card` (`audit.mjs`, 8 pages).

À signaler au cabinet (pas un défaut du site) : la photo de Contact montre une pile de dossiers et un téléphone sur le meuble ; aucun nom ni texte lisible (vérifié sur `contact-1200.webp`).

## Ce qui est bien
- Aucun fait inventé ; fiches, matières et situations fidèles aux sources.
- Formulaire : mise en garde, inerte sans JS, erreurs claires, encodage correct.
- Page matières : lecture mobile dans le bon ordre, avocats toujours à gauche au bureau.
