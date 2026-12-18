# La Piste (diabolo-events) · variante legacy · 18/12/2026 · QA phase 3

## QA
- Lu : QA-build.md et planches accueil (bureau et mobile). Rien de cassé visuellement ; 0 FAIL audit, 0 erreur console, 0 débordement, 0 violation axe sur les deux pages du site.
- Corrigé : (1) saut h1 vers h3 de la page entreprises : les 3 atouts passent en h2 (`.atouts h2`), vérifié dans le HTML et par capture ciblée à 1440 ; (2) trois tirets demi-cadratins des noms de plats (« La Chicane – Jura/Morbier/Fumé ») remplacés par un espace (données et sélection) ; (3) ajout canonical, og:title/description/image/locale, twitter:card dans Base.astro.
- Non corrigé : CLS mobile 0,331 (accueil et entreprises), cause probable le remplacement de police Google Fonts (`swap`) sans métriques de repli, non mesuré en détail ; polices ttf servies par Google Fonts (hors périmètre) ; robots.txt et sitemap : site noindex, sitemap généré hors de la racine servie ; contraste de la 404 KYW (`kyw-footer__note`, 4,36:1) : composant partagé `packages/kyw-footer`, hors périmètre ; cibles tactiles petites (téléphone, courriel en bureau ; 44 px en pointer: coarse).
- Build final : `pnpm build:site` passe ; noindex et kyw-footer présents sur toutes les routes.
- Non fait faute de budget : sweep sloplint rendu complet, finish review sous-agent, log theme.mjs (phases 1 et 2 ont fait le sloplint et la review du hero).

## Placeholders et faits manquants
| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| Formulaire de devis | page entreprises | non relié, message « Rien n'a été envoyé » | endpoint (`data-endpoint`) |
| Domaine canonique | Base.astro | `https://kyw-test-restaurant.vercel.app` (hypothèse) | domaine réel |
| og:image | Base.astro | logo png | photo de partage 1200x630 |
| Inscription | hero | lien `lapiste-bistro.be/#inscription` (origine) | à confirmer |
| Données | tout le site | illustratives (mention maquette) | validation client |
