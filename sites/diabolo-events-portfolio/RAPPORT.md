# RAPPORT diabolo-events / portfolio (QA, construction-3)

## Contrôles
- Build : OK (`pnpm build:site`), 6 pages (accueil, carte, la-piste, entreprises, reservation, 404).
- axe-core 4.x local, desktop 1440, après défilement complet, sur les 6 pages : 0 violation (avant : `aria-prohibited-attr` sur 6 pages, `landmark-no-duplicate-contentinfo` sur 6 pages, `color-contrast` sur la-piste).
- Console : 0 erreur sur la-piste (capture ciblée). QA-build : 0 erreur console, 0 requête en échec, aucun débordement horizontal, 60 FPS, focus visible partout.

## Corrections
1. `aria-label` posé par SplitText sur des éléments sans rôle : pilote `ariaPropre` (`src/motion/drivers.ts`) leur donne `role="group"`.
2. Deux `contentinfo` (pied du site + `KywFooter`) : pied du site en `<div role="region" aria-label="Coordonnées et horaires">`.
3. Contraste « par pilote, 20 € sur place » (ink sur rouge 4,29:1) : pastille ink/crème (la-piste). Capture vérifiée.
4. Contraste `.formule__prix small` (3,77:1) de QA-build : non reproduit (couleur ink calculée, mesure prise en cours de reveal) ; axe final : 0.

## Non corrigé / faux positifs
- Audit « tirets em/en » : aucun U+2014/U+2013 dans le HTML rendu (recherche sur les 6 pages) ; WARN écarté.
- « pas de robots.txt / sitemap » : `robots.txt` présent, sitemap Astro généré (faux positif sous base).
- Phrase répétée « Du jeudi au dimanche dès 18 h… » : résumé d'horaires volontaire en bandeau, laissé.
- 404 : `.kyw-footer__note` #6b787d/#55646a vient du paquet `kyw-footer` (partagé, intouchable) ; axe local sur 404.html : 0.
- Pages la-piste, entreprises, reservation sans planche de captures : vérifiées par axe et une capture ciblée (la-piste).

## Placeholders (données illustratives, à confirmer par le client)
- Formats entreprises (3 formats, `formatsPlaceholder: true`).
- Plan schématique de l'accueil (mention « illustratif, sans échelle »).
- Formulaire d'inscription : démonstration sans backend (ouvre lapiste-bistro.be/#inscription).
- Horaires : « dès 18 h » sans heure de fin (inconnue) ; aucun avis, équipe ni chef ; photos : 3 seulement (dossier), aucune photo libre.
