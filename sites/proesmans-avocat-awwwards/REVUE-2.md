# Revue awwwards · Proesmans Avocats · passe 2

Verdict : **A_CORRIGER** (F0 : 0 · F1 : 0 · F2 : 2 · F3 : 8)

Lecture en une ligne de l'idée du site : la phrase du cabinet, coupée par une marge bordeaux, oppose « voir avant » et « les ennuis après ».

## Scores /10

- Design 7 : accueil net ; les bandes des pages intérieures portent désormais téléphone et adresse, mais restent de grands aplats presque vides (planche 1440 cabinet, honoraires, mentions).
- Usabilité 7 : téléphone au premier écran des 7 pages à 10 tailles ; des boutons passent sous l'en-tête au Maj+Tab.
- Créativité 7 : la coupure avant / après sort de la phrase du cabinet.
- Contenu 8 : faits sourcés, répétitions d'Honoraires et formules forcées supprimées.
- Technique 8 : 0 erreur console, 0 violation axe (7 pages à 320/390 et 1024/1440), 17 liens internes et ancres sans lien mort, 0 débordement ; CLS bureau au-delà du seuil sur Matières.

## Corrections de REVISION-1 : les 7 sont faites

| id | vérification |
|----|--------------|
| F1-1 bloc adresse tronqué | fait : `clip-path: none` partout, aucun texte du bloc de fin hors fenêtre après défilement (7 pages, 320 à 1440) |
| F1-2 téléphone au premier écran | fait : lien `tel:` entier et cliquable sur 7 pages à 320, 360, 390, 768, 900, 1024, 1100, 1280, 1366, 1440 (reste l'adresse sur la 404, F3-5) |
| F1-3 phrase de la 404 | fait : « Cette page n’existe pas. Revenez à l’accueil. » |
| F2-1 « Voir avant. » | fait : « Nous joindre » sur les 7 pages |
| F2-2 bandes pleines de redites | fait : téléphone et adresse complète, redites retirées |
| F2-3 redites d'Honoraires | fait |
| F2-4 navigation sans JavaScript | fait : liens visibles à 320 et 390, pas de bouton « Menu », 0 débordement ; menu actif après navigation, fermé par Échap |

## Contrôles de déontologie et croisés (aucun F0)

- Grep § 9 sur `dist/` : seulement `201%` et `205020%` (URL encodée dans le CSS et le plan). Faux positifs.
- Contrôle métier relancé : aucune ligne ALERTE, « à juger » ni montant ; `avocats.be/deontologie` et `aide-juridique` en 200 ; 0 police tierce.
- Couples avocat ↔ matière : les 8 matières de Jean Proesmans affichées sont celles de `donnees.json` ; les groupes entreprise et famille ne sont rattachés à personne.
- Tarifs : aucun montant ; phrase du mandat conforme à la source.
- Mentions : dénomination, avocat et barreau, BCE 0831.822.312, adresse, `tel:`, deux `mailto:`, Ordre, code, vie privée et APD présents.
- Formulaire : mise en garde au-dessus du bouton ; JS coupé, bouton désactivé et Entrée n'envoie rien.
- Aucun avis, chiffre argument, promesse, comparaison, « spécialiste », cas client, note de travail ou valeur fictive. Mention KYW et `noindex, nofollow` sur les 7 pages.

## Findings

### F2-1 · Liens focalisés masqués sous l'en-tête collant au Maj+Tab (WCAG 2.4.11 AA)
- Fichier : `src/styles/site.css:14` (`.entete` collant) sans `scroll-padding-top` sur `html`.
- Preuve (2 s de repos après chaque touche) : accueil à 1440, « Appeler le 0497/38.34.85 » et « Prendre rendez-vous » à y 0-51 sous un en-tête de 76 px, donc entièrement cachés ; Matières à 1440, « 0497/38.34.85 » à y 22-66. À 1024 et 1440, les titres liés des deux domaines perdent leur première ligne. Rien à 390 (en-tête non collant). La passe 1 notait « jamais masqué » : la mesure de cette passe la contredit.
- Correction : `@media (min-width: 48rem) { html { scroll-padding-top: 5rem; } }`, puis vérifier que les ancres (`scroll-margin-top` de 5rem déjà posé sur `.section`) ne doublent pas le décalage.

### F2-2 · CLS bureau sur Matières : 0,077 à 1440, 0,070 à 1280
- Fichiers : `src/motion/seuil.ts:13` et `:94-97` (`DEPART = 1.35`, `--marge`), `src/styles/site.css:25-27`.
- Preuve : deux passes identiques ; `layout-shift` nomme `.seuil__avant`, `.seuil__apres` et `section.domaine` (descentes de 28 à 37 px pendant l'arrivée de la marge). La colonne de droite, qui porte le sommaire, se rétrécit et repousse la page. Mobile : 0. Rendez-vous bouge aussi (0,02 à 0,024, sous le seuil).
- Correction : ne pas animer la largeur de colonne sur les pages intérieures (`.seuil--page` à `--marge: 1` dès le premier rendu, ou effet sur le seul fond).

### F3-1 · Marche entre les deux aplats bordeaux de la 404 (reste F3-2 de la passe 1)
- Preuve : planche `404-site`, d-02 à d-07.

### F3-2 · Voix et paragraphe « Médiation » (reste F3-3)
- « Confiez-nous vos impayés. Nous pratiquons » (première personne) à côté de « Le cabinet assure » ; « Médiation » ne dit rien du cabinet. Textes du cabinet : harmoniser sans ajouter de fait.

### F3-3 · « Sans script » dans le `<noscript>` (reste F3-4)
- `src/pages/rendez-vous.astro:38`. Écrire « Vous pouvez aussi appeler le … ou écrire à … ».

### F3-4 · Numéro du bloc de fin : 37 px de haut à 360 (reste F3-5)
- `.talon__tel`, 7 pages. Porter à 44 px.

### F3-5 · Adresse absente du premier écran de la 404
- `src/pages/404.astro` : téléphone présent, adresse hors écran à toutes les tailles mesurées sauf 390x844. Ajouter l'adresse sous « Erreur 404 ».

### F3-6 · Deux blocs d'appel empilés
- Honoraires et Matières : « Prendre rendez-vous / Appeler le … » puis aussitôt « Nous joindre / 0497/38.34.85 » (les deux visibles dans le même écran à 1440 sur Honoraires).

### F3-7 · Espaces insécables manquantes avant « : » et après « «  »
- À 320, « rattachement » et « : » se séparent sur Mentions ; à 1024, « « techniques » se coupe après le guillemet sur Matières.

### F3-8 · Sommaire de Matières à 768 px
- Colonne de 26vw : « L’entreprise et la / vie / professionnelle » sur trois lignes (`.seuil__apres`). Réduire le corps ou élargir la colonne entre 48 et 60rem.

## Ce qui est bien (à ne pas casser)

1. Le premier écran de l'accueil et l'OG : phrase exacte, « avant » immense, « après ! » dans sa marge.
2. L'honnêteté des données : un seul avocat, matières préférentielles séparées, aide juridique formulée exactement, formulaire qui n'envoie rien.
3. La robustesse : 0 débordement et 0 violation axe, navigation sans JavaScript, mouvement de repos arrêté (deux captures identiques après 6 s), CLS 0 au téléphone.

## Hypothèses de la revue

Build non relancé (aucun fichier de `src/` ni de `public/` plus récent que `dist/`). Captures de QA-revue2 pour l'accueil, Matières et la 404 ; cabinet, honoraires, rendez-vous et mentions capturés par cette revue. Contrôle métier relancé. Mesures par scripts `proesmans-avocat-awwwards-r2-*` du scratchpad, serveur sur 5486 arrêté. Le texte à 12 px du pied KYW vient du paquet partagé : hors périmètre. La SRL 0835.333.316 et la licence de la photo de Luc Viatour restent à vérifier hors site.
