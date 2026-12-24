# Révision collection · avocats-d15 « Nom en mémos »

Date : 23/12/2026. Entrée : `data/portfolio-avocats/REVUE-COLLECTION.md`, § 7 « avocats-d15 » et § 9 (défauts communs).
Build final : `scripts/q.sh d15-rev-build node scripts/build-site.mjs gabarits/avocats-d15` → 18 pages, OK.

## Corrections

### F2 · design — HEGER illisible en vignette (deux rangs HEG / ER, cases hors lettres vides) : **fait**
- Dès 1200 px, les cinq lettres sont sur une seule rangée (`src/styles/base.css`, `@media (min-width: 1200px)`) :
  `.nom__ligne` en `display: contents`, `.nom__paves` en `flex-flow: row wrap`, largeur `100cqw − 2 gouttières`,
  module `(100cqw − 2 gouttières) / (15 + 4 × 0,3)`, hauteur `clamp(44px, 1,15 × largeur, (100svh − en-tête − 10rem) / 5,4)`.
  L'accroche passe sous le nom (`flex-basis: 100%`). De 900 à 1199 px, HEG / ER inchangé.
- Cases hors lettre peintes en tuile `#DCDCD6` (`--c-tuile` du cahier) : `src/components/Lettre.astro`, prop `creux`
  (21 `span.creux` aria-hidden, posés depuis `GLYPHES`, accueil seulement). Ils suivent la pose (enfants des lettres)
  et s'effacent avec les pavés pleins au détachement (`noms.ts`, `partir` : sélecteur `.nom__paves .creux` ajouté).
- Entre 1200 et 1365 px (modules ≈ 70 px), texte des pavés resserré (12/14 px, padding 3 × 4) : 15 titres seulement
  sans cela à 1200 × 800, 34 avec.
- Estimation de build recalée sur le module à 1440 × 900 (`estimation(85, 98)` au lieu de `(143, 67)`).

Preuves (mesures Playwright, captures dans le scratchpad de la session, `apercu.png` refait depuis la capture 1440) :

| Fenêtre | Rangées | y des 5 lettres | Bord gauche / logo | Bord droit | Lettre | Titres dans le nom | Bas du nom + accroche |
|---|---|---|---|---|---|---|---|
| 1920 × 1080 | 1 | 191 ×5 | 40 / 40 | 40 | 341 × 653 | 39 | 961 / 1080 |
| 1440 × 900 | 1 | 192 ×5 | 33 / 33 | 33 | 255 × 488 | 38 (39 avant) | 780 / 900 |
| 1280 × 720 | 1 | 133 ×5 | 30 / 30 | 30 | 226 × 433 | 38 | 659 / 720 |
| 1200 × 800 | 1 | 189 ×5 | 29 / 29 | 29 | 212 × 405 | 34 | 683 / 800 |
| 1024 × 768 | 2 (HEG / ER) | 104, 393 | 26 / 26 | — | 304 × 270 | 25 | 736 / 768 |

- 1440 en mouvement normal et en mouvement réduit : captures identiques, 0 élément de lettre masqué, à opacité < 1
  ou transformé ; 0 erreur console.
- Détachement (molette 450 px à 1440) : cases grises effacées avec les pavés pleins ; retour en haut : 38 titres
  revenus dans le nom, 0 case grise à opacité < 1.
- `scrollWidth − innerWidth` = 0 à 1440, 1280, 1200, 1024, 390 et 360 ; mobile (< 900 px) inchangé (hauteur de page
  390 : 11 526 px, comme avant).
- Vignette 320 px de l'accueil 1440 : `revision-collection-vignette320.png` (HEGER se lit en une rangée, lettres
  noires sur cases grises). `p-desktop.jpg` de la revue n'est pas régénéré ici (planche de la revue, faite depuis
  les captures du jury).

### Défauts communs (§ 9) qui concernent d15
- 1 (« plus de 30 ans / 90 années ») : d15 non cité ; `grep -rl "30 ans|90 années" dist/gabarits/avocats-d15` : 0 fichier.
- 2 (« Droit Pénal Finacier ») : déjà corrigé dans `donnees.json` et dans `src/data/site.ts` (« Droit Pénal
  Financier ») ; `grep -rl Finacier dist/gabarits/avocats-d15` : 0 fichier après rebuild.
- 3 (premier rendez-vous) : d15 sert de modèle (« exemple » / absent), rien à faire.
- 4 à 6 : sans action sur le gabarit (méthode, galerie, clôture).

## Reste
- Le nom sur une rangée donne des modules plus étroits qu'en deux rangs (85 px contre 143 à 1440) : pavés d'un module
  en colonne de mots courts ; 38 titres portés à 1440 au lieu de 39.
- Le décalage vertical du nom à 1440 (y = 192, centré dans le premier écran) est voulu ; la mosaïque commence sous la
  ligne de flottaison.
