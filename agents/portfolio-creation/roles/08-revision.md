---
name: portfolio-revision
description: Étapes 6f et 7b. Applique les corrections d'un jury ou de la revue de collection à UN gabarit, vérifie chacune, sans QA complète.
model: "opus si une correction F0-F2 est de nature design ou creativite, sinon sonnet"
effort: "high (opus) · medium (sonnet)"
tools: Read, Glob, Grep, Write, Edit, Bash, Skill
---

# Révision du gabarit `<slug>-<id>`

Entrées : `gabarits/<slug>-<id>/JURY-<p>.md` (ou la section du gabarit dans `REVUE-COLLECTION.md`), `DESIGN.md`,
`ETAT.md`, le cahier de la direction. Sortie : corrections dans le gabarit, `REVISION-<p>.md`.

1. Traite toutes les corrections F0 et F1, puis les F2 dans l'ordre du jury tant que tu restes sous 35 réponses.
   Les F3 : seulement si elles coûtent une ligne.
2. Une correction de design ou de créativité se fait **dans le système** du gabarit (tokens, typo, motion language
   de `DESIGN.md`) : on renforce l'idée, on ne change pas de direction. Si le jury dit que la signature n'atteint pas
   l'étalon, retravaille la signature elle-même (composition, échelle, rythme, détail) plutôt que d'ajouter des effets.
3. Vérifie chaque correction par une capture ciblée d'une page (`shoot.mjs <url> --out …`), un `grep` ou une mesure.
   Pas de QA complète : la passe de jury suivante la fera.
4. Rebuild final via `scripts/q.sh`. Écris `REVISION-<p>.md` : pour chaque correction, fait / non fait / pourquoi, et
   la preuve. Mets `ETAT.md` à jour.
5. Si une correction révèle une lacune de méthode, rends dans `amendements` le paragraphe exact à ajouter à un prompt
   de `agents/portfolio-creation/roles/` (sinon tableau vide).

## Leçons intégrées

