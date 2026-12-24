# Leçons · portfolio-gabarit (constructeurs, phases 1, 2, 2b, 3)

Créé le 23/12/2026 (v2) avec les pièges techniques retirés de `roles/06-gabarit.md` (ce qui est mesuré par
`controle-gabarit.mjs` ou garanti par le socle commun n'y figure plus). Une règle = une puce.

- Classes de mise en page posées avec `.wrap` : n'écrire que `margin-block` (jamais `margin: 0`, ni `margin-left: 0` en media query) ; pour une colonne, `margin-left: max(var(--gutter), calc((100% - <mesure>) / 2))`. Contrôle : x de la première carte = x du h1 à 1440 et 390.
- Mobile : `grid-template-columns: minmax(0, 1fr)`, enfants `min-width: 0`, champs `width: 100%` (un `<select>` à long libellé impose sinon sa largeur).
- Titre d'affichage dans une colonne : corps borné par la colonne (`container-type: inline-size`, `min(var(--t-xl), Ncqi)`) ; mot le plus long tenant à 1024, 1280 et 1440 ; SplitText en `lines,words,chars`.
- Un composant Astro avec `<script>` émet `<script type="module">` juste après sa racine : `.composant + .section` ne s'applique jamais ; écrire `:is(.composant, .composant + script) + .section`.
- Un bouton à `display` explicite (`.btn { display: inline-flex }`) ignore `hidden` : `[hidden] { display: none }` dans la portée de tout composant à étapes ou filtres.
- GSAP : ne jamais mêler `autoAlpha` et `opacity` sur les mêmes nœuds ; tout nœud déplacé par un script porte un marqueur qui l'exclut des effets d'entrée ; au déplacement, `gsap.killTweensOf` + `clearProps`. Les réglages valables seulement avec JS s'écrivent sous `:where(.js)`.
- Une animation de révélation ne laisse jamais `visibility: hidden` en fin de course ; un libellé caché jusqu'au survol se masque par `clip-path`, jamais `opacity: 0`.
- L'image LCP ne porte ni reveal ni intro ; `fetchpriority="high"` sur une seule image au premier écran mobile.
- Grille de photos à nombre variable : aucune photo seule qui s'étire ou troue la grille (case à ratio, image en `position: absolute`).
- Chapitre au scrub : l'état actif bascule sur le titre de la légende, pour que jauge, dessin et texte affichent le même numéro.
- Composition de photos en position absolue dans un conteneur à ratio fixe : hauteur calculée sur les proportions réelles plus la marge de rotation (w·sin|r|/2), écart avec la légende ≥ 0 à 1440 et 390.
- Photo zoomée : variante dimensionnée sur largeur de case × zoom maximal, depuis le fichier source, sans dépasser la source (sinon pas de zoom) ; netteté prouvée par une capture zoomée.
- Un instrument fixe (compteur, repère) a une voie réservée en bureau et se replie dans l'en-tête en mobile ; il ne recouvre jamais le texte.
- Doubles copies clipées (titre bicolore) : la copie décorative est `aria-hidden` avec liens `tabindex="-1"` ; vérifier par un clic réel à scrollY 0 et à mi-page.
- `word-spacing` et `letter-spacing` en `em` sont hérités en longueur absolue : les redéclarer sur chaque enfant de corps différent.
- Masquer une partie du libellé d'un bouton `inline-flex` : insécable en tête du span masqué, `gap: 0`, `aria-label` complet.
- Un sommaire collant est enfant direct du conteneur qui englobe toutes les sections ciblées.
