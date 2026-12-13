# Gecko Thai Kitchen : variante awwwards
**Concept** : « l'heure de retrait » : l'heure réelle du visiteur + 30 min pilote tout le site (palettes à volets, rideau numéroté, intro qui roule jusqu'à l'heure). **Stack** : Astro 5 + GSAP + Lenis, sans OGL (pas de GL : le concept est typographique et horaire). Base `/gecko-thai/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/gecko-thai-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.

## Scores du critique jury (passe finale, critique auto-notation)
Self-score, non indépendant : l'outil Agent n'est pas disponible dans cette session, aucun critique neuf n'a été lancé. Pas de scorecard jury chiffrée ; la phase 3 a été menée sur preuves mesurées (captures, audit, report.json). Estimation jury non donnée (pas de critique indépendant).

## Mesures (passe finale, serveur de QA, shoots ciblés)
- Accueil : LCP mobile 1376 ms (img), CLS mobile 0,057 avant correction puis 0 (mesure CDP CPU 4x, 4G) ; 0 erreur console, 0 requête échouée ; axe 0 ; réduit : hiddenText 0, moving false ; idleMotion true ; settledMs 2373 ; FPS 60 desktop et mobile ; pas de débordement ; noHoverChange vide ; clavier sans foyer invisible.
- Réservation : LCP 980 ms (h1), CLS 0,003, axe 0, hiddenText 0, FPS 60, pas de débordement.
- 404 réelle (`404.html`) : axe 0, CLS 0, hiddenText 0, cibles petites vides.
- Audit : 0 FAIL, 13 WARN (avant : 16). Page la plus lourde 294 Ko (JS 61 Ko gz, images 159 Ko, polices woff2).
- Carte : mesures de la passe captures conservées (0 erreur, CLS 0,008, axe 0) ; hiddenText, noHoverChange et h4 corrigés par la même cause que l'accueil, non re-shootée en entier.

## Corrections de la passe QA
1. `reduced.hiddenText` 1 → 0 : `<p class="curtain__num">` du rideau (invisible au repos) passé en `<div>`.
2. `hover.noHoverChange` : logo « Gecko » (espacement et soulignement au survol/focus) et liens téléphone (`.lien`).
3. Cibles tactiles : liens du pied et téléphone en `inline-block` avec marge verticale ; reste un lien courriel en ligne dans une phrase (exemption WCAG 2.5.8 des liens dans le texte).
4. Titres : h4 du tableau des prix → `<p class="prix-titre">` ; titres du pied et adresses de la réservation en h2 (plus de saut h1 → h3 ni h2 → h4).
5. CLS mobile 0,057 → 0 : l'heure « 30 min » (244 px) puis « HH:MM » (207 px) changeait le retour à la ligne du bloc retrait sur mobile ; grille à une colonne sous 52rem. Ajout du préchargement de General Sans 600 et de polices de repli à métriques ajustées (Arial, size-adjust).
6. 404 contrastes (axe) de la passe captures : faux positif (réponse brute du serveur) ; la vraie `404.html` a 0 violation.

## Points non résolus
- [WARN audit] « phrase répétée » sur les horaires et les prix : données réelles du client affichées par adresse et par jour (ex. 10 jours identiques), justifié.
- [WARN audit] « no sitemap » : sous la racine de QA ; `sitemap-index.xml` et `sitemap-0.xml` présents dans `dist/gecko-thai/awwwards/`. « no robots.txt » : meta noindex + robots.txt du dépôt.
- [Jury] aucun critique indépendant (voir plus haut) : scores Design/Usability/Creativity/Content non chiffrés.
- [Contraste] `contrastNeedsReview` 28 sur l'accueil (texte orange/noir sur volets) : axe n'a pas pu trancher, non relu un par un faute de budget d'étapes.
- Options non faites : aperçu image au curseur sur la carte, « ouvert / fermé » par adresse.

## Placeholders et hypothèses (à remplacer par le client)
Aucun placeholder inventé (pas d'avis, réseaux, distinctions, photo de salle). Données douteuses laissées telles quelles : 14 Guay Tiew Nam (Namur 12,50 € « avec supplément », Grez-Doiceau 10,00 à 12,50 €) ; 36 Kiew Krob (description Grez-Doiceau mentionne 14,50 € pour un prix de 11,50 €) ; 39 Pla Muk Tod et 42 Mu Dat Diow (prix résiduels dans les descriptions, 14,50 € retenu) ; boissons seulement pour Grez-Doiceau ; plats absents de la carte Namur affichés « Non listé à la carte de Namur ». Heure de retrait calculée sur l'horloge du visiteur (pas Europe/Brussels). Adresse JSON-LD = Grez-Doiceau, Namur en `department`.

## Décisions de théâtre
Ni loader ni GL (le concept est l'horloge, le LCP reste une image). Repos : les secondes et les deux-points bougent (idleMotion true). Accessoire retiré : l'aperçu image au curseur sur la carte (jamais ajouté, coupé de la liste) ; rien d'autre de décoratif n'a été coupé.

## Leçons structurelles
Proposée dans data/usage/test-4/lecons-proposees/gecko-thai.md.
