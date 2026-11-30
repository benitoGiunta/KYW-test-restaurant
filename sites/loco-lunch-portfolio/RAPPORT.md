# Rapport : loco-lunch, variante portfolio (gabarit Affiche), 30/11/2026

## QA (phase 3)
Le rapport de l'agent « captures » (QA-build.md) n'existe pas : sa session a échoué (serveur coupé, 0 page crawlée). QA refaite ici, ciblée, sur serveur propre (port 4471, arrêté).

| Critère | Résultat |
| --- | --- |
| Pages shootées (desktop + mobile + reduced motion + clavier + hover, axe) | accueil, carte, loco, business, commander : 5 sur 5 |
| Erreurs console / requêtes échouées | 0 / 0 |
| axe (sérieux) | 0 sur 5 pages après correction (voir ci-dessous) |
| hiddenText / mouvement en reduced motion | 0 / aucun |
| `audit.mjs` (crawl) | 5 pages, 2 FAIL faux positifs : « <h3> text is duplicated » = le nom réel du sandwich « T’chin T’chin » (carte, accueil) ; 2 WARN robots.txt / sitemap à la racine d'origine (normal sous `base`) |
| Poids | accueil ~703 Ko (images 540, JS 61 gz, CSS 6 gz, polices 88) |
| LCP desktop | 0,23 s (loader), CLS 0 |

### Corrections
- Contraste crème sur orange (2,88:1) : cartes horaires (texte en encre), numéros de la galerie, prix des formules (encre + ombre orange), puces numérotées de la définition. Vérifié : axe 0 sérieux sur accueil, carte, loco, business, commander ; capture carte lue (prix lisibles).
- Non corrigé : `.kyw-footer__note` 4,36:1 sur la page 404 (composant partagé `packages/kyw-footer`, hors périmètre).

## Placeholders
- Avis : Restaurant Guru 4,8/5 (56) et Nonoresto 9,4/10 (67) marqués « à confirmer » (`aConfirmer: true`).
- Plat signature dessiné en SVG (5 couches) faute de détourages photo ; photos libres de sandwichs non ajoutées.
- Plan de « Venir » : schéma SVG, pas une carte.
- Mention « Maquette KYW, certaines données sont illustratives » présente dans le pied de page ; e-mail, menus et plats de la carte sont des données du restaurant (`placeholder: false`).

## Points ouverts
- Faux positif d'audit sur « T’chin T’chin » (nom réel) : à ignorer ou renommer le titre côté audit.
- LCP mobile dominé par le loader du moteur (prévu).
- `gabarits/UTILISATION.md` et défauts du gabarit Affiche (grille hero, trigger `empile`) à reporter dans `gabarits/affiche/` (mode figé : non fait).
- Un shoot d'une page prend ~100 s : lancer en arrière-plan.

## Leçons structurelles
- Gabarit Affiche : `--rouge` est un orange (#f06030) ; crème dessus fait 2,88:1 : mettre le texte en encre dès le gabarit.
