# Revue portfolio · Goisse-Lamal & Associés · passe 2

Verdict : PUBLIABLE

Lecture en une ligne de l'idée du site : un cabinet rural présenté comme une pile de sept fiches de matière, chacune avec ses avocats et une scène au trait.

Scores /10
- Design : 8. Pile et scènes cohérentes (planches accueil et matières) ; vignettes regroupées et Mentions équilibrées après révision.
- Usabilité : 8,5. Téléphone et adresse au premier écran à 9 tailles (320x640 à 1440x900), 7/7 boutons de la pile atteignables, aucun focus masqué.
- Créativité : 8. Aucun cliché du métier, dessins liés à la ruralité.
- Contenu : 8. Faute et titre incompréhensible corrigés ; texte fidèle aux sources.
- Technique : 9. 15 pages à 320, 390, 768, 1024 et 1440 : 0 erreur console, 0 débordement, 0 violation axe (390 et 1440), 40 liens internes sans mort.

## Corrections de REVISION-1 : vérifiées

| id | constat |
|---|---|
| R1 | « depuis 1991 rue Pépin 26 à Namur » dans le HTML servi |
| R2 | « Protection juridique, dépens et aide juridique », sans débordement à 320 |
| R3 | Tab et Maj+Tab : 0 élément masqué, même en partie, à 390x844 (10 pages, 606 arrêts) et 1280x720 (8 pages, 593 arrêts) |
| R4 | « un bureau à Bruxelles, boulevard Lambermont 102/1, à Schaerbeek » |
| R5 | les 3 vignettes secondaires à la même ordonnée de 320 à 1440 (capture 1024x700) |
| R6 | « Droit réel immobilier » sur la fiche d'accueil |
| R7 | « Portrait d’Eléonore Goisse » |
| R8 | phrase sur le premier rendez-vous absente |
| R9 | titres au nom de la matière, descriptions sans préfixe |
| R10 | « Une personne pousse une porte. » |
| R11 | Mentions centrées, deux colonnes à 1440 |
| R12 | pied KYW calculé à 17 px, paquet non modifié |

Effets de bord contrôlés : ancres vers les fiches avocat après clic réel (cible sous l'en-tête à 390 et 1280), présélection de la matière, menu mobile, formulaire sans JavaScript (rien ne part, bouton désactivé), `mailto:` avec « Zoé & fils ».

## Contrôles métier
- Contrôle mécanique (`QA-revue2.md`) : aucune ALERTE. Les trois lignes § 9 (« expertises », « experts ») viennent du texte d'honoraires du cabinet et ne revendiquent aucune expertise : conformes.
- Grep § 9 sur `dist/` : « 10 ans » est la durée de conservation des dossiers ; les « % » sont des encodages d'URL. Rien à corriger.
- Couples avocat ↔ matière : les 7 pages matière comparées par script à `donnees.json`, aucun écart.
- Honoraires : aucun montant ; la condition et le plafond de la protection juridique sont conservés (comparé à `textes/honoraires.txt`).
- Mentions (§ 7) : dénomination, forme, 2 BCE, TVA, 2 adresses, téléphones, fax, e-mails, 4 avocats et barreau, Ordre, code de déontologie, vie privée. Aucun assureur publié.
- Mention maquette, logo KYW et `noindex` sur les 15 pages.

## Findings (aucun F0, F1 ni F2)

### F3 (finition)
- **S1** `src/pages/rendez-vous.astro:25` : sans paramètre (bouton « Rendez-vous » de l'en-tête), « Matière » est préremplie sur « Droit rural » et part ainsi dans l'e-mail si le visiteur n'y touche pas (mesuré : corps du `mailto:` avec « Matière : Droit rural »). Attendu : « Je ne sais pas » ou une option vide par défaut ; la présélection par `?matiere=` reste.
- **S2** Accueil, fiches de la pile : les avocats secondaires n'ont pas de nom visible (nom réservé aux lecteurs d'écran, choix noté dans REVISION-1). Reste lisible sur les pages matière et Avocats.
- **S3** `src/pages/404.astro:12` : le survol de « Revenir à la pile » ne change que la couleur (`report.json`, `colorOnly`).

## Ce qui est bien
1. La pile de fiches, avec sur chacune les avocats réellement rattachés et la présélection de la matière au rendez-vous.
2. Les scènes au trait à la place de photos de banque et les quatre portraits réels.
3. La sobriété déontologique : ni « spécialiste », ni ancienneté, ni tarif ; formulaire et Mentions conformes.

## À vérifier avec le cabinet (hors site)
- Bureau de Bruxelles absent de la BCE comme unité d'établissement.
- « qu'il enseigne à Gembloux Agro-Bio Tech » et « sous la supervision de… » reprennent des pages anciennes.

## Non testé
Liens externes LinkedIn et OpenStreetMap ; LCP et CLS repris de `QA-revue2.md` (3 pages : LCP mobile < 1 s, CLS 0).
