# Revue awwwards · Lydie Potelle · passe 2

Verdict : **PUBLIABLE** (0 F0, 0 F1, 0 F2, 6 F3).

Lecture en une ligne de l'idée du site : « le trait », un double filet bleu tiré à côté de chaque titre et à la transition de page, repris du monogramme « LP ».

Scores /10 :
- design 7 : composition calme, photos vraies, arche cohérente ; le chapô de Matières et de la 404 a retrouvé son air (32 px à 390, 17 px à 1440).
- usabilité 8 : « Comment se passe la consultation » arrive sur la section (390, 320, 844x390, 1024x700, 1440) ; 0 focus masqué en Maj+Tab sur Le cabinet et Rendez-vous à 390 et 1440.
- créativité 6 : signature tenue, mais elle reste un filet décoratif répété.
- contenu 7 : les Assurances se lisent en phrases complètes, un seul barreau ; restent une phrase circulaire sur les honoraires et une répétition.
- technique 9 : 0 violation axe, 0 erreur console et 0 débordement sur 6 pages à 390 et 1440 ; CLS ≤ 0,007 et LCP mobile ≤ 1,7 s sur les 3 pages du QA (accueil, Matières, 404).

## Vérification des corrections de REVISION-1

| id | annonce | constat | preuve |
|---|---|---|---|
| R1 (F0) | corrigé | **tenu** : « Avocate, Barreau de Namur-Dinant. » puis « Avocate depuis 2020. » ; plus de « Au barreau de Namur » | texte de `dist/`, `cibles/planche-1440.png` |
| R2 (F1) | corrigé | **tenu** : phrases complètes, conditions de la source gardées (« contestée ou partagée », « rejetée injustement », « montant insuffisant », « de la déclaration de sinistre à l'indemnisation ») | `expertise_droit-assurances.txt` l. 19-33 et 100 ; planche Matières m-05 |
| R3 | corrigé | **tenu** : écart h1-chapô 32/17 px (Matières et 404), 18 à 25 px aux autres largeurs | mesure navigateur |
| R4 | corrigé | **tenu** : clic réel depuis l'accueil et Le cabinet, URL `#premiere`, titre lisible en haut (haut de boîte à -2/-3 px sous 900 px, 85-86 px sous un en-tête de 89 px au-delà, aucune lettre coupée) ; retour arrière à la position quittée | `cibles/r4-home-{320,390,1440}.png` |
| R5 | corrigé | **tenu** : section « liste des avocats » absente | texte de `dist/` |
| R6 | corrigé | **tenu** : h1 « Page introuvable » | planche 404 |
| R7 | corrigé | **tenu** : « divers types de responsabilité civile, tels que » retiré ; ligne en `a_verifier` | `dist/`, `donnees.json` |
| R8 | déjà fait | **tenu** : formation et année 2020 en `a_verifier` | `donnees.json` |

## Contrôle métier et contrôles croisés (§ 9)

- Contrôle métier (`QA-revue2.md`) : aucune ALERTE. Les quatre lignes « à juger » sont conformes : deux intitulés de diplômes « à finalité spécialisée », « choix des experts » (expertise médicale), pied KYW surchargé à 17 px.
- Grep § 9 sur `dist/` : 7 occurrences, toutes conformes (les précédentes, plus « selon le contrat » et « selon les revenus »).
- Couples avocat ↔ matière : une seule avocate, les quatre mêmes matières sur chaque vue. Aucun montant publié ni affiché.
- Mentions : nom, barreau, SRL, BCE, TVA, deux adresses, `tel:`, `mailto:`, Ordres, code, protection des données. Aucun assureur publié.
- Formulaire : sans JavaScript, bouton désactivé et Entrée n'envoie rien ; avec, `mailto:` correct avec « Zoé & fils » ; mise en garde au-dessus du bouton.
- Photos : 03 (citadelle visible dans le cadre à 1440, l'`alt` est juste), 06 et 08 ouvertes ; personne floue ou de dos non reconnaissable, carnet sans texte lisible. `og.jpg` à jour.
- Typographie du texte visible : 0 cadratin, 0 apostrophe droite, 0 espace sécable avant « : ; ? ! ».
- Pages non couvertes par le QA (Le cabinet, Rendez-vous, Mentions) capturées à part : `.shots-lydie-potelle-awwwards-revue2/cibles/planche-{390,1440}.png`.

## Findings

Aucun F0, F1 ni F2. F3, non bloquants :

- **R14 (nouveau, né de la correction R1)** · `src/pages/cabinet.astro:16` : « Avocate, Barreau de Namur-Dinant. » puis « Avocate depuis 2020. » répètent « Avocate » sur deux lignes (`cibles/planche-390.png`). Correction : « Inscrite depuis 2020. Langue : français. »
- **R9** (non traité) · `src/pages/rendez-vous.astro:39` : « Le coût peut varier en fonction […] des honoraires » est circulaire (phrase de la FAQ du cabinet).
- **R10** (non traité) · `src/layouts/Base.astro:22` : JSON-LD `jobTitle: 'Avocat'` pour une avocate.
- **R11** (non traité) · `src/pages/rendez-vous.astro` : « Votre téléphone » est facultatif, rien ne le dit.
- **R12** (non traité) · `src/pages/mentions.astro:8` : à 1440, le h1 tient sur 3 lignes dans la colonne de prose.
- **R13** (non traité) · Matières, Circulation routière : « dossier répressif » dans le chapô et dans la première ligne du travail.

## À confirmer par le cabinet (déjà en `a_verifier`, pas un défaut du site)

Les trois années de diplôme, le certificat UCL et « depuis 2020 » viennent de la page équipe de Derenne & Associés, pas du site du cabinet ni d'une source officielle. Le site actuel confirme les deux masters seulement.

## Ce qui est bien (à ne pas casser)

1. Ancres et retour arrière justes à toutes les largeurs essayées.
2. Matières : situations et travail lisibles, avec les conditions de la source.
3. Formulaire et Mentions : rien ne part sans JavaScript, mise en garde claire, aide juridique formulée exactement.
