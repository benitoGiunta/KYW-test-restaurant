# ETAT diabolo-events-awwwards, phase 1 (construction-1)
Fait : DESIGN.md (brief, 3 concepts, Concept Card, système), scaffold, engine verbatim (copié de parfums-d-asie), Base/Header/Pied, site.ts (données réelles), 5 pages statiques (/, carte, histoire, reservation, 404), polices Panchang + Schibsted, OG composée, favicon, build OK, hero mesuré aux 4 viewports.
Reste (phase 2) : motion (tour de circuit au scroll, rideau damier, hovers, repos), src/styles/motion.css, setup.ts vide, révélations/split ; vérifier le rendu des images lazy en navigateur ; menu mobile inutile (nav en ligne).
Phase 3 : QA, RAPPORT.md, points 19 et suivants de la checklist.
Décisions : enseigne publique « La Piste Mettet » (lieu Mettet) ; pas de loader ni GL ; pas d'avis ni chef actuel ; liaison juridique Diabolo Events / La Piste à confirmer (mentionnée sur /histoire/) ; réservation en lien externe + tel + mailto ; plan en lien OSM.
Pièges : engine.css attend #curtain .curtain__panel ; `.display` à gauche ≥ gutter vérifié ; capture pleine page montre les images lazy vides (normal).
