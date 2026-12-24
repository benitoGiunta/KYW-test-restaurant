# Revue portfolio · Goisse-Lamal & Associés · passe 1
Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un cabinet rural présenté comme une pile de sept fiches de matière, chacune avec ses avocats et une scène au trait tirée de la vie à la campagne.

Scores /10
- Design : 7,5. Pile et scènes au trait cohérentes et propres à ce cabinet (planche accueil, sanglier au labour) ; les vignettes d'équipe se cassent à 1024 px et les Mentions laissent la moitié du panneau vide.
- Usabilité : 7,5. Téléphone et adresse au premier écran de 320x640 à 1366x768, les 7 boutons de la pile sont atteignables à 4 tailles ; le focus passe sous l'en-tête ou la barre basse.
- Créativité : 8. La pile et les scènes dessinées évitent les clichés du métier (ni balance, ni marteau, ni colonnes).
- Contenu : 7. Fidèle aux sources, sans invention ; une faute en tête de la page Avocats et un titre incompréhensible sur Honoraires.
- Technique : 8. 0 violation axe (15 pages à 1440 et 390), 0 erreur console, 0 débordement, 493 liens internes sans mort, LCP mobile < 1 s et CLS 0 (QA).

## Contrôles métier (§ 9)
- Contrôle mécanique : aucune ALERTE. Les trois lignes « à juger » (« expertises », « experts ») viennent du texte d'honoraires du cabinet et ne revendiquent aucune expertise : conformes.
- Grep § 9 : « 10 ans » est la durée de conservation des dossiers (source vie privée) ; les « 3 % » et « 2026 % » sont des encodages d'URL. Rien à corriger.
- Couples avocat ↔ matière : 7 matières et 4 fiches comparées à `donnees.json` et aux textes (`equipe-*.txt`, `annuaire-*.txt`), aucun écart.
- Tarifs : aucun montant publié ni affiché ; texte comparé à `textes/honoraires.txt`, fidèle (« 40 ans », « extrême spécialisation » et conditions de paiement écartés).
- Mentions contre le § 7 : dénomination, forme, 2 BCE, TVA, 2 adresses, `tel:`, `mailto:`, 4 avocats et barreau, Ordre, `https://avocats.be/deontologie`, vie privée : complet. Aucun assureur publié.
- Formulaire : mise en garde exacte ; JS coupé, rien ne part (bouton désactivé, URL inchangée, `<noscript>`) ; « Zoé & fils » passe dans le `mailto:`.
- Aucun F0.

## Findings

### F1 (majeur)
- **R1** `src/pages/avocats.astro:9` : faute visible dans le chapô, « et depuis 1991 au Rue Pépin 26, 5000 Namur ». Preuve : HTML servi et `p-d-avocats`. Attendu : « depuis 1991 rue Pépin 26 à Namur ».
- **R2** `src/pages/honoraires.astro:31` : titre de section « Ce qui peut prendre en charge », phrase sans complément, sous laquelle figurent aussi les dépens. Preuve : capture pleine page Honoraires, 1440 et 390. Attendu : un intitulé nominal, par exemple « Protection juridique, dépens et aide juridique ».

### F2 (mineur)
- **R3** Focus clavier entièrement masqué (WCAG 2.2 AA, 2.4.11 ; déontologie § 8). Mesures : `/rendez-vous/` à 390x844, Tab sur « Objet » : champ à 798-918, barre basse à 778-832 ; Maj+Tab sur « Nom » : champ à 0-48, en-tête à 0-64. À 1280x720, Maj+Tab sur « Bureau » et « Matière » (centre à y=44, en-tête 0-72) et sur les liens « 01 Droit rural » et « 07 Droit pénal » de l'index de l'accueil (y=34). Attendu : `scroll-padding-top` (hauteur d'en-tête) et `scroll-padding-bottom` (barre basse) ou équivalent compatible avec Lenis, puis re-mesure.
- **R4** `src/pages/index.astro:55` : parenthèses imbriquées, « (Boulevard Lambermont 102/1, 1030 Bruxelles (Schaerbeek)). ». Attendu : « un bureau à Bruxelles, boulevard Lambermont 102/1, à Schaerbeek. »
- **R5** `src/styles/pages.css:9-12` : à 1024x700, l'équipe de la première fiche se casse (un portrait à droite du fondateur, deux sur la ligne suivante, sans nom visible). Preuve : capture ciblée 1024x700. Attendu : les vignettes secondaires restent groupées, sur une ligne (le groupe passe à la ligne en bloc), idéalement avec un nom lisible.
- **R6** `src/data/site.ts:115` : la fiche d'accueil titre « Droit immobilier » alors que la matière du cabinet est « Droit réel immobilier » (déontologie § 3 : les mots du cabinet ; l'intitulé court élargit la matière). Attendu : `court: 'Droit réel immobilier'`.

### F3 (finition)
- **R7** `src/pages/avocats.astro:17` : alt « Portrait de Eléonore Goisse » ; attendu « d'Eléonore Goisse ».
- **R8** `src/pages/honoraires.astro:9` : « L'avocat vous informe dès le premier rendez-vous… » est une phrase générale ajoutée à la voix du cabinet, qui publie déjà sa méthode (§ 5 la prévoit quand rien n'est publié) et ne publie rien sur le premier rendez-vous. Attendu : la retirer.
- **R9** `src/pages/matieres/[id].astro:16` : `<title>` « Successions et patrimoine » pour un H1 « Planification patrimoniale et successorale » ; descriptions « Droit rural : Le cabinet… » (majuscule après deux-points). Attendu : nom de la matière dans le titre, phrase de description sans préfixe.
- **R10** `src/pages/contact.astro:8` et `avocats.astro:8` : alt « Une personne pousse la porte du cabinet » attribue un dessin au cabinet (aucune photo des lieux). Attendu : « pousse une porte ».
- **R11** `/mentions/` à 1440 : contenu dans une colonne étroite, moitié droite du panneau vide. Attendu : centrer ou passer sur deux colonnes.
- **R12** Pied KYW à 12 px (mention et « Réalisé par »), sous les 17 px du § 8. Composant partagé `packages/kyw-footer` : à surcharger depuis le site ou à trancher au niveau de la campagne, sans modifier le paquet ici.

## Ce qui est bien
1. La pile de fiches avec, sur chacune, les avocats réellement rattachés, deux ou trois intitulés du cabinet et « Rendez-vous pour cette matière » (présélection vérifiée sur Droit pénal).
2. Les scènes au trait, liées à la ruralité, à la place de photos de banque ; les quatre portraits réels sur la page Avocats.
3. La sobriété déontologique : aucune trace de « spécialiste », de chiffre d'ancienneté ou de tarif ; formulaire et Mentions conformes ; aucun mouvement au repos.

## À vérifier avec le cabinet (hors site, sans finding)
- Bureau de Bruxelles publié par le cabinet, absent de la BCE comme unité d'établissement.
- « qu'il enseigne à Gembloux Agro-Bio Tech » et « sous la supervision de… » (Eléonore Goisse, administratrice depuis 2026) reprennent des pages anciennes.

## Non testé
Liens externes LinkedIn et OpenStreetMap (les liens avocats.be répondent 200, contrôle métier).
