# Revue portfolio · Boplaw Avocats · passe 2

Verdict : **PUBLIABLE** (0 F0, 0 F1, 1 F2, 9 F3). Le F2 se règle par un commit de `dist/`, à faire avant toute publication.

Lecture en une ligne de l'idée du site : les dix matières forment une pile de panneaux qu'on feuillette, chacune avec sa scène au trait et les avocats qui la traitent.

Scores /10 :
- Design 7,5 : palette bleue et scènes au trait cohérentes sur les 18 pages ; la barre basse recouvre encore un bouton à 320 x 640.
- Usabilité 7,5 : tous les noms et boutons des panneaux sont atteignables à 7 formats ; dix panneaux, mais un accès direct à la liste dès le premier.
- Créativité 8 : la pile et les scènes dessinées, sans cliché du métier.
- Contenu 8 : matières, couples avocat / matière et tarifs exacts ; espaces insécables absentes.
- Technique 9 : 0 erreur console et 0 débordement sur 108 cas, 0 violation axe sur 36 cas, 581 liens et ressources internes sans lien mort.

## Corrections de REVISION-1

| id | état | preuve |
|---|---|---|
| F0-1 | vérifié | Mentions : « Responsable du traitement : Boplaw Avocats (SNC ...), Rue Rogier 28 », contact info@boplaw.be et téléphone |
| F1-1 | vérifié | sans paramètre la valeur est vide ; depuis Droit de bail, « Droit de bail » est présélectionné ; e-mail composé avec « Zoé & fils » et accents intacts |
| F2-1 | vérifié | tous les avocats nommés ; à 320, 390, 640x400, 844x390, 1024x700, 1280x720 et 1366x768 chaque nom et bouton de panneau est visible à un défilement |
| F2-2 | vérifié | « Les dix matières » au premier écran (41 px de haut en bureau, voir F3-b) |
| F2-3 | vérifié | description avec « responsabilité, assurances et circulation routière » |
| F2-4 | vérifié | h1 « Page introuvable », « Revenir à l'accueil » |
| F2-5 | vérifié | Droit commercial n'a plus le chapô répété |
| F2-6 | vérifié | plus aucune cible < 44 px aux Mentions ni aux Honoraires |
| « og.jpg régénérée » | **partiel** | voir F2-a |

## Contrôles de déontologie

- Contrôle métier relancé : aucune ligne ALERTE. Les trois lignes « montant » sont sur la seule page Honoraires, avec leurs conditions : conformes. Liens avocats.be en 200.
- Grep du § 9 : `2028%` et `205000%` sur Contact (encodage de l'URL de la carte), faux positifs.
- Couples avocat ↔ matière (panneaux, pages matière, fiches) conformes à `donnees.json` ; tarifs comparés à la page source des honoraires ; Mentions complètes (§ 7).
- Formulaire : mise en garde exacte ; sans JavaScript, Entrée ne soumet rien ; aucune note de travail ni valeur fictive.
- « L'hébergement des enfants » remplace « La garde des enfants » du cabinet : terme juridique actuel, écart noté dans `donnees.json`, conservé.

## Findings

### F2

- **F2-a · publication** · `dist/boplaw/portfolio/og.jpg`. Le commit cbcc4e9d5 contient la nouvelle `public/og.jpg` mais l'ancienne image dans `dist/` (60 093 octets contre 75 778), sans le lien « Les dix matières ». Or Vercel sert le `dist/` commité. La version reconstruite est dans l'arbre de travail, non commitée (`git status` : ` M dist/boplaw/portfolio/og.jpg`). Correction : commiter ce fichier.

### F3 (nouveaux)

- **F3-a** · `src/pages/avocats.astro:17` : alt « Portrait de Olivier Lambert ». Écrire « Portrait d'Olivier Lambert » (élision).
- **F3-b** · Accueil à 1280 et 1440 : le lien « Les dix matières » mesure 41 px de haut (44 px demandés).

### F3 (de la passe 1, non traités par la révision)

- **F3-1** : à 320 x 640, la barre « Rendez-vous / Appeler » couvre le bouton « Rendez-vous pour cette matière » au premier écran (capture du menu et du fond).
- **F3-2** : 47 espaces simples avant « : ; ? ! » » dans le texte extrait, une seule insécable.
- **F3-3** : « 01 / 10 » et surtitre « Matière 06 » décoratifs.
- **F3-4** : scène de Droit commercial (achat d'un pain) sans rapport avec les contrats, le bancaire ou le recouvrement.
- **F3-6** : rangée des quatre noms sous la photo de groupe (code inchangé, non remesurée).
- **F3-7** : Honoraires, « La première ligne (premiers conseils) est gratuite » suit « Maître Étienne accepte l'aide juridique » dans le même paragraphe ; à séparer.
- **F3-8** : avec JavaScript, sans messagerie configurée, « Préparer l'e-mail » ne montre rien ; téléphone et e-mail ne sont rappelés qu'en haut de page.

## Ce qui est bien (à ne pas casser)

1. Premier écran : nom, adresse et téléphone visibles à 320, 360, 390, 1024x700, 1100, 1280x720 et 1366x768.
2. Formulaire : rien ne part sans JavaScript, préremplissage juste après navigation client, ancres des fiches justes à 390 et 1440.
3. Clavier et repos : aucun focus masqué sur 40 tabulations (accueil et avocats, 320, 390, 1440), menu fermé par Échap, image identique après 6 s.

## Preuves et limites

- QA : `/home/user/KYW-test-restaurant/sites/boplaw-portfolio/QA-revue2.md` et `.shots-boplaw-portfolio-revue2/`.
- Mesures : `.logs/boplaw-portfolio-{metier,mesure2,comp,comp2,comp3,liens}.log` ; captures ciblées dans le scratchpad de session, non conservées.
- Les WARN d'audit « phrase répétée » (fiches des avocats) sont des faits identiques ; « pas de sitemap » ne vise pas un défaut du site (le build génère `sitemap-index.xml`).
- Aucun fichier source ni `dist/` modifié par cette revue ; serveur arrêté par son PID.
