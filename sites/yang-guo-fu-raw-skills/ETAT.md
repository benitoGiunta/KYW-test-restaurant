# ETAT · yang-guo-fu-raw-skills · fin de la phase 2 (construction-2)

## Fait en phase 1 (rappel)
Direction « l'affiche orange de l'enseigne » (DIRECTION.md), DESIGN.md (4 composants R1 : sceau, pavage, colonne, fenêtre ronde), PLAN-SECTIONS.md, 5 pages statiques (accueil, carte, le malatang, infos, 404), polices 54,1 Ko, og 1200×630, favicon, JSON-LD, `verifier-livraison.mjs`.

## Fait en phase 2
- **Bug de portée corrigé (hérité de la phase 1)** : `Colonne.astro` et `Sceau.astro` ne répandaient pas `...rest`, donc l'attribut `data-astro-cid-*` de la page manquait et aucune règle scopée (`.scene__colonne`, `.scene__sceau`, `.pesee__sceau`, `.geste__sceau`…) ne s'appliquait. Effet : colonne du héros rendue en bloc noir de 567 px, sceau du prix invisible, h1 et CTA repoussés sous le pli. Corrigé : héros 1440 et 390 composés (captures vérifiées).
- **R10, mouvement** (`src/styles/motion.css` + script inline en fin de `Base.astro`) : tout l'état animé est sous `html.motion`, posé en tête seulement hors `prefers-reduced-motion`.
  - Entrée : la colonne descend et le h1 monte sur chaque page. Sur l'accueil, le pavage se déroule (clip-path), la photo se pose (scale 1,08 → 1) et le sceau du prix tamponne en dernier, avec un anneau d'encre. Aucune opacité 0 sur l'image LCP.
  - Révélation liée à l'objet : chaque sceau hors héros tamponne en entrant dans l'écran (`scale` / `rotate` composés avec son transform, décalage de 110 ms dans une liste). Chaque fenêtre ronde s'ouvre en iris (clip-path circle). Le fil des quatre gestes se trace. Tout cela passe par IntersectionObserver, une seule fois.
  - Interaction signature : **la balance du ticket de pesée** (carte, `#au-poids`). Un curseur de 400 g (minimum réel) à 1 200 g fait le calcul prix réel × poids (650 g donne 22,69 €), le total s'« imprime ». Elle est marquée « Estimation : le bol est pesé au comptoir ». Sans JS, elle est masquée (`hidden`) et le ticket statique reste.
  - Transition de page entre documents (`@view-transition`, sans JS) : h1 partagé (`view-transition-name: titre-page`), avec la colonne et le logo partagés aussi. Le groupe dure 560 ms. L'ancien titre s'efface en 180 ms, le nouveau entre à 220 ms : aucune superposition. Elle est coupée en mouvement réduit.
  - Survols : au moins 2 propriétés changent sur tous les liens (mesuré sur 77 liens et 5 pages, 0 lien faible). Ajouts : logo de l'en-tête (rotation et luminosité), liens du pied (décalage et épaisseur du soulignement), navigation (trait de 2 à 4 px et montée). Le pied KYW n'est pas touché.
- **Carte** : l'index collant marque la rubrique lue (`aria-current`) et se recentre horizontalement en mobile.
- **R22** : `main > section, .pied { overflow-x: clip }`. L'accueil débordait de 40 px à 1440 (fenêtre ronde sortie de grille) ; les sceaux en état caché débordaient aussi. `scrollWidth` vaut la largeur sur les 5 pages, à 390 et 1440.
- **Mesures** (script Playwright du scratchpad, journal `.logs/ygf-p2-mesure2.log`) :
  - R17, accueil 390×844 : logo, photo (64-385), h1 (426-544) et CTA dans le premier écran, au-dessus de la barre de navigation (795). Le CTA « Commander » reste collant dans l'en-tête sticky en mobile.
  - R4 : h1 à 120 px à 1440.
  - R18 : h1 des pages intérieures entre 139 et 172 px de haut.
  - Mouvement réduit : pas de `.motion`, 0 animation, sceaux et fenêtres à opacité 1.
  - Sans JS : rien de caché.
  - 0 erreur console.
- Build OK, `verifier-livraison.mjs` OK (R19/R21).

## Reste (phase 3)
- Captures complètes (agent « captures »), dont une capture image par image de la transition de page (R10) et les largeurs 768 / 1280 / 390 → 800 → 390 (R22).
- CONTROLE.md : tableau R1 à R22 et relecture R20 ; contrastes réels ; lisibilité des noms chinois.
- Mobile : vérifier sur capture le premier écran de malatang (h1 131-303, image à partir de 536) et de infos.
- `pnpm index` non lancé (dist/index.html partagé entre agents parallèles) : à faire à la clôture.

## Décisions et hypothèses
- La colonne de l'accueil dit « 楊國福 · Namur » : « 麻辣燙 » dans la partie latine de la colonne se rendait tassé (police de secours). 麻辣燙 reste dans le surtitre.
- La balance va jusqu'à 1 200 g : c'est l'étendue du curseur, pas un fait affirmé.
- Reprises de la phase 1 : pas de réservation (action « Commander en ligne »), dimanche jamais affirmé, orange de fond #b5512a.