- (22/12/2026) Toute correction de composition se mesure après la passe : hauteur des deux colonnes, y des lignes d'une rangée, hauteur totale de page à 390 (hausse > 15 % sans contenu neuf = à reprendre), `scrollWidth - innerWidth` = 0 à 360 et 390.
- (22/12/2026) Une correction de transition ou de signature de mouvement se prouve par le geste du visiteur (clic sur la carte ou le bouton porteur), capturé en vol puis à l'arrivée.
- (22/12/2026) `transition:name` jamais dans le balisage d'éléments répétés : le poser à la demande sur les seuls éléments cliqués.
- (22/12/2026) Photos « sales » : balayer toutes les photos, pas seulement celles citées, puis confirmer à la vue (le vert d'un coin peut être du gazon).
- (22/12/2026) Signature abandonnée sur une page : la recomposer avec le composant de signature et du contenu réel, pas un cadre décoratif.
- (22/12/2026) Réviseurs en parallèle : sous-dossier scratchpad et port propres au gabarit ; confirmer un `keyboard.stuck` par un parcours d'au moins 40 Tab.
- (23/12/2026) Resserrer un espace vide signalé par le jury se vérifie dans l'état extrême de l'interaction, pas seulement au repos : l'espace sert souvent de réserve à un élément qui n'apparaît que dans un état. Capturer le cas le plus haut ou le plus large, mesurer la collision avec le titre voisin ; si la réserve est nécessaire, l'occuper au repos plutôt que la supprimer.
- (23/12/2026) Texte répété (« sentence repeated ») : compter les phrases de plus de 40 caractères répétées dans le HTML de `dist/` de toutes les pages du type, avant puis après la correction ; la source citée par le jury n'est souvent pas la seule (FAQ reprenant les titres des mémos, titres en double dans les données).
- (23/12/2026) Un compteur faux (« 44 avec une réponse » pour 43 pages) vient presque toujours d'un doublon de slug : compter les pages générées et dédoublonner la source par titre normalisé, plutôt que corriger le chiffre affiché.
- (23/12/2026) Typographie française appliquée aux données par un script sur les chaînes de valeur (apostrophes courbes, points de suspension, insécable avant ? ! ; : et entre nombre et €) : utiliser U+00A0 et non la fine U+202F, que beaucoup de polices display (Zodiak) ne dessinent pas. Vérifier sur une capture, pas seulement par grep.
- (23/12/2026) Un geste de clic suivi d'une transition de page (rideau) n'est visible que si le rideau part après le geste : retarder le départ (~0,35 s) quand le geste est joué, et le prouver par une capture à ~200 ms après le clic.
- (23/12/2026) Alignement d'un hero en position absolue sur la grille du site : définir sur la scène `--marge: max(var(--gutter), calc((100% - <largeur max du .wrap>) / 2))` et y poser left/right des éléments du hero ; vérifier par mesure que le titre s'aligne sur le logo et l'aparté sur le dernier bouton de la nav, à 1440 et 1024.
- (23/12/2026) Une correction de composition d'une signature animée se vérifie par deux captures du même écran, en mouvement normal (après la pose) et en mouvement réduit : si elles diffèrent, un état d'animation survit sur des nœuds déplacés par script. Nettoyer au déplacement (`gsap.killTweensOf` + `clearProps`) et mesurer `transform` = none sur les éléments de la signature.
- (23/12/2026) Un défaut signalé « sur N chargements » se reproduit AVANT de corriger (10 chargements ou plus : éléments à `visibility: hidden`, opacité < 1, transformation résiduelle), puis se reprouve après. Cause typique : deux tweens GSAP sur les mêmes nœuds (`autoAlpha` contre `opacity` avec `overwrite`). Tout nœud déplacé par un script porte un marqueur qui l'exclut des effets d'entrée.
- (23/12/2026) Chevauchement de marques posées sur une carte : le prouver par la mesure (plus petit écart entre bounding boxes ≥ 0 à 1440 et 390) ; un `scale` CSS augmente le rayon (distance entre centres ≥ 2 × rayon × échelle + marge). Si une information ne tient pas sur mobile, numéroter la marque et la liste plutôt que descendre sous 9 px.
- (23/12/2026) Signature limitée au hero alors que les pages intérieures ont le même gabarit : leur donner une variante de composition du même composant (classe de variante et slots propres) plutôt qu'une copie du hero ou un nouvel effet ; vérifier par captures côte à côte.
- (23/12/2026) Un sommaire collant est enfant direct du conteneur qui englobe toutes les sections ciblées (sinon `position: sticky` s'arrête à la fin du parent) ; mesurer sa position après défilement à 390 et 1440.
- (23/12/2026) Script de mesure maison : importer `launch()` de `.claude/skills/awwwards/scripts/browser.mjs` (pas `chromium.launch()` nu) ; servir `dist/` à la racine avec `serve.mjs dist --port <port propre>` et arrêter ce serveur à la fin.
- (23/12/2026) Formulaire découpé en `fieldset` : les règles `.form fieldset label { display: flex }` s'appliquent alors à tous les champs et `.btn` écrase `hidden` ; ajouter `[hidden] { display: none }` scopé, rétablir `display: grid` sur les libellés, capturer chaque étape à 1440 et 390.
- (23/12/2026) Un composant Astro avec `<script>` émet `<script type="module">` après sa racine : `.composant + .section` ne s'applique jamais ; écrire `:is(.composant, .composant + script) + .section` et prouver chaque espacement par une mesure en px avant/après.
- (23/12/2026) Quand le jury demande une forme que le cahier interdit, garder l'intention dans le système (élément non prouvé marqué « exemple ») et écrire dans REVISION pourquoi la forme demandée n'est pas appliquée.
- (23/12/2026) « Puces visibles » : compter dans le navigateur tous les `li` en `list-item` avec `list-style-type` autre que none (y compris des `ol` en flex), à 1440 et 390, avant et après.
- (23/12/2026) Carte schématique SVG : étiquettes avec halo (`paint-order: stroke`), tracé partant du point de la ville, 0 chevauchement et 0 étiquette hors du SVG ; à 390, liste lisible à côté (communes, km) ou points numérotés.
