# Révision final 3 · consultants-gestion-d15 (25/12/2026)

Verdict traité : `JURY-final3.md` (A_REVISER, note stricte 6,9). Numéros = tableau de JURY-final3.md.
Preuves : `.logs/consultants-gestion-d15r3-mesure.log` (7 tailles × 5 états de course), captures dans
`<scratchpad>/consultants-gestion-d15r3/` (acc-<taille>-<o>.png, portes-390/768.png, evaluation-1440.png), contrôle
`qa/controle-revision.json`.

## Signature retravaillée (1, 3, 13, 14, 20, 21, 23, 2)
La scène garde l'arche qui s'ouvre (0-40 % de la course, 150vh au lieu de 120vh) et le titre qui se range, puis :
- **Passage** (42-86 %) : un cartouche papier entre dans le bas de l'arche ; les cinq opérations s'y succèdent
  (« 1 / 5 · Cession », cédant qui entre par la gauche, verbe en italique prune, repreneur qui entre par la droite).
- **Fermeture** (86-95 %) : deux battants prune glissent des piédroits et se joignent ; la porte fermée porte
  « Bouclage », **23** en grand italique, le libellé FUSACQ complet et « Parcourir les opérations » (lien visible
  et focalisable seulement porte fermée, classe `est-signee` posée par `motion/arche.ts`).
- Les cinq petites portes vides sous l'approche sont supprimées ; la section « Cinq entreprises » est masquée quand
  la scène tourne (`.ouverture.est-epinglee ~ .section--portes`) : une seule présentation des opérations (23).
- **1, 3, 13 (F0/F2)** : l'approche prend la case de la preuve (même cellule de grille, fondu croisé 25-40 %) ; plus
  rien sous elle dans la colonne. Mesure (recouvrement approche/intro/arche, px) : 0 à 1440×900, 1280×720, 1536×864,
  1366×768, 1280×800, 1024×768, 1920×1080, à 0/30/60/80/100 % ; marge libre sous l'approche 142 à 407 px. **Fait.**
- **2 (F1)** : libellé complet « transactions M&A réalisées, classement FUSACQ 2025 (top 20 des banques d'affaires en
  volume de transactions) » sur l'accueil (preuve du premier écran et porte fermée). **Fait.**
- **21 (F2)** : preuve en grand chiffre (« 23 » italique prune, libellé à côté, « Cabinet fondé en 2009 ») ; 36 px à
  390 pour rester sous le h1 (WARN h1-accueil sinon). **Fait.**
- **4, 20 (F2)** : seuil tracé par le canvas (base de la porte) : à 0 % l'arche est un dessin entier, posé au-dessus
  du bas de l'écran à 1440 et 1024 (captures acc-1440x900-0, acc-1024x768-0). **Fait.**
- **14 (F1)** : fait comme ci-dessus (cédant et repreneur lisibles dans l'arche, porte qui se ferme sur la signature).
- **8 (F3)** : arche finale à 37-40 % de la largeur (bornée par la hauteur d'écran pour garder le portrait entier) :
  **non fait**, écart déjà assumé par la revue de collection.

## Mobile, 768 et mouvement réduit (15, 25)
- Les cinq portes défilent au doigt sous 1280 (42 % de largeur à 768, 80 % sous 768) : plus de grille 3 + 2 trouée.
- Geste tactile : timeline de vue en ligne (`view-timeline: --porte inline`) : quand une porte gagne le milieu, le
  verbe et le repreneur entrent (passage de main) ; sans `animation-timeline` ou en mouvement réduit, tout est posé.
  scrollWidth = 390 et 768. **Fait (version courte).**

## Autres corrections
- **5, 24 (F2/F3) « + » de la FAQ** : la didone le dessinait en trait de cheveu ; composé en Supreme 1,75 rem prune. **Fait.**
- **7 (F2) mentions légales** : ligne au pied « Mentions légales : Closing SRL · BCE 0600.960.629 · siège : adresse »
  (données). Texte de confidentialité absent du dossier : non inventé, ajouté à `client/a-demander-au-client.md`. **Partiel.**
- **6, 17 (F2) fiches sans arche** : toutes les fiches ont leur porte ; sans preuve au dossier, l'arche mène aux
  missions de la même famille (« Elle se mène avec »). **Fait.**
- **18 (F2) colonne gauche vide** : la porte (ou la phrase) est collante à partir de 1024. **Fait.**
- **19 (F2) contenu répété** : « Le chemin d'un dossier » retiré d'acquisition et levée de fonds ; gardé sur la seule
  transmission familiale (sans voisine ni opération, elle tomberait à 121 mots, FAIL page-pauvre). Le résumé des fiches
  voisines est maintenant affiché partout. Même article sur montage et levée : non traité. **Partiel.**
- **26 (F3)** associés côte à côte sous 1024 ; **27 (F3)** h1 mobile d'un cran plus petit (39 px à 390) ;
  **28 (F3)** frontons des familles à `min-height: clamp(9rem, 15vw, 13rem)`. **Faits.**

## Non faites (raison)
- **16 (F2) crénage** : `font-kerning: normal` posé, sans effet mesurable : la police n'a pas de paire « va »
  (largeur identique 107,6 px avec et sans crénage). Correction par span ou autre coupe à faire ; leçon ajoutée.
- **22 (F2) années des cas** : `annee` = année de collecte pour toutes les références (déjà dans a-demander-au-client) ;
  Situation repliée non traitée (plafond de réponses).
- **9, 10, 11 (F3)** : portrait de /proposition, deux associés sur trois (le troisième est le portrait de l'arche),
  /etudes-de-cas repliées au mobile : non traitées (plafond).

## Contrôle
`controle-gabarit` (15 pages) : **0 FAIL**, 8 WARN page-pauvre (fiches peu documentées, proposition).
`apercu.png` recopié (accueil 1440×900, 0 %).
