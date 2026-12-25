# Revue awwwards · Helius Avocats · passe 2

Verdict : A_CORRIGER (0 F0, 1 F1, 1 F2, 8 F3)

Lecture en une ligne de l'idée du site : « Helius = soleil » ; une ombre portée unique et les six matières sur l'arc d'une journée, mais le soleil ne revient pas à sa place après une navigation interne.

Scores /10 :
- design 7 : hiérarchie et palette tenues sur les 7 pages aux 10 tailles mesurées ; après navigation, les ombres passent à celles de l'aube (`p-nav.png`).
- usabilité 8 : téléphone et adresse au premier écran partout, cibles d'en-tête à 44 px ; entre 960 et 1151 px l'en-tête recouvre le haut du focus et du titre collant.
- créativité 6 : la signature tient au premier chargement et disparaît dès qu'on circule (`astre-apres-nav.png` : six anneaux, aucun astre).
- contenu 9 : textes conformes aux pages sources, couples avocat ↔ matière justes, Mentions sans note de travail.
- technique 8 : axe 0 violation (7 pages x 320, 390, 1440), 0 erreur console, 0 débordement, 257 liens internes sans mort ; deux défauts de script et de cascade CSS ci-dessous.

## Corrections annoncées par REVISION-1

| id | état | preuve |
|---|---|---|
| F0-1 Mentions | tenue | texte affiché sans citation ni date ; grep « version du 01/07 », « présente Politique » = 0 |
| F1-1 téléphone 44 px | tenue | `.tete__tel` 44 px sur 7 pages de 320 à 1440 |
| F2-1 méta cabinet | tenue | grep « leur parcours » = 0 |
| F2-2 Environnement | tenue | « Le droit de l'environnement est la branche du droit… » |
| F2-3 astre au repos | **partielle** | écart astre/anneau 1 px au chargement direct (1120, 1440, 1920), perdu après navigation (F1-1) |
| F2-4 « nos relations » | tenue | grep = 0, noté dans `a_verifier` |
| F2-5 paysage bas | tenue | h1 complet finit à 344 px (844x390) et 347 px (640x400) |

## Contrôles faits

- Contrôle métier (`QA-revue2.md`) : aucune ligne ALERTE. Grep § 9 : « expert » dans « frais d'expert » et « expertises » ; les « % » viennent de l'URL OpenStreetMap. Rien à retenir.
- Couples avocat ↔ matière (accueil, Matières, fiches) contre `donnees.json` : aucun écart. Honoraires identiques à la FAQ, aucun montant. Mentions contre § 7 : complètes.
- Formulaire JS coupé : bouton désactivé, URL inchangée, `noscript` présent. `mailto:` encodé (« Zoé & fils » vérifié).
- Ancres par clic réel à 390, 1024, 1100, 1440 : le contenu de la section reste visible.

## Findings

### F1

**F1-1 · signature, régression de F2-3 · Après toute navigation interne, l'astre disparaît et les ombres restent à l'aube** (`src/motion/ombre.ts:107-113`)
Mesure de `--a` (repos attendu 0,25 + pointeur) : chargement direct 0,295 ; cabinet puis accueil 0,101 ; après un aller-retour de plus 0,030 (plancher). Sur le Cadran, `--a` = 0,02 : astre à 90 à 98 px du premier anneau, invisible (`astre-apres-nav.png`) ; ombre du h1 `--sx` 0,93 au lieu de 0,29 (`p-nav.png`, gauche : direct ; milieu : après navigation). Le retour arrière fait de même.
Cause : `onPage` baisse `soleil.a` de 0,16 à chaque page et compte sur `intro.add(…, 0)` pour le remonter ; ce rappel ne s'exécute pas après `enter()`.
Correction : `arrivee = A0` (jamais `soleil.a`, qui cumule la baisse) et lancer le tween sans dépendre d'un rappel à la position 0 de `intro` (`gsap.delayedCall` hors contexte, ou rappel placé après 0). Revérifier : accueil → Honoraires → accueil trois fois, puis retour arrière, `--a` = 0,25 et écart astre/anneau ≤ 1 px.

### F2

**F2-1 · responsive, accessibilité · Entre 960 et 1151 px, le décalage d'en-tête vaut 88 px pour un en-tête de 116 px** (`src/styles/site.css:74`)
`html { --header-h: 7.25rem; }` perd contre `:root { --header-h: 5.5rem }` de `tokens.css:39` (spécificité). Mesuré à 960, 1024, 1100 : `scroll-padding-top` 88 px, `.matiere__tete` collant à 104 px, en-tête 116 px. Le disque de la matière est coupé par l'en-tête (`p-nav.png`, droite) et, au Maj+Tab à 1024x700, le haut des liens du pied, des boutons de Rendez-vous et de 39 px du champ « Objet » passe dessous (accueil 11 cas, Rendez-vous 9, aucun entièrement masqué).
Correction : `:root { --header-h: 7.25rem; }` dans la même requête média.

### F3

- **F3-1** Devise coupée devant le trait d'union (« Engagement - Innovation / - Intégrité ») à 320 et 390 (`site.ts:25`).
- **F3-2** Coquilles de la source : « en terme de » (`rendez-vous.astro`), « copies, etc) » (`site.ts`, `honoraires.frais`), « motivation rapport d'attribution », « autorisations domaine public ».
- **F3-3** La bio de Gilles Vandermeeren commence par « Il intervient » (`site.ts:64`).
- **F3-4** h1 « Mentions » au lieu de « Mentions légales » ; h1 de la 404 « À l'ombre » sans dire que la page est introuvable.
- **F3-5** Portraits de l'accueil plus hauts que la fenêtre (1440x900, 1024x700, 844x390) : au Maj+Tab le haut passe sous l'en-tête.
- **F3-6** Photo de la page Rendez-vous : pile de dossiers, aucun texte lisible (publication permise) ; l'ajouter à `a_verifier` pour accord du cabinet.
- **F3-7** En-tête collant de 144 px sous 60rem : 37 % de la hauteur à 844x390, 36 % à 640x400 ; le rendre non collant sous `(max-height: 500px)` et remettre alors `scroll-padding-top` à 0.
- **F3-8** Lien « Réalisé par » du pied KYW : 24 px de haut sous 960 px (au-dessus du minimum AA, sous les 44 px du § 8) ; surcharge possible dans la feuille du site.

## Ce qui est bien

1. Premier écran (nom, téléphone, adresse, h1 sous l'en-tête) tenu sur les 7 pages aux 10 tailles, paysage bas compris.
2. Au chargement direct, l'astre se pose au pixel sur l'anneau visé, au repos, au survol et au focus : ne pas toucher à la géométrie du Cadran.
3. Formulaire sans envoi, mise en garde, repli sans JavaScript, Mentions et honoraires conformes aux sources.

Captures de cette passe : `.shots-helius-avocats-awwwards-rev2b/`.
