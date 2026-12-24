# Revue legacy · BDS - Avocats · passe 3

Verdict : BLOQUANT (un seul point : une URL à changer sur la page Mentions)

Lecture en une ligne de l'idée du site : un cabinet-association sobre, rail noir avec téléphone toujours visible, peintures du cabinet en ouverture, portraits et liste de matières.

Scores /10 :
- design 7 : accueil et Mentions propres à 1440 et 390 (`QA-revue3.md`, captures ciblées) ; des boutons restent collés au texte.
- usabilité 8 : téléphone et adresse au premier écran ; aucun lien interne mort (56 testés).
- créativité 5 : inchangé, peintures et façade du cabinet bien reprises, pages qui finissent par le même bloc.
- contenu 7 : aucune invention ni promesse ; le second BCE est là, mais le renvoi au code de déontologie est mort.
- technique 8 : 28 pages x 1440/390/360 sans erreur console, débordement ni requête externe.

## Correction de REVISION-2, vérifiée

| id | état | preuve |
|---|---|---|
| F0-1 (passe 2) BCE de Me PHILIPPOT | fait | « Damien PHILIPPOT : BCE BE 0765.526.176. » sous le BCE de l'association, lisible à 1440 et 390 ; clé 97 valide ; égal à `donnees.json` ; 0 « Lecocq » dans `dist/` |

Seul `mentions-legales/index.html` change dans le build de cette révision (commit d8e16f237) : les corrections de la passe 1 restent en place (0 « qui les citent », D'HARVENG sans barreau).

## Contrôles

`QA-revue3.md` et ses planches (accueil, nos priorités, 404), postérieures au build. Script maison sur les 28 pages (console, HTTP, requêtes externes, débordement, h1, `lang`, `noindex`, mention, logo, liens internes à 1440/390/360 ; axe complet à 1440 et 390). La violation de contraste du 404 citée par le QA ne se retrouve pas sur `404.html`. Grep déontologie § 9 sur le texte visible : rien. Les 8 adresses e-mail sont celles du dossier.

## Findings

### F0
- **F0-1 · deontologie · lien mort vers le code de déontologie.** `src/pages/mentions-legales.astro:22` pointe vers `https://avocats.be/fr/deontologie`, qui répond **404** (page « Page non trouvée | AVOCATS.BE », testé avec un agent de navigateur). `https://avocats.be/deontologie` répond 200 et c'est l'adresse liée par l'accueil d'avocats.be. `deontologie.md` § 7 exige ce renvoi (§ 9 : manquement = F0), et `PUBLIABLE` exige 0 lien mort. Non vu aux passes 1 et 2 (liens externes non testés). Correction : remplacer l'URL par `https://avocats.be/deontologie`, reconstruire.

### F1
Aucun.

### F2
Aucun.

### F3 (restes de la passe 2, non traités, toujours présents)
- **F3-1 · boutons collés.** `/matiere/droit-economique/` à 390 : « de cette matière. » touche « Appeler » ; `/contact/` : « Écrire au cabinet » touche « Cabinet principal ».
- **F3-2 · ordre des titres sur `/contact/`** : axe `heading-order` (h1 puis h3 des adresses, `src/components/Contact.astro`).
- **F3-3 · graphies** : « 776, chaussée de Dinant » à l'accueil contre « Chaussée » ailleurs ; rail « 081 73 30 40 » contre « +32 81 73 30 40 ».
- **F3-4 · deux `contentinfo`** : axe `landmark-no-duplicate-contentinfo` sur les 28 pages.
- **F3-5 · métadonnées** (`QA-revue3.md`, 0 FAIL) : 14 descriptions de moins de 50 caractères, titre de l'article à 74 caractères.

## Ce qui est bien
1. Téléphone, adresse et actions visibles dès le premier écran à 390 comme à 1440.
2. Mentions complètes et lisibles : les deux BCE, les huit avocats avec leur titre, l'Ordre.
3. Formulaire avec la mise en garde de confidentialité exacte ; mention KYW, logo et `noindex` sur les 28 pages.
