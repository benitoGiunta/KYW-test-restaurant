# ETAT : six-boulettes-portfolio (phase 3 sur 3, QA : terminée)

## Fait (phase 1, voir DESIGN.md)
Gabarit affiche, contenu réécrit, 40 photos, 6 pages, build OK.

## Fait (phase 2)
- **Bug bloquant corrigé : la signature « Ça s'empile » ne défilait pas.** Le ScrollTrigger visait `[data-empile]` (la scène sticky, hauteur 844 px) : start = end, le scrub sautait de 0 à 1 au premier pixel. Il vise maintenant `.empile` (section de 350 svh), `start: 'top top+=56'`. Mesuré à la molette 1440 et 390 : les 5 couches arrivent une à une (opacités 1/1/0,8/0/0 puis 1/1/1/1/1), le prix claque ensuite.
- **Bug hero corrigé** : la grille `.hero` s'étirait à 9041 px (le marquee en `max-content`), le plat était rejeté à x = 8473 px, invisible. `.hero` en `minmax(0,1fr)` ; sur bureau le nom tient sur une ligne « 6 BOULETTES » pleine largeur, texte à gauche, plat à droite (display: contents sur la colonne de gauche).
- Scène « s'empile » : liste en `clamp(1.8rem, 3.7vw, 3.6rem)` (débordait 844 px), `--t-prix` réduit (« 12,60 € » tenait sur 3 lignes), colonnes `minmax(0,1fr)`, espacement liste/détails (le détail se lisait comme celui de la ligne suivante).
- Pastille « Ouvert jusqu'à » et carte « aujourd'hui » : heure **Europe/Brussels** (Intl), testées avec `page.clock` en fuseaux Los Angeles et Tokyo (lun 12:30 ouvert jusqu'à 14h00, lun 15:00 ouvre à 17h45, ven 21:00 fermé ouvre lundi 11h45). Le point de la pastille « ouvert » respire (hors reduced).
- Interactions : survol d'une ligne de la pile isole sa couche dans le bol (les autres à 30 %, y compris en reduced) ; le plat du hero saute au survol/toucher (couches 3 à 5 en cascade, non répété tant qu'il joue) ; cibles tactiles 44 px (`pointer: coarse`) pour `.link` et liens du pied.
- Reduced motion : pile complète, liste allumée, `.empile` en hauteur auto et scène non sticky (plus de vide de défilement de 350 svh) ; rien ne bouge (marquee, disque, lévitation, claque, saut).
- Contrôles (journaux `.logs/sb2-*.log`, captures `.shots/sb2/`, non commitées) : 0 débordement horizontal et 0 erreur console sur 5 pages × 1440/1024/390/360/320 ; clics réels dans l'en-tête 1440 sur les 4 liens (elementFromPoint = `<a>`, URL change) ; menu mobile ouvert (planche vue) ; pied de page 1440 vu (bandeau KYW + mention maquette visibles).
- Build : `scripts/q.sh sb2-build node scripts/build-site.mjs sites/six-boulettes-portfolio` OK (6 pages) ; `pnpm index` passé.

## Reste (phase 3 / agent captures)
- Shoot + audit complets (axe, contraste, LCP, `<img>` sans srcset sur 40 photos, poids), jury `self`.
- Vérifier visuellement bento, horaires, galerie (pan épinglé 1440 et snap mobile), visite, pages /carte /histoire /commander /a-la-maison en 1440 et 390 (non regardées en phase 2 hors débordement).
- Marquee : vérifier le raccord de la boucle (largeur re-mesurée après chargement de la police).
- RAPPORT.md (placeholders : définition, visuels 03/39/40, sauce « liégeoise » à confirmer, téléphone `+32 496 49 07 89` vs `+32496490789` dans restaurants.json), `gabarits/UTILISATION.md` (ajouter six-boulettes à la ligne affiche, interdit en phase de test).
- Phase 2 non traitée : transition de page et loader non capturés (non modifiés, gabarit).

## Pièges
- Un trigger ScrollTrigger sur un élément `position: sticky` donne start = end : toujours viser le conteneur haut.
- Un hero en `display: grid` sans `grid-template-columns` prend la largeur du marquee ; `overflow-x: clip` sur body masque le défaut (scrollWidth = clientWidth).
- `window.scrollTo` avec Lenis donne des états de scrub trompeurs : tester à `mouse.wheel`.

## Phase 3 (QA)
- 5 pages x 1440/390 vues, 0 erreur console, 0 débordement. Corrigé : titre « COMMANDER » coupé (1440), `.affiche__titre` plafonné à 9,6vw. Rebuild OK, vérifié.
- Reste : placeholders listés dans RAPPORT.md ; rien de bloquant.
