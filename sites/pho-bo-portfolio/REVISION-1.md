# REVISION-1 — pho-bo / portfolio (passe 1, révision ciblée)

F0 : aucun. Build final via `scripts/q.sh` OK (6 pages). Mesures : serveur local, Chromium, 1280 / 1440 / 1920 / 390 px, 5 pages.

## F1
- F1-1 corrigé : `.horaires` en `repeat(4, minmax(0, 1fr))`, corps d'heure en `clamp(1.6rem, …, 3.4rem)`. Mesure : 0 carte hors fenêtre sur accueil et /commander/ (1280, 1440, 1920, 390) ; capture /commander/ 1440 : JEU entière.
- F1-2 corrigé : `.display--mega` plafonné à `9.6vw` (COMMANDER tient : 138 px dans 1398 px à 1440, `scrollWidth = clientWidth` partout). La section « Nos incontournables » de /a-emporter/ est supprimée (voir F2-6), donc plus de h2 de 15 lettres.
- F1-3 corrigé : badge « épicé » retiré de `carte.json` (6 plats) et du type `Plat`. Grep dist : 0 occurrence.
- F1-4 corrigé : « par téléphone » retiré de la description de /commander/ et de /a-emporter/ ; le numéro reste (bouton « Une question ? 081 40 06 28 »). Grep dist : 0 occurrence.

## F2
- F2-1 corrigé : aux légumes, nem aux légumes, basilic thaï, Soupe Wan Tan aux crevettes, galettes salées (x2), concombre frais, piment frais, oignons frits, arachides concassées, « Sésame, mayonnaise », Pâtes de riz sautées (x4), « Poulet mariné, sauté, citronnelle ». Non touché (hypothèse) : « Crevette fraîche » (accord correct, nom de rouleau).
- F2-2 corrigé : « Bobun, wok de bœuf et citronnelle » (incontournables et carte).
- F2-3 corrigé : définition ramenée à la phrase du dossier (sens 1 et prononciation supprimés) ; « frais, à tremper » remplacé par « rouleaux et sauces ».
- F2-4 corrigé : vert #1b7f45 -> #187a41 (crème dessus 4,65:1) ; ton rouge : texte crème (5,08:1) au lieu d'encre (3,19:1), ce qui couvre aussi les boutons primaires. axe `color-contrast` : 0 violation sur 5 pages à 1440 et 390 px. Hypothèse : le texte crème sur rouge change légèrement l'affiche (à valider à l'oeil).
- F2-5 corrigé : SplitText `aria: 'none'` hors titres (p, strong, adieu) ; `.footer` du site passé de `<footer>` à `<div>`. axe `aria-prohibited-attr` et `landmark-no-duplicate-contentinfo` : 0 sur 5 pages à 1440 et 390 px.
- F2-6 corrigé : /commander/ perd « En trois gestes » (devient « On paie comment ? » + paiements) et la mention double « pas de réservation » ; /a-emporter/ perd la répétition des six incontournables (reste : déroulé en trois gestes + bouton).
- F2-7 corrigé en code, non remesuré (pas de mesure LCP bridée en révision ciblée) : versions 640 px des 5 photos du plat signature, `srcset` + `sizes`, première image `loading="eager"` + `fetchpriority="high"`.

## Non traité
F3 (hors liste F0-F2).
