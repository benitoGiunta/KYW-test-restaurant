# Revue legacy · Cabinet d'avocats Humblet (BH avocats) · passe 1

Verdict : **BLOQUANT** (1 F0, à corriger en une ligne)

Lecture de l'idée (sans DESIGN.md) : le site repris du cabinet, clarifié, avec l'équipe en photo noir et blanc en tête, le doré du logo pour l'action et un contenu entièrement factuel (matières, honoraires complets, horaires).

## Scores /10

| Critère | Note | Preuve |
|---|---|---|
| Design | 7,5 | accueil 1440 : titre, adresse, photo d'équipe et noms alignés sur les personnes dans le premier écran ; mentions à moitié vides |
| Usabilité | 7,5 | menu, Échap, lien d'évitement, erreurs de formulaire en français ; pas de « Prendre rendez-vous » au premier écran mobile |
| Créativité | 6 | les trois noms sous les trois chaises sont la seule trouvaille ; le reste est sage (attendu en legacy) |
| Contenu | 8 | honoraires, frais, horaires et parking identiques à `site-actuel/textes/` ; une matière non prouvée |
| Technique | 7 | 12 pages x 5 largeurs : 0 débordement, 0 lien ou ancre morte, axe sans violation sérieuse ; CLS 0,088, pas de JSON-LD |

## Couverture

`QA-revue1.md` ne capturait que l'accueil, le cabinet et la 404 brute. Complément ciblé : les 12 pages (dont `404.html` réel) à 320, 390, 768, 1024 et 1440 px (débordement, console, requêtes, images, liens, balises), axe complet à 390 et 1440, CLS/LCP sous CPU x4 + réseau lent (2 passes à 390, 1 à 1440), menu, clavier, formulaire vide, sloplint sur l'accueil.

## Findings

### F0-1 · `deontologie` · matière non prouvée
- Où : `/equipe/benedicte-humblet/`, « Matières pratiquées » ; `src/data/site.ts:59`.
- Preuve : la liste affiche « Droit fiscal ». La fiche du cabinet dit seulement qu'en se formant « elle a abordé [...] en droit public, le droit fiscal ou encore le droit pénal » (`equipe_benedicte-humblet.txt`). La page expertises ne contient pas « fiscal », et `/matieres/` non plus. L'erreur vient de `donnees.json` (`avocats[0].matieres`).
- Correction : retirer « Droit fiscal » de la liste (la phrase du Parcours peut rester, elle est fidèle). Signaler aussi la ligne de `donnees.json` pour les autres variantes.

### F1-1 · performance · CLS à la bascule de police
- Où : accueil ; chargement Google Fonts dans `src/layouts/Base.astro`.
- Preuve : CLS 0,088 à 390 px (2 passes identiques) et 0,047 à 1440 px ; sans bridage, 0. Le `h1` passe de 219 à 166 px de haut au bureau ; au mobile, `.affiche__tete` et la photo remontent de 46 px vers 1,3 s.
- Correction : héberger Jost 300/400 et Source Sans 3 400/600 en woff2 dans le site, précharger les deux fichiers du premier écran, ajouter une police de repli ajustée (`size-adjust`). Retirer alors la phrase « polices chargées depuis Google Fonts » des mentions. Cible : CLS ≤ 0,05.

### F2-1 · SEO · aucun JSON-LD
- Preuve : 0 occurrence de `ld+json` sur les 12 pages de `dist/humblet-avocats/legacy/`.
- Correction : `LegalService` avec les seules données prouvées (nom, les deux adresses, téléphone, e-mail, horaires du texte visible, sans le mercredi).

### F2-2 · usabilité · rendez-vous absent du premier écran mobile
- Preuve : `m-01-hero.png` et capture 390 de l'accueil : en-tête = logo, numéro, Menu ; le premier bouton « Prendre rendez-vous » de la page arrive dans le bandeau sombre, tout en bas (page de 4 087 px). Même constat sur matières, équipe et honoraires.
- Correction : bouton « Prendre rendez-vous » dans le bloc de tête de l'accueil sous 60 rem (avant la photo), sans retirer adresse ni téléphone.

