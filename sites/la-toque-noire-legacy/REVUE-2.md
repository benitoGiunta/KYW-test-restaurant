# Revue legacy · La Toque Noire Ristorante · passe 2
Verdict : PUBLIABLE

Lecture en une ligne de l'idée du site (inchangée depuis la passe 1) : une carte italienne en long défilement, crème et brun avec un bouton rouge, qui fait du téléphone (081 30 87 05) l'objet central, sur 4 pages (accueil, avis, contact, 404).

Scores /10 (passe 1 entre parenthèses)
- Design 6 (6) : en-tête mobile désormais propre (logo + « Réserver » + burger, `toque-rev2-home390.png`), carte du hero lisible à 390 et 1024 px ; le fond reste crème-brun-rouge attendu pour un italien.
- Usabilité 7 (6) : plus de recouvrement nom/bouton de 320 à 430 px (nom masqué sous 27 rem, logo conservé), 0 cible < 24 px hors « Vins » (24 x 44, limite) ; burger inchangé.
- Créativité 4 (4) : aucun changement voulu ; gabarit éditorial correct mais sans photo du lieu (limite du dossier client).
- Contenu 8 (7) : alts des deux photos désormais honnêtes (« Photographie de remplacement : … »), JSON-LD avec horaires conformes à `donnees.json`, 0 fait faux, 0 invention ; reste la ponctuation insécable (F3).
- Technique 9 (7) : 0 violation axe sur 4 pages à 390 et 1280 px, 0 erreur console, 0 requête en échec, 0 débordement, 7 liens internes + ancres tous OK, og:image sur les 4 pages.

Preuves : `QA-revue2.md` (captures `.shots-la-toque-noire-legacy-revue2/`, dist 21:32:16 postérieur aux sources 21:28-21:29) ; mesure maison `scripts/q.sh toque-rev2-mesure` (journal `.logs/toque-rev2-mesure.log`) : 4 pages x 9 largeurs (320, 360, 381, 390, 412, 430, 768, 1024, 1280), axe-core à 390 et 1280, console, réponses HTTP, `Range` sur l'adresse, boîtes nom/bouton/salle ; captures ciblées `toque-rev2-home390/home412/home1024/contact390.png` (scratchpad).

## Vérification des corrections annoncées (REVISION-1.md)
| id | résultat | preuve |
|---|---|---|
| F1-1 en-tête mobile | CORRIGÉ | `.nav-nom` en `display:none` à 320, 360, 381, 390, 412, 430 (seuil 27 rem = 432 px, `page.css`) ; à 768+ nom à droite 263 px / bouton à 592 px (1024 : 303 / 864), aucun recouvrement ; capture 390 propre |
| F1-2 adresse rognée | CORRIGÉ | `.hero-adresse` en `white-space: normal` ; écart texte/boîte négatif partout (320 : -8, 390 : -26, 1024 : -21, 1280 : -76) ; l'adresse passe à la ligne dans la carte (captures 390 et 1024) |
| F1-3 alt de la salle | CORRIGÉ | `alt` et `data-alt` du dist : « Photographie de remplacement : une serveuse allume des bougies sur un comptoir de bar » |
| F2-1 double contentinfo | CORRIGÉ | `<section class="pied" aria-label="Pied du site">` sur les 4 pages ; axe : 0 violation (390 et 1280) ; seul `kyw-footer` reste contentinfo (les `<footer>` de citations sont imbriqués dans des blockquote) |
| F2-2 JSON-LD | CORRIGÉ | `openingHoursSpecification` (lun.-ven. 12:00-14:30 et 18:30-22:00, sam. 18:30-22:00) = `donnees.json` (dimanche fermé non listé, correct), `sameAs` = Facebook du dossier, `hasMenu` retiré |
| F2-3 image OG | CORRIGÉ | `og:image` (+ largeur/hauteur 1200 x 630) et `twitter:image` sur les 4 pages ; `photos/og-1200.png` = PNG 1200 x 630 présent dans dist, répond 200 |
| F2-4 cibles < 24 px | CORRIGÉ | lien Facebook (contact) et « Tous les avis » : plus aucune cible < 24 px mesurée à 320-1280 px, sauf « Vins » du rail (24 x 44 à 1280 px, largeur de 23,x px arrondie, déjà signalée en limite) |
| F2-5 alt du vin | CORRIGÉ | « Photographie de remplacement : du vin rouge versé dans une carafe » = `desc` |
| F2-6 `figure.salle` | CORRIGÉ | largeur = fenêtre à 320, 390, 768, 1024 et 1280 px (1024 : 1024 au lieu de 1097) |

## Findings restants (aucun bloquant)

### F0 / F1 / F2
Aucun. Critères PUBLIABLE : build OK (QA-revue2 : exit 0, 4 pages), 0 erreur console, 0 lien mort, 0 fait faux, 0 invention non marquée, 0 débordement, 0 violation axe, mention « Maquette KYW, certaines données sont illustratives » + logo KYW (`kyw-signature-720.webp`, 110 x 22 px, charge) + `noindex` présents sur les 4 pages.

### F3 (finition, hors liste de la passe 1, non traités par la révision)
- **F3-1 · Ponctuation insécable** : sur `toque-rev2-contact390.png`, le crédit du pied passe à la ligne avant « : La Toque Noire Ristorante » (deux-points seul en début de ligne). Mettre U+00A0 avant « : » et dans les guillemets « » (`site.ts`, `index.astro`, `Pied.astro`).
- **F3-2 · Doublon du téléphone dans le hero** (bouton + carte à l'écran, `toque-rev2-home1024.png`) ; horaires répétés 5 fois (audit : 21 WARN, 0 FAIL).
- **F3-3 · Rien ne relie la page à Temploux** (pas de plan ni d'accès : le dossier ne le permet pas, à signaler au client).
- **F3-4 · Polices Google Fonts en CDN** (préchargement absent, appel tiers) : à auto-héberger si la variante sort de la maquette.
- **F3-5 · Cible « Vins » du rail** à 23,x px de large (24 x 44 arrondi) : ajouter `min-width: 24px`.
- **F3-6 · Hygiène git (hors site)** : les sources corrigées (`src/`, `public/photos/og-1200.png`) et `REVUE-1.md`, `REVISION-1.md`, `QA-revue*.md` ne sont pas commités, alors que `dist/` l'est (embarqué par le commit b8ce9db9 de la variante awwwards). La session de correction ou la session mère doit commiter ces fichiers (jamais `git add -A`) avant la publication.

### Faux positifs écartés
`QA-revue2` : « 404 » avec 1 violation `color-contrast` = réponse brute de `serve.mjs` pour une URL absente ; la vraie `404.html` mesure 0 violation à 390 et 1280 px. `skipLinkFirst: false` = premier arrêt Tab « Aller au contenu » (lien d'évitement). 4 « contraste à vérifier » de l'accueil : fond posé sur un pseudo-élément, contraste canvas déjà mesuré en passe 1 (0 sous seuil). Ma mesure signalait 7 `footer` sur /avis/ : ce sont des `footer` de citation dans des blockquote, pas des contentinfo (axe : 0 violation).

## Ce qui est bien (à ne pas casser)
1. La carte de 66 plats fidèle au client et les mentions honnêtes (« à confirmer », « Photographie de remplacement »).
2. Accessibilité de base : 1 seul h1, `lang="fr"`, lien d'évitement, focus visible, reduced-motion sans texte caché, 0 violation axe.
3. Performances et robustesse : LCP mobile ≤ 780 ms, CLS ≤ 0,033, aucun débordement de 320 à 1280 px, `base` respecté.
