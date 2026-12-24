# Revue awwwards · BDS Avocats · passe 3

Verdict : A_CORRIGER (0 F0, 1 F1 ; les deux corrections annoncées par REVISION-2 tiennent)

Lecture en une ligne de l'idée du site : l'équipe photographiée au bord de l'eau ; on choisit une matière, les avocats concernés restent en couleur, soulignés par une ligne d'eau et nommés en dessous.

Scores /10 :
- design 7,5 : héros resserré, visages des deux rangs au premier écran à 1280 × 720 et 1366 × 768 ; l'en-tête se chevauche à 360 px.
- usabilité 7,5 : téléphone au premier écran, filtre nommé en texte, 0 débordement ; « Menu » recouvre la fin du nom du cabinet à 360 px.
- créativité 5,5 : la ligne d'eau reste un filet sous les portraits.
- contenu 8 : faits sourcés, aucun chiffre commercial ni promesse ; « Huit avocats » au-dessus d'une photo de neuf personnes.
- technique 8,5 : 0 erreur console, 0 requête en échec, 31 liens internes dont 0 mort, CLS 0 et LCP mobile 1,76 s (QA), axe : 1 violation modérée.

Mesures : `dist/` servi en local ; `QA-revue3.md` et ses 3 planches ; 7 pages (dont `404.html`) × 5 largeurs (1440, 1024, 768, 390, 320 : débordement, h1, noindex, mention, logo KYW), axe à 1440 et 390 ; héros en fenêtre à 19 tailles ; en-tête à 11 largeurs de 320 à 412 ; grep du § 9 de la déontologie ; honoraires et titres recoupés avec `site-actuel/textes`. La « 404 » de la planche QA est la réponse brute de `serve.mjs` (son contraste axe n'est pas un défaut du site) ; la vraie `404.html` a été mesurée à part.

## Vérification de REVISION-2

| id | état | preuve |
|---|---|---|
| F0-1 lien du code de déontologie | tenu | `dist/.../mentions/` : `href="https://avocats.be/deontologie"` ; HTTP 200, titre « Déontologie \| AVOCATS.BE » |
| F2-1 photo tranchée sur portable | tenu | haut de la photo à 449 / 456 / 415 / 605 px (1280×720, 1366×768, 1440×900, 1920×1080), visages des deux rangs visibles ; `object-position` 50% 45%, têtes non rognées ; 0 débordement. Reste F3-10 aux hauteurs plus basses |

## Déontologie

Aucun manquement. Grep du § 9 : seules occurrences des codes postaux, numéros de rue et « 21 % » (TVA, publiée par le cabinet). Les tarifs (145,00 €, 72,50 €, frais) et la commission complémentaire en cas de gain sont repris du texte du cabinet. Formulaire `mailto:` avec la mise en garde ; mentions avec les deux BCE, le barreau et le code.

## Findings

### F0 (bloquant)

Aucun.

### F1 (majeur)

- **F1-1 · En-tête chevauché sur les téléphones de 360 à 367 px** (`src/styles/site.css:223-226`). À 360 px, le texte « BDS Avocats » finit à x = 140 et le bouton « Menu » commence à x = 133 : la bordure du bouton barre le « s » (capture 360 × 740), 8 px de recouvrement sur les 7 pages ; 2 px à 365, plus rien à 370. Cause : la règle « une seule ligne » démarre à `22.5rem` (360 px) alors que logo, menu et numéro demandent environ 335 px pour 320 disponibles ; le lien du logo est comprimé. Préexistant (non créé par REVISION-2), invisible à `scrollWidth` et à axe. 360 px est une largeur courante sur Android.
  Correction attendue : garder la ligne unique (ETAT.md : évite le saut au chargement) et resserrer sous 23.5rem, par exemple `@media (min-width:22.5rem) and (max-width:23.49rem){.site-head{padding-inline:.75rem;gap:.375rem}}` (essayé à 360 : 8 px d'air, 0 débordement) ; contrôler à 360, 365, 375 et 390.

### F2 (mineur)

Aucun.

### F3 (finition ; F3-1 à F3-9 repris de la passe 2, hors périmètre de REVISION-2)

- **F3-1** « baux à loyers » (graphie du site du cabinet) à côté de « baux à loyer » sur Matières.
- **F3-2** « Droit économique » ne retient personne alors que la légende annonce « ou une matière proche » et que des fiches citent le droit commercial.
- **F3-3** « Huit avocats à Namur. » au-dessus d'une photo de neuf personnes (huit fiches : le chiffre est exact ; ne nommer personne).
- **F3-4** Au survol d'une autre matière, l'aperçu change mais la ligne de statut garde le choix coché (non remesuré).
- **F3-5** Au téléphone, la ligne de statut est loin sous les premiers filtres (non remesuré).
- **F3-6** Rendez-vous : « Écrire au cabinet » en titre puis en bouton.
- **F3-7** `landmark-no-duplicate-contentinfo` (axe modéré, 7 pages × 2 largeurs) : pied du site et `kyw-footer`.
- **F3-8** JSON-LD `LegalService` sans l'adresse d'Embourg (non remesuré).
- **F3-9** Aplat sombre vide au-dessus des adresses quand le pied est compact (non remesuré).
- **F3-10** Fenêtres basses réelles : à 1366 × 650 (portable 1366 × 768 avec barres du navigateur), le premier écran coupe le rang avant au front et le rang arrière au menton ; à 1280 × 600 de même. Les tailles demandées par la passe 2 sont, elles, tenues.

Non vérifié : `https://kyngroup.be` (pied KYW) et les liens OpenStreetMap.

## Ce qui est bien (à ne pas casser)

1. Le héros resserré sur portable : titre, deux actions, adresse et équipe dans le même écran.
2. La ligne de statut du filtre : noms exacts, liens vers les fiches.
3. Contenu strictement sourcé, formulaire avec mise en garde, mentions complètes, `noindex`, mention et logo KYW sur les 7 pages.
