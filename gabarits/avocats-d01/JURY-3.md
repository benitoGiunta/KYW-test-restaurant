# avocats-d01 « Fardes tirées » : jury, passe 3

Estimation, sans lien avec Awwwards. **Auto-notation (`self`)** : l'outil Agent n'est pas disponible dans cette
session, donc le critique n'a pas pu être un sous-agent neuf. J'ai noté sous le critic brief, uniquement à partir des
captures et des mesures. Je n'ai lu ni le code source, ni DESIGN.md, ni REVISION-1/2. JURY-2 a été consulté
**après** la notation, seulement pour le tableau d'évolution. 9 types de page, le 2026-12-23.

Preuves :
- `QA-jury3.md` : build, audit (40 pages, 0 FAIL, 3 WARN) et captures `.shots-avocats-d01-jury3/` (accueil,
  `matieres/` dans le dossier `gabarits-item`, 404).
- Le crawl ne trouvait que 3 pages. J'ai donc refait des captures ciblées sur le port 4501, dans
  `.shots-avocats-d01-jury3b/` : `exposer/`, `avocats/`, `honoraires/`, `contact/`, `memos/` (mémo
  « Qu'est-ce que la responsabilité civile ? »), avec les planches `*/planche-d.png`.
- Planche étalon : `.shots-avocats-d01-jury3b/etalon-d01-stripe.png`.

**L'idée telle que le critique la lit** : un tiroir de dossiers suspendus vu en plongée. Chaque question de client est
une farde dont l'onglet porte le titre. Les neuf cotes de couleur font changer de matière, et toutes les fardes mènent
à « Exposer ma situation ».

**Note pondérée stricte : 7,44** (0,4 × 7,3 + 0,3 × 7,6 + 0,2 × 7,6 + 0,1 × 7,2)
**Estimation jury : environ 8,5** (note stricte + 1,1)
**Bande (selon l'estimation)** : Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,3 | `home/d-01-hero` : le tiroir en perspective occupe tout le premier écran. Titres en serif display, onglets en serif italique, cotes en grotesque capitales ; le noir, le kraft et 9 couleurs de cotes. `home/d-03-scroll` : les chiffres sont posés sur des fiches à onglet de couleur, dans le langage du tiroir. `home/d-06-scroll` : la bande Honoraires est composée (prix à gauche, carte « Barème » à onglet à droite). `memos/d-01-hero` : la farde prend la couleur de sa matière. En revanche, `gabarits-item/d-01-hero` et `d-04-scroll` (index des matières) retombent sur une liste à filets et un bloc « Services » de 4 colonnes de texte, sans rien du tiroir. `avocats/d-01`, `contact/d-01` : pages courtes et plates, avec le texte en petit corps sur un grand fond noir. |
| Usabilité (30 %) | 7,6 | « Exposer ma situation » est dans l'en-tête de toutes les pages ; sur mobile, une barre collante « Appeler · Exposer ma situation » (`*/m-0x`). Le formulaire est qualifiant : particulier ou entreprise, matière, urgence, date d'audience, partie adverse, protection juridique (`exposer/m-02-scroll`), et il ne déborde plus (`overflowX` false). Lien d'évitement en premier arrêt (`home/k-01-focus`), focus visibles (`k-03`), axe 0 sur 6 pages, LCP mobile 1012 ms, CLS 0. En mouvement réduit, le tiroir devient une liste lisible (`home/r-01-hero`). Contre : les onglets des rangs du fond sont en petit italique et tronqués (« Vous êtes victime d'un trou… », `home/d-01-hero`), comme les titres de la pile sur mobile (`home/m-02-scroll`). |
| Créativité (20 %) | 7,6 | L'idée est propre au métier et filée jusqu'au bout : farde à onglet et « Retour au tiroir Assurances » sur le mémo (`memos/d-01-hero`), « Nouveau dossier » à onglet pour le formulaire (`exposer/d-01-hero`), fiches à onglet pour les chiffres. Au survol, l'onglet se tire et devient jaune « Site du cabinet ↗ » (`home/h-01`). Elle s'arrête à l'index des matières, à l'équipe et au contact. |
| Contenu (10 %) | 7,2 | Vraies questions du cabinet (107, dont 43 avec extrait), vraie équipe et vrai barème (125 € HTVA, 15 % à 6 %, frais à l'unité, indemnité de procédure, protection juridique, Ordre), mentions avec BCE. Les données d'exemple sont marquées là où elles s'affichent (« FORMULAIRE D'EXEMPLE », « EXEMPLE »). Manquent : l'année d'inscription au barreau et les langues des avocats (`avocats/d-01`), la durée et le coût du premier rendez-vous (`exposer/d-01`). Le mémo n'est qu'un chapeau suivi de « Lire la suite sur avocatsheger.be ». |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | Un h1 par page, JSON-LD `LegalService`, `noindex`. robots.txt et sitemap présents sous le sous-dossier (le WARN de l'audit vise la racine). |
| Animations/Transitions | 7 | Onglet tiré au survol (`h-01`). Les CTA (`h-05`) et les cotes (`h-02`) ne font qu'une translation de 1 à 2 px ; aucun retour sur le téléphone (`hover` `[]`) ni sur « Retour au tiroir ». |
| Accessibilité | 7,5 | axe 0 sauf la 404 (note du pied KYW à 4,36:1), focus visibles, lien d'évitement, mouvement réduit traité. |
| WPO | 8 | Page la plus lourde 187 Ko, LCP mobile ≤ 1012 ms, CLS 0, 0 erreur console. |
| Responsive | 7,5 | Aucun débordement. La pile est recomposée pour le téléphone (`home/m-01`) et le formulaire tient dans 390 px. |
| Markup/Méta | 7 | OG et `vatID` présents. Le JSON-LD ouvre le mercredi alors que le pied de page affiche « bureau fermé ». |

## Lecture étalon (stripe.press `desktop-haut`) : **proche**

Planche `.shots-avocats-d01-jury3b/etalon-d01-stripe.png`. **Composition** : égale. La collection occupe l'écran
sous un titre court, sans interface parasite, et le titre est porté par l'onglet lui-même, comme demandé. **Typographie** :
proche. Le serif display tient le hero, mais les onglets du fond tombent à environ 11 px et sont tronqués, là où stripe
garde chaque tranche lisible. **Soin du détail** : en dessous. Les feuillets sont des aplats kraft sans épaisseur ni
grain, alors que stripe donne à chaque volume sa matière (marbrure, dorure, toile). Le gabarit tient la comparaison
par l'idée et le cadrage, pas par la matière.

## Lecture métier

- **Parcours principal (V1/V2, « Exposer ma situation »)** : trouvable en 3 s et à 1 clic depuis chaque page (bouton
  jaune de l'en-tête, barre collante sur mobile, CTA dans chaque mémo et dans la bande Honoraires). Le formulaire
  couvre le conflit d'intérêts, le secret, l'urgence et la protection juridique. Le téléphone est en haut de chaque
  page (V3).
- **Contenus obligatoires** : Matières (9 cotes, situations, avocats référents sur le mémo, questions) présent ;
  Honoraires et frais présent (TVA, indemnité de procédure, protection juridique, contestation par l'Ordre) ; Contact
  et accès présent (horaires, Palais de justice, transports, « Voir le plan »), sans parking ni PMR ; Mentions
  déontologiques présent (barreau, SRL, BCE, AVOCATS.BE). **Partiels** : Avocats (statut et matières, mais ni année
  d'inscription ni langues, pas de fiche individuelle) et Premier rendez-vous (3 étapes et documents à apporter, mais
  ni durée, ni coût, ni option visio).
- **Données d'exemple** : marquées sur place (formulaire, « Comment cela se passe », « À apporter »). Les chiffres
  30 / 90 / 15 / 44 viennent du dossier client (`donnees.json`).

## Corrections, les plus rentables d'abord

| # | Niveau | Nature | Correction |
|---|---|---|---|
| C1 | F2 | design | `matieres/` (`gabarits-item/d-01-hero`, `d-04-scroll`) : l'index des 9 cotes est une liste à filets, suivie d'un bloc « Services » en 4 colonnes générique. Le composer en tiroir ou en rangée d'intercalaires de couleur (le geste du hero), et ramener « Services » à une phrase par cote. |
| C2 | F2 | contenu | `avocats/` : ajouter l'année d'inscription au barreau et les langues sur chaque carte, ou une fiche par avocat. `exposer/` : donner la durée, le coût (ou la gratuité) du premier rendez-vous et dire si la visio est possible. |
| C3 | F2 | usabilite | `home/d-01-hero` et `m-02-scroll` : les onglets du fond et la pile mobile tronquent les questions (« trou… »). Grandir le corps des onglets du fond (≥ 13 px) et passer à 2 lignes sur mobile au lieu de l'ellipse. |
| C4 | F2 | design | Étalon : donner de la matière aux feuillets (tranche de 2 à 3 px, ombre entre les rangs, grain papier léger) pour approcher la présence de stripe. |
| C5 | F2 | design | `h-05`, `h-02` : CTA et cotes ne bougent que de 1 à 2 px au survol. Donner au CTA un vrai traitement (remplissage ou inversion) et à la cote une sortie d'onglet comme sur les fardes. |
| C6 | F3 | design | `avocats/d-01`, `contact/d-01` : pages plates. Reprendre un détail de la farde : onglet de titre, carte « fiche » pour les coordonnées. |
| C7 | F3 | contenu | `contact/` : ajouter le parking et l'accès PMR. |
| C8 | F3 | technique | JSON-LD `openingHoursSpecification` : retirer le mercredi (« bureau fermé » à l'écran). |
| C9 | F3 | usabilite | `memos/h-01` « Retour au tiroir » et les liens `tel:` : aucun changement au survol. |
| C10 | F3 | technique | 404 : la note du pied KYW est à 4,36:1 (seuil 4,5:1). |

## Évolution depuis la passe 2

Design 7,0 → 7,3 : les chiffres sont posés sur des fiches à onglet et la bande Honoraires a son barème. Usabilité
6,8 → 7,6 : le F1 de `m-exposer` rogné est levé, plus aucun débordement. Créativité 7,6 → 7,6. Contenu 7,2 → 7,2.
Note stricte 7,08 → 7,44 ; estimation 8,2 → 8,5.

## Verdict : **ACCEPTE**

Estimation jury 8,5 ≥ seuil 8, étalon `proche`, 0 F0, 0 F1. Les corrections C1 à C5 sont facultatives et
amélioreraient la note.
