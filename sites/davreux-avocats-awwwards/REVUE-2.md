# Revue awwwards · THALES Namur (davreux-avocats) · passe 2

Verdict : **PUBLIABLE** (0 F0, 0 F1, 1 F2, 8 F3)

Lecture en une ligne de l'idée du site : la figure de Thalès (un sommet, trois parallèles) classe les matières en Personnes, Entreprises, Territoire, avec une parallèle or qui suit le défilement et le pointeur.

## Scores /10

- Design : 7. Figure tirée du nom et du logo, palette tenue ; la grande ligne oblique est brisée (F2-1).
- Usabilité : 8. Téléphone et adresse au premier écran à 320, 360, 390, 900, 960, 1024, 1100, 1180, 1280 et 1366 px ; Tab sans focus masqué sur les 24 premiers arrêts de l'accueil.
- Créativité : 7. Signature propre au cabinet ; pages intérieures sobres.
- Contenu : 8. Les deux F0 sont levés ; aucune note de travail ni procédure inventée relevée dans le texte des 6 pages.
- Technique : 8. 0 violation axe (6 pages à 1440, 390 et 320 px), 0 erreur console, 0 lien interne mort, 0 débordement, aucun texte sous 17 px.

## Vérification de REVISION-1

| Finding | État | Preuve |
|---|---|---|
| F0-1 crédit photo | levé | grep « Photos : » sur `dist/` : 0 ; pied vu sur 6 pages |
| F0-2 orientation non sourcée | levé | « Appelez le cabinet ou écrivez-lui. » ; grep « oriente » : 0 |
| F1-1 titre masqué à 1024x700 | levé | aucun texte coupé ni recouvert de 320 à 1366 px (`planche-heros.png`) ; effet de bord en F2-1 |
| F2-1 débordement mobile | levé | `scrollWidth` = fenêtre pendant 8 s (dont le balayage) à 11 tailles |
| F2-2 parallèle qui barre les titres | levé | au repos après défilement, aucun titre barré à 900, 960, 1024, 1100, 1180, 1280, 1366, 1440 et 1920 px |
| F2-3 vie privée | levé | un seul responsable (le cabinet) ; aucun cookie ni stockage dans `dist/` |

## Contrôles faits

- Captures de `.shots-davreux-avocats-awwwards-revue2/` (accueil, matières, 404) et captures ciblées dans `.shots-davreux-avocats-awwwards-rev2/` (cabinet, rendez-vous, mentions, premiers écrans, sans JS, mouvement réduit). Logo du pied absent de la capture en mouvement réduit sans défilement : image paresseuse (chargée après défilement, vérifié).
- Contrôle métier (QA-revue2) : aucune ligne ALERTE. « Expertise immobilière » (grep § 9) est l'intitulé publié par le cabinet ; les deux « % » sont l'encodage de l'URL OpenStreetMap.
- Couples avocat ↔ matière : non modifiés depuis la passe 1 (la révision ne change qu'une phrase de `matieres.astro`). Aucun montant sur le site.
- Mentions contre le § 7 : SRL, BCE, adresse, `tel:`, `mailto:`, 5 avocats et barreau prouvé, Ordres, lien du code, vie privée : présents.
- Mention KYW, logo et `noindex` : 6 pages sur 6.

## Findings

### F0, F1

Aucun.

### F2 (mineur)

**F2-1 · la figure de Thalès n'a pas une oblique droite** (`src/styles/site.css:43-44`)
Preuve : pente des segments (hauteur / quart de largeur), sommet puis trois bandes. 1440 px : 0,53 / 0,70 / 0,70 / 0,70. 1024 px : 0,62 / 1,01 / 0,83 / 0,83. 1100 px : 0,58 / 0,78 / 0,77 / 0,77. Visible sur `hero-1024.png`, `reduit.png` et `og.png`.
Cause : le sommet vaut 0,75 × `--h` (antérieur à la révision) ; depuis la correction F1-1, la bande « Personnes » grandit seule entre 1024 et 1100 px.
Correction : donner au sommet et aux trois bandes la même hauteur, y compris quand un texte s'allonge (grille à `grid-auto-rows: 1fr`), puis remesurer à 1024x700 et refaire `og.png`.

### F3 (finition)

Non traités depuis la passe 1 (hors périmètre de la révision) :
- **F3-1** `src/pages/rendez-vous.astro:26` : photo de luminaires (ville non précisée) à côté de « Venir au cabinet ».
- **F3-2** Espaces sécables avant la ponctuation haute dans le HTML (`cabinet` 7, `mentions` 8, `rendez-vous` 2, accueil 1) : écrire U+00A0.
- **F3-3** `/cabinet/` : « OBFG » non expliqué, « UCL » contre « Université Catholique de Louvain », matière « politique du logement » de Me Leprince absente.
- **F3-4** Le paragraphe « THALES conseille les entreprises (…) » est repris en entier sur l'accueil et sur `/cabinet/`.
- **F3-5** 404 : h1 « Hors de la figure » ; préférer « Page introuvable ».

Nouveaux :
- **F3-6** `src/styles/site.css:59` : « Personnes » est composé à près de la moitié de la taille d'« Entreprises » (`hero-1280.png`) et se lit comme un niveau inférieur.
- **F3-7** `src/pages/matieres.astro:6` : la description dit « avec l'avocat à contacter pour chacune » ; certaines matières ont deux avocats, celles du cabinet aucun. Écrire « avec les avocats qui les pratiquent à Namur ».
- **F3-8** `src/motion/thales.ts:112-117` : le balayage (3,6 s) repart 4 s après chaque interaction, alors que le commentaire dit « une fois ». Chaque passage reste sous 5 s ; le limiter à un seul serait plus calme.

## À confirmer avant envoi au cabinet (hors décompte)

- Me François Davreux absent de l'annuaire AVOCATS.BE (`a_verifier` déjà noté) : vérifier son statut (un honorariat changerait la mention « avocat »).

## Ce qui est bien (à ne pas casser)

1. La figure de Thalès qui mène aux trois groupes de matières, lisible et statique sans JS ou en mouvement réduit.
2. La page Matières : chaque matière avec les avocats qui la pratiquent, séparée des matières du cabinet entier.
3. La page Rendez-vous : numéro en grand, mise en garde de confidentialité, e-mail de chaque avocat, aucun formulaire.
