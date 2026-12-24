# ETAT · phase 2 sur 3 (24/12/2026)

## Fait
Phase 1 : AUDIT.md, DESIGN.md, comp.md ; 10 pages ; photos WebP.
Phase 2 : menu Popover sous 60rem, formulaire validé (mailto), états, entrée du cartouche, mouvement réduit, mobile, favicon, correction de la hauteur du hero ; build OK ; sloplint --render 0 FAIL (59 et 77 waivés) ; contrôle Playwright ciblé (10 pages à 320, 390, 768, 1280 : aucun débordement ; menu, clavier, formulaire, sans script) ; grep déontologie sans occurrence ; noindex et mention sur toutes les pages.

## Reste
- Phase 3 : captures et QA des pages intérieures (seul l'accueil et le formulaire ont été vus), RAPPORT.md, .hallmark/preflight.json, entrée .hallmark/log.json (theme.mjs log --log partagé), pnpm index, push.

## Pièges
- Toute règle de taille sur la photo du hero doit être en `.affiche .affiche__photo img` (sinon `.photo img` l'emporte).
- Servir dist/ (jury/scripts/serve.mjs) pour sloplint --url.

## Décisions et hypothèses
- Thème Editorial ; hero c1 ; draw 72df14.
- SRL BUY AVOCATS non citée (absente du site) ; seul le BCE 0823.877.319.
- Séminaires : liste partielle (6, passés), lien vers la liste complète. Actualités : titres et dates, trois titres polémiques retirés.
- Aide juridique, langues, assurance RC, accès : absents, non publiés.
- Profil AVOCATS.BE non consulté. Lien « code de déontologie » : accueil d'avocats.be (URL exacte non vérifiée).
