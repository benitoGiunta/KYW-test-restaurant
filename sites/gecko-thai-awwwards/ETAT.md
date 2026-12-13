# ETAT : gecko-thai, variante awwwards, phase 1 (construction-1)

## Fait
- Brief, 3 concepts, Concept Card, système (palette, typo, grille, plan de composition), checklist de sur-utilisation points 1 à 18 : `DESIGN.md`.
- Scaffold Astro, engine copié de bayti-awwwards (engine/*.ts, engine.css, lib/url.ts, public/kyw), polices Tanker + General Sans, `tokens.css`, `site.css`.
- Contenu : `src/data/site.ts`, `carte.json` (38 plats numérotés, prix Grez-Doiceau et Namur), `boissons.json`, `src/lib/photos.ts` (12 photos du client).
- Pages : `/`, `/carte/`, `/a-propos/`, `/reservation/` (commander), 404 ; Header, Pied, Adresse, Photo.
- `public/favicon.svg`, `public/og.png` (hero), JSON-LD Restaurant + department Namur, meta noindex.
- Build OK (`scripts/q.sh build pnpm build:site sites/gecko-thai-awwwards`), dist/gecko-thai/awwwards/ généré. Hero mesuré aux 4 viewports : CTA dans la flottaison, `left` de h1 ≥ gutter, pas de débordement horizontal.
- Seul script client : `src/motion/setup.ts` calcule l'heure de retrait (maintenant + 30 min) dans `[data-retrait]`, sans animation.

## Reste (phases 2 et 3)
- Phase 2 : bascule des chiffres de l'horloge (signature), transition de page (rideau portant le numéro de la page), reveals (`data-split`, `data-reveal` déjà posés avec `data-intro` sur les h1 et le média du hero), hovers (CTA, nav, plats), repos (minute qui bascule), aperçu image à la carte.
- Phase 3 : QA navigateur complète, sélection et focus, axe, LCP mobile, `RAPPORT.md`, points 42 à 63 de la checklist.
- Option : afficher « ouvert / fermé » par adresse avec `creneauxMin` de `site.ts` (déjà préparé, non utilisé).

## Décisions et hypothèses
- Pas de loader ni de GL (justifiés dans DESIGN.md). Pas de menu burger : 3 liens tiennent en mobile.
- Adresse du JSON-LD = Grez-Doiceau ; Namur en `department`. Pas de `Menu` JSON-LD.
- Aucun placeholder inventé : pas d'avis, de réseaux, de distinction, de photo de salle ni de façade. Textes de liaison rédigés sans fait nouveau.
- Plats principaux : pas de description ni de prix par plat dans les données, donc liste de numéros avec tableau de prix commun (Grez-Doiceau ; Namur cornet / boîte-assiette).
- Données douteuses laissées telles quelles, à signaler dans RAPPORT.md : 14 Guay Tiew Nam (Namur 12,50 € « avec supplément », Grez-Doiceau 10,00 € à 12,50 € selon garniture) ; 36 Kiew Krob (description Grez-Doiceau mentionne aussi 14,50 € alors que le prix est 11,50 €) ; 39 Pla Muk Tod et 42 Mu Dat Diow (descriptions avec prix résiduels, prix retenu 14,50 €) ; boissons seulement pour Grez-Doiceau ; plats absents de la carte Namur affichés « Non listé à la carte de Namur » (déduit des données).
- Photos : 05 (scampis en bol carré) et 07, 10, 13 non utilisées en phase 1 ; 13 (traiteur, qualité 2) écartée. Portraits sépia utilisés avec la légende « d'après le site officiel ».
