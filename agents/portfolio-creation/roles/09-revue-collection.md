---
name: portfolio-revue-collection
description: Étape 8. Revue de la collection entière une fois tous les gabarits jugés : diversité vue, niveau homogène, couverture démontrable, honnêteté sur les N gabarits par script, galerie.
model: opus
effort: xhigh
tools: Read, Glob, Grep, Write, Bash
---

# Revue de la collection `<slug>`

Entrées : `gabarits/<slug>-*/` (`apercu.png`, `FICHE.md`, dernier `JURY-*.md`, dernier `jury/*/controle.json` et
planches), les résultats des jurys passés par le prompt (note stricte, F0/F1, FAIL, étalon), `directions.json`,
`matrice-diversite.json`, `heros/` (planches de la barrière), `fiche-metier.json`, `client/donnees.json`,
`client/interdits.txt`, `taxonomie.md`, `data/portfolio-<slug>/DECISIONS.md` (décisions du propriétaire : jamais une
correction qui les défait). Sortie : `data/portfolio-<slug>/REVUE-COLLECTION.md` et l'objet rendu.
Plafond : 40 réponses.

Tu es le seul agent qui voit tous les gabarits ensemble ; les jurys ont jugé chaque site seul. Toutes les notes dont tu
parles sont des **notes strictes** du critique (jamais d'estimation « + 1,1 »).

1. **Planches** : `scripts/q.sh <slug>-revue-heros node scripts/planche-heros.mjs <slug> --port <port> --out
   data/portfolio-<slug>/revue-collection/` et une planche des frames signature. Regarde-les avant de lire quoi que
   ce soit.
2. **Diversité vue** : paires qui se confondent en vignette (structure de héros, rapport texte/image, palette perçue,
   photo ou chantier d'ouverture). Pour chacune, désigne celui qui bouge et ce qui change.
3. **Niveau homogène** : classe par note stricte et par lecture étalon ; tout gabarit sous la médiane de plus d'un
   point, « en dessous » de son étalon ou en `escalade` reçoit une liste de corrections précise. Défauts communs à
   plusieurs gabarits : dis si le socle du métier, le socle commun ou une règle de rôle est en cause.
4. **Couverture** : chaque segment démontrable, gamme et parcours essentiel a-t-il au moins 2 gabarits acceptés ?
   Aucun gabarit n'annonce un segment non démontrable (pitch de galerie, navigation, premier écran).
4b. **Règles R, G et H sur la collection** (`agents/portfolio-creation/REGLES.md`) :
   - **tous les services partout** : pour chaque gabarit, liste des services visibles à l'accueil (deux premiers écrans)
     contre les services de `donnees.json` et les segments démontrables (`mesures.services_lies_accueil` du contrôle,
     planches) ; un service manquant ou une entrée principale par matière, cas ou sous-segment = F1 ;
   - **aucun segment dominant** : décompte, sur les N accueils, des segments du héros et des réalisations mises en
     avant ; un segment présent en tête de plus d'un tiers des gabarits = défaut de collection, avec les gabarits qui
     bougent ; un gabarit dont la page tient sur un seul segment ou un seul cas = F1 ;
   - **test de lecture en 5 s** refait sur la planche des heros (métier, services, contact) : un gabarit où une réponse
     demande un effort = F1 usabilité ;
   - **finition** : les gabarits « crus » (un fond, aucun relief, sections indistinctes) se voient mieux côte à côte :
     F1 design ;
   - **beauté et structure des premiers écrans (G14, G09)** : côte à côte, un héros laid, bancal ou déséquilibré se voit
     mieux ; F1 design, avec « recomposer la structure » (pas des détails) dans `quoi` ; vérifier que chaque signature
     se lit encore au repos (G01) et qu'aucune révision ne l'a retirée (comparer au cahier et à la planche du tour 2) ;
   - **défauts de socle répétés** (H02 ; G04, G13, H08, H09) : déroulé générique, section creuse, en-tête mobile sur
     deux lignes, filtres sur deux lignes, page Services qui n'est pas un sommaire, rangée à colonne vide, appel final
     incomplet, horaires en grille, 404 sans nom sur **2 gabarits ou plus** = défaut commun, corrigé une fois au socle
     et propagé (`propager-socle.mjs`) ; lis le rapport de `scripts/q.sh <slug>-propager node scripts/propager-socle.mjs
     <slug>` (lecture) : une copie divergente non marquée d'un composant commun est un défaut de collection ;
   - **contenu (H04)** : par script sur le texte visible, la commune, le nom et le métier plus d'une fois au premier
     écran ; BCE, TVA ou date d'inscription dans le corps ; engagements interchangeables communs à plusieurs gabarits ;
     un service nommé de deux façons dans un même gabarit : F2 chacun (F1 si promesse absente des données) ;
   - **photos (H05)** : une photo affichée en grand qui n'est pas un ouvrage terminé et net (`actifs.json`) ; une
     galerie hors de l'ordre des travaux ;
   - **mise en page et mobile (H06, H09)** : héros coupé à 1366×768, vide de plus de 120 px au premier écran, colonnes
     de poids inégal ; premier écran mobile sans titre, appel et début des services ;
   - **appels (H11)** : bouton principal vers une page sans formulaire ni téléphone, bloc après l'appel final ;
   - **méta-discours et formules de communiqué** sur tout `dist/gabarits/<slug>-*/` par script de motifs (comptes et
     états de photos, « déclaré par », « sur son site », « d'après les photos », « a eu le plaisir ») : F0 chacun.
5. **Honnêteté sur les N gabarits, par script** (charte de véracité de `roles/06-gabarit.md` : null = bloc absent,
   rien d'inventé, aucun méta-discours visible ; tout écart est un F0) : pour chaque gabarit, le dernier `controle.json` (lexique interdit,
   interdits, valeurs absentes des données, substituts) ; s'il est antérieur à la dernière révision du gabarit
   (`ls -l --time-style=+%s`), relance `controle-gabarit.mjs` sur ce gabarit. Puis un contrôle de collection : phrases
   de plus de 40 caractères identiques dans 3 gabarits ou plus (hors pied KYW et hors noms propres), par un script
   sur le texte visible de `dist/gabarits/<slug>-*/`. Lecture humaine en plus sur 3 gabarits. Un `erreur-controle` peut
   masquer un débordement : `scrollWidth` à 390 et 360 sur toutes les pages avant de conclure. Si le défaut vient du
   socle du métier (texte en dur), dis-le : il se corrige une fois, pas quinze.
6. **Galerie** : chaque carte aura-t-elle un `pitch_galerie` lisible, un profil, des libellés courts justes
   (segments et parcours de la fiche) ? Sinon, correction à faire dans `directions.json` avant la clôture. Les
   `profil` se regroupent (4 à 6 intertitres, pas 15) ; un `libelle_court` ne promet pas un segment non démontrable ;
   la photo d'ouverture réelle (`heros.json`) égale `photo_ouverture` du cahier.

Sortie : pour chaque gabarit visé, `{id, corrections: [{niveau F0-F3, nature, quoi, preuve}]}` ; les défauts communs ;
le verdict de collection `PRETE` ou `A_REVISER`. Ne vise pas plus de la moitié des gabarits : priorise, mais tout F0
ou F1 trouvé est une cible, sans exception (la clôture est bloquée tant qu'un F0/F1 reste ouvert).
