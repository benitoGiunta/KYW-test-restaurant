# ETAT · goisse-lamal legacy · phase 3 terminée (2026-12-24)
## Fait
- Phase 1 : AUDIT.md, DESIGN.md, comp.md, 20 pages, build (`dist/goisse-lamal/legacy/`).
- Phase 2 : entrée unique du plan et bornage au survol, plan repère sur les pages matières, barre collante, menu Popover vérifié (390, 1024, 1100), états des boutons et champs, formulaire (erreurs, matière préremplie, « Zoé & fils », JS coupé), pages légales et histoire en rangées, insécables, 320 à 1440 sans débordement, mouvement réduit.
- sloplint `--render` sur 11 routes : 0 FAIL, 0 REFLEX, 3 waivers (page.css). Contrôle métier : aucune ALERTE ; les « § 9 » (« expertises », « experts ») sont le texte d’honoraires du cabinet, à garder.
- Phase 3 : QA 390/1440 des 21 pages, og.jpg, canonical, sloplint 0 FAIL 0 REFLEX (4 waivers), contrôle métier sans ALERTE, RAPPORT.md.
## Reste
- Publication (avec `pnpm index`).
## Pièges
- `astro dev` pour sloplint : `pnpm exec astro dev --port 7802`.
- Mesurer sur `serve.mjs dist` (port 5702), route `/goisse-lamal/legacy/`.
## Décisions et hypothèses
- Couleurs du logo plutôt qu’un thème du tirage ; Radio Canada.
- Non repris : citations latines, maxime « conseillé avant évite le procès », « spécialisé » et « 40 ans d’expérience », conditions de paiement, CGV vides, page cookies, photos de banque, « Permis de lotir » (terme périmé en Wallonie).
- Honoraires : « service rendu » gardé dans le même bloc que la méthode, mots du cabinet.
- Champ « Matière » facultatif ajouté au formulaire (liste du cabinet).
## À vérifier avec le cabinet (a_verifier)
- Bureau de Bruxelles (absent de la BCE) ; « Permis de lotir » ; « service rendu » comme composante d’honoraires ; dénomination RGPD « SRL G.L. & associés » ; enseignement à Gembloux toujours actuel.
