# Yang Guo Fu · variante legacy · 2026-12-01 (QA phase 3)

## QA
- Lu : planches accueil/contact/404 de QA-build.md. Aucun débordement, aucun focus bloqué, CLS ~0, LCP < 830 ms, axe : 0 violation sur accueil et contact.
- Corrigé : meta manquantes (canonical, og:title/description/image, twitter:card) dans `src/layouts/Base.astro`. Vérifié par grep sur `dist/` (og:image présent, noindex et kyw-signature présents sur les 2 pages) ; rebuild OK, `pnpm index` OK.
- Non corrigé : 403 des tuiles Google Maps (environnement de test, hors site) ; contraste 4,36:1 de `.kyw-footer__note` sur la 404 générée par l'outil de capture (composant partagé `packages/kyw-footer`, hors périmètre) ; polices servies en ttf par Google Fonts (WARN, non maîtrisable) ; robots.txt absent (maquette noindex) ; horaires répétés 6x (affichage voulu par page : bandeau, tableau, pied).
- « Lien d'évitement en premier : non » : le lien est le premier élément du DOM (`Base.astro`), détection de l'outil jugée faux positif ; non rejoué.
- Pas de sloplint complet ni de finish review dans cette passe (phase de test, QA ciblée uniquement) : à faire si le site est promu.

## Placeholders et faits manquants
| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| Maximum de la pesée | Pesee.astro | 1000 g (illustratif) | plafond réel du restaurant |
| Prix 3,49 €/100 g, min 400 g | hero, pesée | donnés par le client | à confirmer |
| og:image | Base.astro | logo | photo de plat 1200x630 |
| Photo 02 crevettes, photo 10, vignettes d'étapes | non placées | slots libres | photos client |

## Demande de matériel
Photo qui manque le plus : le comptoir de pesée en service (bol sur la balance), 1920x1080.