### F2-3 · performance · photo de porte non optimisée
- Où : `/cabinet/`, `photos/11-porte-detail.webp`.
- Preuve : 314 Ko, 2000 x 778 servis à tous les écrans, sans `srcset` ; LCP mobile bridé 2,44 s (seuil 2,5 s).
- Correction : `srcset` 900/1400/2000 et qualité réduite (moins de 150 Ko pour 900 px).

### F3-1 · pied de page : « Me » séparé du nom
- Preuve : captures 1440 de toutes les pages : « Cabinet secondaire de Me / Bénédicte Humblet ».
- Correction : espace insécable après « Me » (`Pied.astro`, et partout où « Me Prénom » apparaît).

### F3-2 · formulaire : message d'erreur du champ e-mail vide
- Preuve : envoi à vide : « Cette adresse semble incomplète » sous un champ vide (`contact.astro:38`).
- Correction : « Indiquez votre e-mail, sous la forme nom@exemple.be. »

### F3-3 · accessibilité : deux repères `contentinfo`
- Preuve : axe `landmark-no-duplicate-contentinfo` (moderate) sur les 12 pages (`.pied` + pied KYW).
- Correction : transformer `.pied` en `div` et vérifier qu'axe ne signale pas `region` ensuite.

### F3-4 · corps de texte à 16 px
- Preuve : adresses et liens du pied, mise en garde de confidentialité (`p.garde`), référence de l'article 446ter : 16 px calculés (déontologie § 8 : 17 px au moins).
- Correction : 1.0625rem sur ces blocs.

### F3-5 · mentions légales : colonne gauche vide au bureau
- Preuve : capture 1440 `/mentions-legales/` : tout le texte est dans la colonne droite, sous un titre seul.
- Correction : placer les intertitres (Le cabinet, Ordre, Données, Crédits) dans la colonne gauche, comme sur honoraires.

### F3-6 · photos peu mises en valeur
- Preuve : `m-01-hero.png` : photo d'équipe d'environ 150 px de haut, visages minuscules à 390 px. Fiches des deux avocats à 1440 : photo de bureau petite et flottante, centrée hors grille.
- Correction : recadrage mobile plus haut (sans couper les trois personnes, les noms restent alignés) ; photo de bureau alignée sur la grille.

### F3-7 · matières : mots du cabinet
- Preuve : chapeau « avec les questions qu'ils couvrent » alors que ce sont des sous-matières ; « Litiges entre client et fournisseur », « Droit des sociétés et des associations », « bail commercial » reformulent `expertises.txt`.
- Correction : reprendre les libellés du cabinet et écrire « avec leurs sous-matières ».

## Constats écartés

- sloplint : 1 FAIL (58, trois blocs de texte avant l'action) et 5 REFLEX. Le FAIL tient à l'adresse et au téléphone exigés au premier écran (déontologie § 8) : ne pas les retirer pour le faire passer.
- Erreur console « Transition was aborted » (QA, accueil) : non reproduite en navigation par clics.
- Polices ttf de 573 Ko (`audit.mjs`) : Chromium reçoit des fichiers d'environ 27 à 29 Ko.
- `skipLinkFirst: false` et contraste de la 404 (QA) : le premier Tab est « Aller au contenu » ; la 404 capturée était la réponse brute du serveur.

## Ce qui est bien (à ne pas casser)

1. La tête d'accueil : photo du cabinet, noms alignés sous chaque personne, Noémie Mura sans « Me » et présentée comme juriste et secrétaire.
2. La page honoraires : reproduite en entier (trois méthodes, huit frais, TVA, article 446ter), lisible au mobile, sans « experte », « agréée » ni slogan de résultat.
3. Le formulaire : mise en garde au-dessus du bouton, `mailto:` sans envoi réel et annoncé comme tel, erreurs explicites.
