# Revue legacy · BDS - Avocats · passe 2

Verdict : BLOQUANT (un seul point, une ligne à ajouter à la page Mentions ; non relevé en passe 1)

Lecture en une ligne de l'idée du site : un cabinet-association sobre, rail noir avec téléphone toujours visible, peintures du cabinet en ouverture, portraits et liste de matières.

Scores /10 :
- design 7 : le pied ne mesure plus que 463 px à 1440 (802 avant) et les liens tiennent sur une ligne ; restent des boutons collés au texte.
- usabilité 8 : « Écrire au cabinet » amène le formulaire à 96 px du haut (1440 et 390), 4 erreurs sur envoi vide, message honnête, menu fermé par Échap, lien d'évitement au premier Tab.
- créativité 5 : inchangé, peintures et façade bien reprises, pages qui finissent toutes par le même bloc.
- contenu 7 : aucune invention ni promesse, barreau et rapprochement matière/avocat corrigés ; un BCE prouvé manque aux mentions.
- technique 8 : 28 pages x 1440/768/390/360 sans erreur console ni débordement, 0 lien interne mort, LCP mobile 1,8 s au pire.

## Corrections de REVISION-1, vérifiées

| id | état | preuve |
|---|---|---|
| F0-1 barreau D'HARVENG | fait | fiche et mentions : « Avocat associé », sans barreau |
| F1-1 matière « citée » | fait | 0 « qui les citent » ; « dont la fiche cite une matière proche » sur la liste et les pages matière |
| F1-2 pied | fait | hauteur 463 / 452 / 485 / 564 px à 1440 / 768 / 390 / 360 (un peu plus que les chiffres annoncés), sans coordonnées en double |
| F1-3 contact | fait | h1 visible, clic : `#t-form`, titre à 96 px à 1440 et 390 |
| F2-1 matières vides | fait | droit économique : boutons appeler et écrire, pas de bloc contact |
| F2-2 LCP | fait | 390 px DPR 2, CPU x4, réseau lent, 2 passes : accueil 0,94 et 1,00 s ; équipe 1,77 et 1,79 s ; priorités 1,26 et 1,28 s ; CLS ≤ 0,01 |
| F2-3 SEO | fait | canonique, OG (`og.jpg` 1200x630), JSON-LD `LegalService` à deux adresses, sans horaires |
| F2-4 polices et RGPD | fait | 0 requête externe ; droits et Autorité de protection des données dans la politique |
| F2-5 fautes de l'article | fait | 0 occurrence des cinq fautes ; guillemets 4 ouvrants, 4 fermants |

Mesures : `QA-revue2.md` et ses planches (postérieures au build), puis script maison (axe, console, débordement, liens, balises) sur les 28 pages et captures des pages touchées. Les « requêtes en échec » du script sont des images interrompues au changement de page (200 au curl). La violation de contraste du 404 citée par le QA vient de la page de secours du serveur de test : `404.html` ne l'a pas. `sloplint` sans rendu sort 8 FAIL (focus-visible, overflow) parce qu'il ne charge pas les feuilles sous `base` : la règle `:focus-visible` existe bien dans `_astro/*.css`. Grep déontologie § 9 sur `dist/` : rien hors valeurs CSS.

## Findings

### F0
- **F0-1 · deontologie · numéro d'entreprise de Me PHILIPPOT absent des mentions.** `src/pages/mentions-legales.astro` ; le numéro 0765.526.176 (base KYN) figure dans `src/data/donnees.json` mais sur aucune page de `dist/` (grep). `deontologie.md` § 7 demande le BCE « de chaque structure ou avocat (tiré de la base KYN ou du site) », § 9 classe tout manquement en F0. Correction : ajouter dans Mentions « Damien PHILIPPOT : BCE BE 0765.526.176 », sans l'adresse de la base KYN, que le site du cabinet ne publie pas.

### F1
Aucun.

### F2
Aucun.

### F3
- **F3-1 · boutons collés (né de F2-1 pour les matières).** `/matiere/droit-economique/` et `/matiere/protection-des-personnes/` : environ 2 à 6 px entre la phrase et « Appeler » (captures 1440 et 390). Sur mobile, « Écrire au cabinet » touche aussi « Cabinet principal » dans le bloc contact. Correction : une marge de `var(--s)` usuelle entre ces blocs.
- **F3-2 · ordre des titres sur `/contact/` (né de F1-3).** axe `heading-order` : h1 « Nous contacter » suivi des h3 des adresses (`src/components/Contact.astro:17`). Correction : h2 quand le bloc porte le h1.
- **F3-3 · restes de la passe 1.** Rail « 081 73 30 40 » contre « +32 81 73 30 40 » ailleurs ; « 776, chaussée de Dinant » à l'accueil contre « Chaussée » ailleurs ; « entreprises en difficultés » (accueil) ; alt « publié par le cabinet » sur `/contact/`.
- **F3-4 · deux `contentinfo`.** axe `landmark-no-duplicate-contentinfo` sur les 28 pages (`footer.pied` et pied KYW).
- **F3-5 · métadonnées** (`audit.txt`, 0 FAIL) : cinq descriptions de moins de 50 caractères, titre de l'article à 74 caractères.

## Ce qui est bien
1. Téléphone, adresse et actions visibles dès le premier écran à 390 comme à 1440.
2. Formulaire : mise en garde exacte, erreurs par champ, « Rien n'a été envoyé » avec le numéro à appeler.
3. Honoraires repris du cabinet avec TVA, taux et frais ; aucun avis, chiffre d'appel ni cliché du métier ; mention KYW, logo et `noindex` sur les 28 pages.
