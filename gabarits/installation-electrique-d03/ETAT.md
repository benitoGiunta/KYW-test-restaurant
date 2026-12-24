# ETAT gabarit installation-electrique-d03 « Journée allumée »

## Fait (phase 1, structure et contenu)
- DESIGN.md, 23 pages, données dans `site.ts` (`journee`, `heuresPages`, `heureDe`…), photos 640/960, polices locales, aucun préchargeur.

## Fait (phase 2, signature et mouvement, 23/12/2026)
- Frise : `.frise > .frise__vue > .frise__piste` + `.frise__regle` dans la vue. `src/motion/frise.ts` : une valeur f pilote
  `--vive` (fond), `--encre-vive` (encre au meilleur contraste), `--avance` (piste), `--grain` ; ScrollTrigger sans pin,
  vue collante en CSS (`.motion`, ≥ 64em, hauteur `100svh - en-tête + 5 × 76svh`). Mobile : f lu sur les panneaux.
- `src/motion/regle.ts` : curseur veilleuse interpolé entre repères visibles, horloge `data-horloge` (accueil ≥ 1024),
  respiration 1 px en CSS. Pages intérieures (setup.ts) : la veilleuse glisse de 7h à l'heure de la page ; 404 sans curseur.
- Clic sur une heure : `scrollToTarget` (stopPropagation contre Lenis anchors et le routeur) ; focus clavier dans un
  panneau hors champ : saut immédiat (`scrollToTarget(y, true)`, paramètre ajouté au moteur) ; arrivée par `/#h18` gérée.
- Fondu de l'aube (jour vers pêche, 1,8 s), traits de la règle en cascade, avis en `data-split="lines"`, forfaits en cascade
  (déjà), accordéon `::details-content`, grain 4 % la nuit, rideau horizontal, liens et boutons « dérouler ».
- Reduced motion : IntersectionObserver d'origine (fonds fixes, sections empilées, aucun fondu de couleur).
- Index latéral retiré (accessoire de trop). og.jpg (capture 1200 × 630 de l'accueil) et favicon.svg (veilleuse sur nuit) composés.
- Correctifs : prix des forfaits sans césure (« à partir de » sur sa ligne), légende des photos portrait centrée,
  photo 5:4 en mobile (la phrase de 7h tient dans le premier écran à 390).
- Vérifié par captures ciblées (port 4504) : 1440, 1024, 390, reduced motion, /zone/ et /faq/ : 0 erreur console,
  0 élément hors écran, texte des panneaux sans débordement à 1024 × 768, encre claire sur 21h et 23h. Build OK.

## Reste (phase 3, QA)
- Captures complètes et audit (agent captures), axe (contraste pendant la bascule soir vers nuit : minimum ≈ 3,9:1 en transit,
  repos ≥ 4,5), LCP mobile, CLS (la vue collante ne doit rien décaler au boot), clavier sur la frise horizontale.
- apercu.png, FICHE.md, RAPPORT.md.

## Pièges
- Les heures sont une convention narrative, annoncée à l'écran : ne pas retirer la note. Teinte et puissance : « non communiquée* ».
- Certifications : « à confirmer », marquées illustratives. Ne rien ajouter.
- Ne jamais poser de voile ni de filtre sur les photos (le grain est sous la piste, z-index 1).
- Dans tokens.css, les polices s'écrivent `url('/fonts/…')`.
- `gsap.utils.interpolate` rend `#hex` aux bornes et `rgba()` entre elles : parser les deux (bug d'encre corrigé).
- Captures : défiler à la molette (Lenis ignore scrollTo) ; og.jpg se refait en viewport 1440 × 756, deviceScaleFactor 1200/1440.

## Phase 3 (QA, 23/12/2026) : terminée
- Fait : meta descriptions des fiches, build (23 pages, `dist/` à jour), audit 0 FAIL, 404.html du gabarit 0 violation axe, apercu.png, FICHE.md, RAPPORT.md.
- Reste : rien de bloquant (fluidité mobile à vérifier sur appareil réel). Non commité.

## Révision 1 (23/12/2026) : faite
- 11 corrections de JURY-1 traitées (voir REVISION-1.md) : grille des réalisations alignée, fiches enrichies (`fichesD03`,
  lieu cohérent, † exemples), « Appeler » dans l'en-tête, colonne des heures allégée (fiche technique repliée), titre au-dessus
  de la photo sur mobile, devis en 3 étapes avec champ fichier maison, délai et visite (exemples), journée 18h cour / 21h
  chapelle / 23h lanterne, photo tertiaire changée, logo souligné au survol. Build OK (23 pages). Non commité.
- Pièges : `.wrap` + une classe qui pose `margin: 0` perd le centrage (utiliser margin-block) ; `heureDe` lit désormais
  `fichesD03` (heure de chaque fiche), plus la journée.
- Reste : passe de jury 2 (axe du formulaire, captures complètes).
