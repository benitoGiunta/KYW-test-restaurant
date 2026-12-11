# Révision 1 · Pizza Mania Florennes · portfolio (11/12/2026)

F0 : aucun. Corrigés : F1-1, F1-2, F2-1, F2-2, F2-3, F2-4 (6/6). Refusés : 0. Impossibles : 0. F3 non traités (hors liste).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 cartes coupées 1024-1280 | corrige | `base.css` (bloc « Revision 1 ») : `.bento__carte` en `container-type: inline-size`, h3, description et prix en `clamp()` sur `cqi`, `overflow-wrap: anywhere`. Aplats « tour du monde » idem (`provençale` dépassait de 6 px à 768 px). | Mesure Range (texte vs boîte de la carte, tolérance 2 px) sur `/carte/` et `/`, 11 largeurs 360 à 1920 : 0 écart (1 écart à 768 avant le dernier correctif). Capture 1024 de `/carte/` : titres et prix entiers. |
| F1-2 `/carte/` sous 430 px | corrige | `.affiche__chapeau.display--xl` en `min(var(--t-xl), 5.6vw)` + `overflow-wrap: anywhere` ; `.formule` en conteneur, prix en `cqi`, `min-width: 0`. | Mesure Range : 0 écart pour `.affiche__chapeau` et `.formule` à 360, 390, 430, 768. Mini Mania à 390 px : bloc x 14 à 376, prix finit à 349, `scrollWidth` 390. |
| F2-1 contraste petit texte | corrige | Descripteurs `small` supprimés (voir F2-3) ; ingrédients des aplats « tour du monde » en pastille crème/encre (`base.css`). | axe `color-contrast` à 1440 et 390 : plus de `small` ni d'aplat ; restent 10 nœuds = items « Ça s'empile » non allumés à opacité 0,32 (F3-3, transitoire, hors liste). |
| F2-2 `aria-prohibited-attr` | corrige | `motion/drivers.ts` : `SplitText.create(prix, { type: 'chars', aria: 'none' })`. | axe : plus de `aria-prohibited-attr` à 1440 et 390. |
| F2-3 textes non prouvés | corrige | `site.ts` : étapes sans « mêmes prix », sans procédure « à emporter » inventée, sans heures de livraison (renvoi « à demander au restaurant ») ; `detail` des couches vidés et `<small>` retiré (`index.astro`) ; mention « Dessin illustratif de la pizza » sous le plat ; badges végé/épicé non affichés (`Bento.astro` ne rend que `signature`) ; « pizzas au Maredsous » (`avis.astro`, `valeurs`). | grep `dist/` : voir ci-dessous. |
| F2-4 avis triés | corrige | `avis.astro` : « Extraits choisis parmi les six derniers avis lus sur Takeaway.com ; orthographe et majuscules corrigées. La note de 4,5/5 porte sur les 92 avis. » | grep `dist/.../avis/index.html`. |

Hypothèses : les avis négatifs ne sont pas ajoutés (choix de l'éditeur, signalé sur la page). `DESIGN.md` inchangé. Build OK (5 pages).
