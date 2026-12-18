# ETAT : grains-de-folie-awwwards, construction-1 (phase 1 sur 3)

## Fait
- Brief, trois concepts, Concept Card, système (palette, typo, grille, plan de composition) dans `DESIGN.md`.
- Scaffold : engine copié de `atelier-terroirs-awwwards` (identique à engine.md, sans GL), `tokens.css`, `engine.css`, `site.css`, `Base.astro`, `Header`, `Footer`, `Photo`, `Tc`, `lib/photos.ts`, `lib/url.ts`, `data/site.ts`.
- Pages : `/` (7 sections), `/carte/` (formules, sans prix), `/histoire/`, `/reservation/` (devis, mailto), `404`.
- Polices Clash Display et General Sans, 26 photos du client dans `src/assets/photos/`, `favicon.svg`, `og.png` (hero).
- Build OK (`pnpm build:site sites/grains-de-folie-awwwards`, 5 pages). Mesures Playwright : h1 et `.display` à gauche ≥ gutter (33 px à 1440, 16 px à 390), hero propre à 1440, 1280, 1024, 390 ; 0 image cassée ; noindex présent sur 5 pages.

## Reste (phases 2 et 3)
- Phase 2 : motion. Compteur d'heure scrubbé et bascule de ton Nappe vers Tablier au scroll (signature), révélations (`data-split`, `data-reveal` déjà posés), hover de l'index (aperçu plus grand), état de repos, curseur facultatif, hover des vignettes. Vérifier `.motion` : `[data-split]` et `[data-reveal]` sont cachés tant que le moteur n'a pas joué.
- Phase 3 : QA navigateur complète (captures, axe, clavier, LCP), jury, RAPPORT.md, points 19 et suivants de la checklist, point 9 de DESIGN.md.
- `scrollWidth` = 393 à 390 de large sur toutes les pages sans élément dont `right` > 391 (trace non trouvée, `body` est en `overflow-x: clip`) : à vérifier en phase 3.
- Contrôle d'alt du pied KYW (`.kyw-signature` non détecté par mon sélecteur de mesure, mais le build ne refuse pas).
- `pnpm index` et commit de `dist/` : faits par cette phase.

## Décisions
- Traiteur sans restaurant ni carte : `/carte/` = formules, `/reservation/` = devis ; aucun prix, aucun horaire d'ouverture inventé ; tout complément marqué (`placeholder: true` pour garden party et food truck ; horaires de soirée illustratifs, notés sur la page).
- Adresse Namur et téléphone +32 497 02 13 46 (fiche restaurants.json) ; Ciney et +32 490 11 25 52 (site actuel) non retenus, contradiction à noter dans RAPPORT.md.
- Portraits de l'équipe : identité à confirmer ; affichés avec le nom et le rôle du /contact/ du site mais alt neutre. Si le client ne confirme pas, retirer les photos.
- Pas de loader, pas de GL (voir Concept Card). Pas de réseaux sociaux ni d'avis (inconnus).
- Header en `position: fixed` et `mix-blend-mode: difference` pour rester lisible sur Nappe et Tablier ; navigation toujours visible (3 liens), sans menu burger.
