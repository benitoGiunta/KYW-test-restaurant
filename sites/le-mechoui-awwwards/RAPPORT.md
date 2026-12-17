# Le Méchoui : variante awwwards
**Concept** : « La broche », une pique verticale traverse la page, chaque section est une pièce enfilée. **Stack** : Astro 5 + GSAP + Lenis, sans OGL (aucun GL, le concept est graphique et typographique). Base `/le-mechoui/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/le-mechoui-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.

## Scores du critique jury
Non réalisés : aucun outil Agent disponible dans cette passe et pas d'auto-notation. Passe QA sur mesures uniquement (self-score non fait). Le jury reste à faire.

## Mesures (passe finale, accueil)
LCP mobile 2112 ms (p.lede, était 2548 après l'audit de build), CLS 0, pas de loader, settledMs 2293, FPS 60 desktop et mobile, axe 0 violation (home et 404, la 404 en avait 1), overflow non, erreurs console 0, requêtes échouées 0, `reduced.hiddenText` 0 et `moving` false, cibles petites vides (étaient 7 desktop / 4 mobile), audit : 0 FAIL, 2 WARN. JS 61 Ko gz, page 287 Ko.

## Corrigé dans cette passe
- og.png composé depuis le hero réel (FAIL audit).
- Cibles tactiles : `.lien` en inline-block avec 0,75 rem de marge intérieure, soulignement conservé.
- Hover du logo de l'en-tête (couleur + décalage) ; hover des lignes d'index (fond teinté).
- Menu mobile : doublon « Appeler / Commander » retiré (phrase répétée sur 3 pages).
- Nœuds de la broche agrandis (1,8 rem) et repos accéléré (30 degrés par seconde).
- Hero : délai de l'accroche réduit (0,7 à 0,25 s) pour le LCP.

## Points non résolus
- [a11y] `keyboard.skipLinkFirst` false : faux négatif de l'outil, le lien « Aller au contenu » est bien le premier arrêt (la regex cherche « skip » ou « #main » dans le libellé français).
- [hover] `noHoverChange` h-03 (ligne d'index « Entrées ») : artefact de l'outil, le point de repos (1438, 450) tombe dans la rangée pleine largeur, donc déjà survolée ; test direct : `:hover` vrai, fond et translate changent.
- [motion] `idleMotion` false : les losanges tournent au repos mais la différence de pixels reste sous le seuil de l'outil ; non résolu, il faudrait un mouvement de repos plus ample (la pique qui respire).
- [audit] WARN « no sitemap » : sitemap-index.xml présent dans dist, absent de la racine de QA temporaire. WARN « sentence repeated 2x » sur /reservation/ : bloc d'actions de la page et du pied, volontaire.
- [hero] La pique passe entre le « o » et le « u » du titre desktop : non modifié.
- Non relu à l'œil : contrastNeedsReview (23 accueil, 93 carte), le chiffre « 2 à 25 € ».

## Placeholders et hypothèses (à remplacer par le client)
Voir RAPPORT phase 1 (conservé ci-dessous en substance) : numéro de rue 17-18 contre 17, téléphone mobile contre fixe 081 73 96 06 « à confirmer », photos du client absentes (bandeau grillades du site de commande). Aucun placeholder détecté par l'audit.

## Décisions de théâtre
Pas de loader, pas de GL, pas de follower. Accessoire retiré : aucun (passe finale non faite faute de critique).

## Leçons structurelles
Voir data/usage/test-4/lecons-proposees/le-mechoui.md.
