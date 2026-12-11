# Révision 1 · Brasserie Le Bovesse (portfolio)

Bilan : 9 findings corrigés (F1-1, F1-2, F2-1, F2-2, F2-4, F2-5, F2-6, F2-7 et F3-1 par opportunité), 1 impossible (F2-3, hors du site), 0 refusé ; F2-7 corrigé sauf le doublon du marquee. Hypothèse : floutage par zones elliptiques fait à la main sur les 6 photos citées (02, 03, 04, 06, 08, 09), les petits visages lointains restent non identifiables.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0 | aucun | sans objet | revue : aucun |
| F1-1 | corrigé | formulaire et script supprimés de `src/pages/reservation.astro` ; restent les boutons « Réserver sur Zenchef » et « Appeler » | `<form` absent des 7 pages du `dist/` |
| F1-2 | corrigé | visages flouté(e)s dans `public/photos/` (veranda-convives, veranda-service, veranda-arbre, terrasse-bieres, terrasse-marche, terrasse-vue-large) et leurs vignettes `s/` recalculées | planche-contact relue après floutage ; vignettes dans `dist/.../photos/s/` régénérées |
| F2-1 | corrigé | `styles/base.css` mobile : nav `gap:0`, padding 0.45em 0.3em, corps 0.73rem | `scrollWidth` = `clientWidth` = 325 (7 pages, à 390 px) et 325 sur 332 à 360 px ; `scrollWidth` page = fenêtre |
| F2-2 | corrigé | `styles/base.css` mobile : `.manifeste .obj` en flux sous les boutons, 5 rem ; objets non mobiles masqués | capture de `#manifeste` à 390 px : parasol sous les boutons ; h2 bas 190 px, objet haut 496 px |
| F2-3 | impossible | contraste de `.kyw-footer__note` : à corriger dans `packages/kyw-footer` (assombrir à #5f6b70), hors périmètre du site ; à signaler à la session mère | sans objet |
| F2-4 | corrigé | `Footer.astro` : `<footer>` remplacé par `<section aria-label>` ; `Marquee.astro` : `role="region"` ; `engine/reveal.ts` : `SplitText aria:'none'` | 1 seul `<footer>` par page dans le `dist/` (celui de kyw-footer) ; axe non relancé (revue suivante) |
| F2-5 | corrigé | `index.astro` : étoiles retirées, intitulé « Exemples d'avis (à remplacer) » | grep `dist/` : « Ils en parlent » et `carte-avis__etoiles` absents |
| F2-6 | corrigé | bouton « La maison » (`index.astro`), `<title>` « La maison » (`histoire.astro`) | grep `dist/` : « Toute l'histoire » absent |
| F2-7 | corrigé en partie | `/histoire/` n'affiche plus que `histoire[1]` et `[3]` (plus de doublon avec l'accueil) ; pastille « 100 couverts » retirée (`site.ts`) et méta de `/terrasse/` sans « cent couverts » ; marquee : la 2e phrase est la copie `aria-hidden` du défilement infini, conservée | « cent couverts » : 1 occurrence par page (terrasse : 3 avant) |
| F3-1 | corrigé (bonus) | ligatures dans `data/carte.json` | 0 « oeuf/boeuf » dans le `dist/` |

DESIGN.md : inchangé (pas de décision de design modifiée). F3-2 à F3-6 non traités (hors liste F0 à F2).
