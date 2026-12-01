# REVISION-2 (six-boulettes, portfolio) — corrections de REVUE-2

Aucun F0. Mesures : Playwright (scratchpad `sb-rev3-*.mjs`), mots coupés par `Range.getClientRects` + débordement des cartes, 4 pages x 7 largeurs (320 à 1920), axe-core sur l'accueil à 1440 et 390, loader sous CPU x4 + 4G lente (2 passes).

| id | décision | changement | preuve |
|---|---|---|---|
| F1-N1 mots coupés | corrigé | `base.css` : `overflow-wrap: anywhere` remplacé par `break-word` + `hyphens: manual` ; `.bento__carte` et `.etapes li` en `container-type: inline-size`, titres en `cqi` (`7.8cqi` / `5.5cqi`) ; `.etapes` en une colonne sous 1024 px (aussi `a-la-maison.astro`, où le `ol` passait à 3 colonnes) | 0 mot coupé hors traits d'union (seul « Bœuf-veau-porc » à 320, coupé au trait d'union) sur carte, accueil, a-la-maison, commander, 7 largeurs ; 0 débordement de `.bento__carte`, `.etapes li`, `.horaires__jour` ; capture `sb-rev3-carte1024.png` |
| F2-N2 loader | partiel | `loader.ts` : MIN 0,4 / 0,2 s, MAX 1 / 0,8 s, lissage 0,3 par image, seuil 98 ; `setup.ts` : sortie 0,25 s + 0,4 s | is-loaded 3 825 / 3 961 ms vers 3 021 / 3 234 ms (mobile / bureau, 2 passes concordantes). Cible 2,6 s non atteinte : DCL à 2,1 s, le module principal (156 Ko) arrive à 1,85 s ; le reste est du réseau/JS, pas le loader |
| F2-N3 contraste pile | corrigé | `base.css` : lignes de la liste sans opacité ; ligne active en jaune (grand texte, 3,3:1) | axe accueil 1440 et 390 : 0 violation (avant : 15 et 10 `color-contrast`) |
| F2-N4 descripteurs légumes | corrigé | `site.ts` : descripteurs « Nature » / « Poêlés » vidés ; `Bento.astro` n'affiche plus de `<p>` vide | grep dist : 0 « Poêlés » ni « Carottes jaunes — » |
| F2-N5 contentinfo double | corrigé | `Footer.astro` : `<footer>` du site en `<section aria-label>` ; pied KYW conservé | 1 seul `<footer>` par page ; axe accueil : 0 `landmark-no-duplicate-contentinfo`, 0 `region` |

F3 non traités (hors liste). Hypothèse : jaune sur vert accepté comme grand texte (>= 24 px, gras). Rebuild `pnpm build:site` OK ; serveur arrêté. Pas de `pnpm index`, commit ni publication.
