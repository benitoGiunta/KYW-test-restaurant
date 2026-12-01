# ETAT : toque-chez-vous awwwards, phase 1 (construction-1)

## Fait
- DESIGN.md : brief, 3 concepts notés, Concept Card (le liseré rose de la veste), système (palette, typo, grille, mouvement planifié, plan de composition, test de généricité), checklist.
- Scaffold Astro 5 (ClientRouter), engine verbatim (sans GL), tokens.css et base.css propres au concept, polices Boska et Switzer.
- Contenu : `src/data/site.ts` (+ `donnees.json` : menus et carte réels). Aucun fictif.
- Pages : `/`, `/carte/`, `/histoire/`, `/reservation/`, 404 dessinée. Images via `astro:assets` (AVIF/WebP).
- Build OK (`pnpm build:site sites/toque-chez-vous-awwwards`). Mesures Playwright 1440, 1280, 1024, 390 : pas de débordement, display à gauche ≥ gouttière.

## Reste (phases 2 et 3)
- Phase 2 : signature (liseré scrubbé au scroll et pastilles des étapes), révélations `data-split`/`data-reveal` (attributs déjà posés), transition de page (rideau), états de repos (le liseré respire), hover des images, curseur facultatif, menu mobile (la nav est masquée sous 900 px).
- Phase 3 : QA navigateur complète (captures, axe, LCP, clavier), OG composée avec Boska (`og.mjs`), réduction éventuelle du nombre de polices, RAPPORT.md, vérification que le liseré ne chevauche aucun contenu à 1024 px.
- Pas de `.motion` testé : les révélations ne sont pas validées visuellement.

## Décisions et pièges
- JSON-LD `CateringService` (et non `Restaurant`) : le client est traiteur et chef à domicile ; pas d'horaires publiés.
- Adresse Spontin (site client) affichée ; adresse BCE Namur à confirmer, absente.
- « Tarif sur devis » partout sauf prix du site (fêtes 58, 72, 82 €, atelier 75 €, paniers dès 25 €). Aucun avis ni presse.
- Les 8 premiers `menus` de donnees.json sont traités comme « menu assis » (Découverte A et B, Fusion/Prestige A à E, Menu Toque) ; les 4 suivants (fêtes, atelier, paniers, Toque Box) dans « Fêtes, ateliers et cadeaux » (`carte.astro`).
- Le lien de location de matériel (matossurdemande.be) est dans `site.ts` sous le libellé neutre « Location de matériel » : non affiché.
- Nav mobile absente (phase 2). OG.png provisoire (police système).
