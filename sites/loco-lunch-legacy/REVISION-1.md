# Révision 1 · loco-lunch · legacy
Périmètre : F1 et F2 de REVUE-1 (aucun F0). F3 non traités (hors consigne).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrige | bascule burger de 60 rem à 68 rem : `page.css` (bloc nav) et `--nav-h` dans `base.css` | `.nav__cta`/burger à 980, 1024, 1040, 1060 px : CTA masqué, burger à droite 916-996 px (dans la fenêtre) ; à 1100 px CTA visible, bord droit 1043 px ; 1440 px : 1376 px |
| F1-2 | corrige | `business-lunch-event.astro` : « Livraison possible. » ; « Écrivez-nous à info@loco-lunch.be. » | `grep "Retrait au comptoir"` dans `dist` : 0 |
| F2-1 | corrige | classe `.lien-seul` (inline-flex, min-height 32 px) sur les liens autonomes de `contact.astro`, `.lien` (accueil) ; `page.css` | mesure à 1440 px : 5 liens Contact et « Lire la suite » = 32 px de haut |
| F2-2 | corrige | `Base.astro` : `og:image` (comptoir-1600.webp, URL absolue, 1600 × 1066) et `twitter:card` summary_large_image | présents sur les 6 pages de `dist` |

Hypothèse : photo du client existante utilisée telle quelle (pas de recadrage 1200 × 630).
Build OK (`scripts/q.sh revision-build`). Sloplint : 1 FAIL hors périmètre (couleur littérale dans `packages/kyw-footer`, composant commun). DESIGN.md inchangé.
Publiable : oui (F3 restants mineurs).
