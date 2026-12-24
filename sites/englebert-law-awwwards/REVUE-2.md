# Revue awwwards · Englebert (Namur) · passe 2

Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site : le trait orange du logo devient surligneur, puis barre de censure qui se lève, pour un avocat de la liberté d'expression.

## Scores /10
- design : 8 (hero bureau aligné, photo fondue dans le fond, `elr2-hero-1440` ; en-tête mobile sur une rangée de 86 px).
- usabilité : 6 (ancres depuis l'accueil réparées, mais les trois ancres internes de Matières ne défilent pas à 1440 x 900).
- créativité : 7 (barre de censure liée au métier, fermée dès le premier rendu et levée en moins de 0,8 s).
- contenu : 8 (faits confrontés au dossier, honoraires corrigés ; une phrase contradictoire sur Contact).
- technique : 7 (7 pages à 1440, 1024, 768, 390, 360, 320 : 0 erreur console, 16 liens internes sans 404, 0 débordement de page ; bug d'ancre).

## Vérification de REVISION-1
| id | résultat | preuve |
|---|---|---|
| F0-1 | tenu | phrase corrigée dans le `dist/`, aucun montant |
| F1-1 | tenu pour l'accueil et le retour arrière | 3/3 ancres à `top=0` à 1440 et 390 ; retour : position restaurée (écart de 14 px au plus). Voir F1-1 ci-dessous pour les ancres internes |
| F1-2 | tenu | mots-clés en texte courant, points médians |
| F1-3 | tenu | « Trois matières. » |
| F2-1 | tenu | conditions, art. 3.2 confronté au texte du PDF |
| F2-2 | tenu | `.premiere` à la première visite seulement ; barres à 0 % avant 1,1 s |
| F2-3 | tenu (code) | 0,28 s + 0,32 s dans `motion/setup.ts` |
| F2-4 à F2-8 | tenus | accueil en trois lignes ; téléphone et boutons à 17 px ; légendes 14 px ; meta « lien vers la carte » ; « 6e étage, bte 7 » ; hero aligné |
| F2-9 | tenu à 360 et 390, pas à 320 | voir F2-3 |
| F2-10 | tenu | trois formulations relues dans le `dist/` |

Déontologie : grep § 9 = « Spécialisation(s) » (prouvées par `donnees.json`), « garantie » (texte du cabinet sur la procédure), « 100% » (CSS). Aucun avis, chiffre commercial, cas client ni tarif ; mise en garde de confidentialité présente, formulaire `mailto:`, Mentions complète. Mention KYW, logo, noindex, `lang="fr"` et h1 unique sur les 7 pages. Mouvement réduit et sans JS : rien de masqué.

## Findings

### F0 bloquant
Aucun.

### F1 majeur
- **F1-1 · les ancres internes de Matières ne défilent pas** · `src/engine/scroll.ts:22` (`new Lenis({ …, anchors: true })`) avec le routeur client d'Astro. Clic réel (et touche Entrée) sur « Liberté d'expression », « Droit de la création », « Procédure civile » en tête de `matieres/` : l'URL change, `scrollY` reste à 0.
  - 1440 x 900 : 0 sur 3 (cibles à 515, 1431 et 2098 px).
  - 1280 x 720 : 1 sur 3. 1920 x 1080 : 2 sur 3.
  - 1024 x 768 et 1536 x 864 : 3 sur 3. 390 px : 3 sur 3 en chargement direct, 0 sur 1 après une navigation depuis l'accueil (ancre 2).
  - Sans JS : le saut natif fonctionne (`y=2090`).
  - Antérieur à la révision : le build `b08c8f92a` échoue aussi à d'autres tailles (la passe 1 ne l'avait pas vu).
  - Cause probable (trace) : le clic émet `popstate`, suivi d'un `scrollTo` instantané vers l'ancienne position, qui annule le défilement de Lenis.
  - Correction : retirer `anchors: true`, ou intercepter le clic sur les liens `#` de la page (`preventDefault` puis `lenis.scrollTo`, en capture, avant le routeur). Vérifier les 3 ancres à 1280, 1440, 1920 et 390, après chargement direct et après navigation.

### F2 mineur
- **F2-1 · contradiction sur la page Contact** · `src/pages/rendez-vous.astro:32`. Le chapeau dit « Par téléphone ou par e-mail », le bloc Échanges « La communication se fait par e-mail uniquement ». L'art. 1.6 des conditions vise la correspondance et les documents. Écrire : « La correspondance et les documents s'échangent par e-mail ; le cabinet ne tient aucun dossier papier. »
- **F2-2 · ponctuation sans espace insécable dans les textes des pages** · `src/data/site.ts` et pages `.astro`. À 320, 360 et 390 px, la ligne commence par « : » dans « Droit de la création : droits d'auteur » (accueil et Matières, planches `home` m-02 et `englebert-law-item` m-03 du QA). À 320, même cas sur Le cabinet et avec « « tout sécuritaire » ». Espaces simples avant `: ; ? ! »` ou après `«` dans le texte du `dist/` : cabinet 12, accueil 7, Matières 7, Contact 3, Mentions 1, 404 1. Mettre U+00A0.
- **F2-3 · en-tête à 320 px** · `src/styles/base.css:159`. « ENGLEBERT » passe sous le bouton « Menu » (lien de 111 px pour 138 px de contenu, capture `elr2-320`), sur les 7 pages. Réduire le nom ou les marges sous 340 px.

### F3 finition
- F3-1 : deux `contentinfo` (pied du site + `kyw-footer`), axe modéré sur les 7 pages (report de la passe 1).
- F3-2 : liens des Mentions à 17-19 px de haut (report).
- F3-3 : Honoraires, les deux derniers paragraphes flottent avec de grands vides (`elr2-390-honoraires`, `elr2-1440-honoraires`) ; les regrouper.
- F3-4 : sans JS, le bouton « Menu » ne fait rien (report ; la navigation du pied reste).
- F3-5 : accueil, mots-clés séparés par des virgules avec majuscules (« Liberté d'expression, Liberté de la presse ») ; reprendre les points médians de la page Matières.

## Ce qui est bien
1. Contenu sobre et rattaché au cabinet : spécialisations datées, doctrine, photos créditées.
2. Parcours contact : « Appeler » et le numéro dès le premier écran mobile, formulaire qui dit ce qu'il fait, mise en garde.
3. La barre levée sur « liberté d'expression » et la transition en trois traits donnent une identité nette, désormais courte.

## Limites de la revue
- Captures et LCP/CLS : ceux de `QA-revue2.md` (3 pages). Les 4 autres pages ont été mesurées et capturées par scripts temporaires (scratchpad de session, non commités).
- Chromium headless seulement ; les liens externes (PDF, LinkedIn, OpenStreetMap) n'ont pas été ouverts.
