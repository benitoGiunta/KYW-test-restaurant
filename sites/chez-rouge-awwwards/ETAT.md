# ETAT : Chez Rouge awwwards, fin de phase 2
## Fait
- Phase 1 : voir DESIGN.md (concept, système, 5 pages statiques, build).
- Phase 2 : pilote `src/motion/trait.ts` + `idle.ts` ; signature (façade tracée, panneau rouge allumé) ; filets tracés au défilement ; ligne de rue qui défile (repos) ; jour courant du tableau ; transition rideau rouge tracé (`setup.ts`) ; menu mobile plein écran (`menu.ts`, Header.astro) ; reveals `data-split` sur h1 et h2, `data-reveal="clip"` sur le logo ; hovers par rôle sous `(hover: hover)` + `:focus-visible` + `:active` ; plats de l'index devenus liens vers la carte ; dessin plafonné en hauteur au bureau (CTA et ligne de rue dans l'écran à 1440×900 et 1280×720). Build OK (`scripts/q.sh build`).
- Contrôles navigateur faits : aucune erreur console ; scrollWidth 390 sur les 5 pages ; menu (ouverture, piège, Échap, retour du focus) ; réduit (0 texte caché) ; repos 0,10 % de pixels en 1,5 s.
## Reste (phase 3)
Shoot complet (agent captures), `noHoverChange`, contraste AA (12 à 15 zones axe « needs review »), og.png à recomposer (rogné sur la façade), RAPPORT.md, jury, points 35, 45, 42 à 63.
## Pièges
- GSAP interpole mal `clipPath: inset(0% 0% 0% 0%)` (normalisé en 3 valeurs) : clip-path piloté par variables CSS.
- Au téléphone le dessin et la ligne de rue sont sous la ligne de flottaison : `idleMotion` mobile probablement false (décision écrite).
- Le panneau rouge de la façade est un rectangle mesuré sur le PNG (inset 74,5 % 16,5 % 16 % 66,5 %) : à refaire si le recadrage de facade.png change.
