# Notes approche B : skills d'Emil Kowalski

Trace courte de ce que chaque skill a fait décider.

## emil-design-eng (conception et finition)
- Courbes maison `--ease-out: cubic-bezier(0.23,1,0.32,1)` et `--ease-in-out` ; aucun `ease-in`, aucune `transition: all` (propriétés listées une à une).
- Boutons, menu et puces de la carte : `scale(0.97)` sur `:active` (160 ms) ; survols gardés derrière `@media (hover:hover) and (pointer:fine)`.
- Menu mobile = popover ancré : `transform-origin: top right`, `scale(0.96)` + opacité (jamais `scale(0)`), 200 ms à l'ouverture, 180 ms à la fermeture (sortie plus courte).
- ui-cheatsheet : titres à `-0.02em`, corps limité à ~52-56ch, prix en `tabular-nums`.
- Révélation d'images par `clip-path: inset(0 0 100% 0) → inset(0)` à l'entrée dans la vue (IntersectionObserver, une seule fois).
- `prefers-reduced-motion` : « moins, pas zéro » — on garde des fondus d'opacité, on retire translations, découpes et échelles.

## emil-choreograph (entrée de l'accueil)
| Élément | Rôle | Départ | Durée | Mouvement |
| --- | --- | --- | --- | --- |
| Titre ligne 1 | Lead | 0 ms | 700 ms | fondu + 18 px |
| Titre ligne 2 | Lead | 100 ms | 700 ms | fondu + 18 px |
| Chapeau | Support | 170 ms | 560 ms | fondu + 10 px |
| Boutons | Support | 220 ms | 520 ms | fondu + 6 px |
| Sur-titre, bandeau de faits | Décoration | 0 / 260 ms | 400-500 ms | fondu seul |
| Photo (LCP), en-tête | Statique | — | — | — |
- Écarts décroissants (100, 70, 50 ms) et distances décroissantes : une vague, pas un métronome.
- Pas de mouvement sur la photo hero : c'est l'élément LCP, et « une seule entrée par conteneur ».
- Liens du menu mobile : pas de cascade (surface fréquente, le panneau les porte).
- Blocs de contenu : une image se dévoile OU le texte monte, jamais parent + enfants.
- Réduction de mouvement : la chorégraphie est repliée en un seul fondu du bloc texte.

## emil-mobile-native
- `viewport-fit=cover`, `-webkit-tap-highlight-color: transparent`, `-webkit-text-size-adjust: 100%`, `touch-action: manipulation` sur liens et boutons, `user-select: none` seulement sur les boutons.
- Zoom jamais bloqué. Hero en `svh` (pas de saut quand la barre d'adresse bouge). Pas d'`overscroll-behavior: none` sur `html` (site document, le tirer-pour-rafraîchir reste) ; `overscroll-behavior-x: contain` sur la barre de sections défilante de la carte.
- Cibles tactiles ≥ 44 px (menu, puces, boutons 48 px).

## emil-fix-layout-shift
- Mesure Slow 4G, cache coupé, CPU ×4 en mobile, 390 et 1440 px, 4 pages : la cause principale était le swap de Newsreader (accueil mobile CLS 0,063, hero poussé). Repli recalé par mesure canvas (Times/Liberation Serif, `size-adjust: 108.7%`, overrides / size-adjust) : accueil mobile 0,063 → 0,000.
- Largeurs max des titres serif en `em` et non en `ch` (le `ch` change au swap) : infos 390 0,041 → 0,002, 1440 0,062 → 0,033 (reste : swap d'Instrument Sans dans le chapeau).
- Toutes les images via `<Picture>` avec dimensions intrinsèques + `aspect-ratio` CSS : place réservée avant chargement.
- Prix et téléphone en chiffres tabulaires. Mesure CLS Playwright à 390 et 1440 px (voir compte rendu).

## emil-review-animations (relecture finale)
Non exécutée : la skill est marquée `disable-model-invocation` (réservée à l'appel explicite par l'utilisateur, `/emil-review-animations`). Relecture faite à la place avec la check-list d'emil-design-eng :

| Avant | Après | Pourquoi |
| --- | --- | --- |
| `clip-path` posé sur la figure observée | `clip-path` sur l'enfant `<picture>` | la figure garde sa surface pour IntersectionObserver |
| Menu mobile : même durée ouverture/fermeture | 200 ms / 180 ms | la sortie est plus rapide que l'entrée |
| Survol des boutons non gardé | `@media (hover:hover) and (pointer:fine)` | pas d'état collé au toucher |
