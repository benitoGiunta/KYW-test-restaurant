# ETAT, brasserie-francois, variante awwwards, phase 2 (construction-2) terminée

## Fait (phase 1)
- Concept « La coupe », DESIGN.md (brief, 3 concepts, Concept Card, système, checklist 1 à 18), scaffold, engine copié de chez-guillaume, contenu réel, 5 pages, build OK.

## Fait (phase 2)
- Signature : `src/motion/coupe.ts` (pilote). Le niveau sous la ligne de lecture (étage, salle, air/terrasse) pilote le repère fixe à droite (`#repere`, `Base.astro`, `transition:persist`) : symbole de niveau d'architecte hissé d'un palier à l'autre (quickTo 0,9 s, ease.inOut), nom du niveau, couleurs du niveau ; et l'en-tête, repeint par `data-niveau` (transition 0,6 s). Au téléphone (< 56 rem) le repère est masqué et l'en-tête nomme le niveau (`.top__niveau`).
- Repos : `src/motion/idle.ts` (recette motion.md) ; câble du monte-plats qui défile à 5 px/s (+ vitesse de défilement), symbole qui suit la hauteur du pointeur. Rien en mouvement réduit.
- Menu mobile (`src/motion/menu.ts`, < 40 rem) : bouton « Menu »/« Fermer », `aria-expanded`, panneau bordeaux plein écran hissé, focus piégé, Échap, focus rendu, fermeture avant le rideau. Sans JS : nav en ligne.
- Calendrier qui se remplit ligne après ligne (`src/motion/pages.ts`).
- Reveals : titres de section `data-split="lines"`, textes de niveau `data-reveal="up"` (aucun sur un bloc à lien).
- Survols réécrits (`site.css` § Micro-interactions) : 3 traitements (dorure qui monte, filet doré, ligne hissée `.hisse`), sous `(hover: hover)`, même état en `:focus-visible`, `:active`, réduit sans déplacement ; `transform` CSS des boutons passés en `translate` ; lien du pied KYW souligné au survol.
- Finitions : `favicon-32.png` et `apple-touch-icon.png` (180 px) tirés de `favicon.svg`, liés dans `Base.astro` ; `.split-line` à marge haute pour les accents ; pied du site passé de `<footer>` à `<section aria-label>` (le paquet KYW porte le seul `<footer>`).
- DESIGN.md : § Mouvement réécrit, point 5 prouvé, checklist 19 à 47 cochée avec preuves (35, 36, 45 laissés à la phase 3).
- Build `scripts/q.sh aww2-build pnpm build:site sites/brasserie-francois-awwwards` : OK.
- Test maison (Playwright, 1440, 390, réduit) : repère et en-tête suivent étage/salle/terrasse (y 0/88/176) ; capture différente après 1,5 s au repos ; transition vers /carte/ OK ; scrollWidth = 320/360/390/1440 ; menu OK ; réduit : `motion` absent, 0 texte caché, immobile ; 0 erreur console ni requête échouée.

## Reste (phase 3)
- Shoot complet (captures), `report.json` : `hover.noHoverChange`, `idleMotion`/`idleAt`, `reduced.*`, `smallTargets`, contraste de l'en-tête repeint sur chaque niveau, `settledMs`.
- RAPPORT.md, points 42 à 63, jury (auto-notation), `pnpm index` (non lancé ici pour ne pas toucher `dist/index.html` en parallèle des frères).
- À vérifier : `.pied__enseigne` (9,2 vw nowrap) aux largeurs intermédiaires ; repère dans la gouttière à 1024 px (gouttière ~26 px : le rail de 1,1 rem frôle le bord du contenu) ; l'or #d4ab52 sur bordeaux.

## Décisions
- Pas de loader, pas de GL, pas de suiveur de curseur (aucun `#cursor`).
- La carte et le calendrier sont au niveau « air » : le repère y affiche « Terrasse » (convention du concept : niveau du jour).
- Pas d'aperçu au curseur sur l'index de la carte : la ligne hissée suffit, les deux photos de l'index restent en colonne.
- Serveur de test : le port 4471 était déjà pris par un autre serveur servant le même `dist/` (mon serveur a échoué en EADDRINUSE, aucun PID à tuer) ; les mesures ont porté sur le `dist/` fraîchement construit.
