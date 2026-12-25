# Revue legacy · Lydie Potelle · passe 2

Verdict : PUBLIABLE (0 F0, 0 F1, 1 F2, 6 F3).

Lecture en une ligne de l'idée du site : une fiche sobre à la personne, ses portraits à Namur et le double filet du monogramme entre les matières.

## Scores /10

- design : 8. Palette et filet double tenus sur les 11 pages ; l'adresse est rattachée au titre (`extra/p-d1.png`, `p-d2.png`).
- usabilité : 9. Adresse et téléphone au premier écran de 320x568 à 1440x900 sur 11 pages ; aucun débordement ; une coupure de l'e-mail à 320 px.
- créativité : 6. Le double filet reste la seule signature ; les pages de matière sont des listes titre et texte.
- contenu : 8. Faits rattachés aux sources, superlatif retiré ; restent quelques phrases à l'infinitif.
- technique : 9. axe 0 violation, 0 erreur console, 21 liens internes sans échec, sloplint 0 FAIL sur les 10 pages demandées.

## Corrections annoncées par REVISION-1

| id | état | preuve |
|---|---|---|
| R1 superlatif | fait | dist `/a-propos/` : « une assistance complète et dévouée » |
| R2 phrase de barreau | fait | « Avocate depuis 2020, je suis inscrite au Barreau de Namur-Dinant. » |
| R3 phrases sans verbe | fait | Construction, RC vie privée et RC immeuble complétées ; condition « En cas de contentieux » gardée |
| R4 « je négocie en votre nom » | fait | absent de Réparation ; `a_verifier` |
| R5 assurance incendie | fait | « gérer la RC auto, …, ou encore l'assurance incendie » ; `a_verifier` |
| R6 ligne d'adresse | fait | sous le h1 ; adresse au premier écran à 320x568, 360x740, 390x844, 844x390, 1024x700, 1280x720, 1366x768, 1440x900 |
| R7 cibles du pied | fait | téléphone et e-mail à 44 px ou plus (voir N1 à 320 px) |
| R8 `a_verifier` formation | fait | `donnees.json`, `a_verifier` |

## Findings

### F0, F1

Aucun.

### F2

**N1 · e-mail du pied coupé au milieu du domaine à 320 px** · `src/components/Pied.astro:6` (`.casse`, `page.css:19` `overflow-wrap: anywhere`)
Preuve : à 320x568, le pied affiche « contact@lydiepotelle.b » puis « e » à la ligne, sur les 11 pages (`extra/320x568-a-propos_.png` ; mot « be » coupé mesuré sur chaque page). Correct à 360 px et plus.
Correction attendue : `contact@<wbr />lydiepotelle.be` dans le pied (la coupure tombe après l'arobase) ; le lien garde 44 px.

### F3

- **N2** `src/pages/faqs.astro:17` : « permet la désignation d'un avocat …, gratuite ou partiellement gratuite » (on lit que la désignation est gratuite). Écrire : « En deuxième ligne, le Bureau d'aide juridique désigne un avocat ; son aide est gratuite ou partiellement gratuite selon les revenus. »
- **N3** `/contact/` à 390 px : environ 100 px de vide entre le h2 « Écrire au cabinet » et la phrase « Tous les champs… » (`extra/p-m.png`). Réduire l'écart de la grille au téléphone.
- **R9** (reste) : « Poser une autre question » précède la première question ; écrire « Poser une question ».
- **R10** (reste) : Accidents, Responsabilité médicale et professionnelle restent à l'infinitif (`site.ts:75, 78, 79`), les autres paragraphes à la première personne.
- **R11** (reste) : h1 « Domaines d'intervention », navigation et `<title>` « Matières ».
- **R12** (reste) : sloplint 8 WARN, waivers 44c et 78 rejetés (« reason shares no word with the page »).

## Contrôle métier et contrôles croisés

- `QA-revue2.md` : aucune ALERTE. « experts » et « expertises » (évaluations d'un dommage) et « finalité spécialisée » (intitulés de diplômes) : légitimes.
- Lecture du texte des 11 pages : aucun avis, chiffre d'activité, promesse, comparaison, superlatif, montant ni cas client ; aucun titre en question adressée à une victime.
- Une avocate, quatre matières identiques sur l'accueil, Matières, les quatre fiches et les méta. Aucun « spécialiste » ni « préférentiel ».
- Mentions : dénomination, BCE, TVA, barreau, deux adresses, téléphone, e-mail, Ordre, code, protection des données.
- Formulaire : mise en garde au-dessus du bouton ; sans JavaScript, bouton désactivé et 0 requête ; « Zoé & fils » correctement encodé dans le `mailto:`.
- Tab et Maj+Tab à 390, 900 et 1440 (environ 600 arrêts par largeur) : aucun focus masqué ni sans contour.
- Menu à 390 px : cinq liens de 44 px, Échap le ferme et rend le focus. Mouvement réduit : aucun texte caché, aucune animation en cours.
- Mention, logo KYW, `noindex` et un seul h1 sur les 11 pages ; pied KYW à 17 px ; titres et descriptions uniques.
- Build non relancé : celui de `QA-revue2.md` (OK), `dist/` postérieur à la révision.

## Ce qui est bien (à ne pas casser)

1. Le premier écran : nom, matières, deux actions, adresse et portrait à Namur.
2. Les textes élagués des promesses et du superlatif, sans note de travail visible.
3. Le formulaire : erreurs en clair, repli sans JavaScript, mise en garde.

Captures complémentaires : `.shots-lydie-potelle-legacy-revue2/extra/`.
