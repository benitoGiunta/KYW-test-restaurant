# RAPPORT : le-myconos / portfolio (17/12/2026)

## QA
- Build final OK (6 pages). Audit (agent captures) : 0 FAIL, 19 WARN (17 phrases répétées horaires/adresse, robots.txt et sitemap.xml absents sous base : faux positifs connus). Console 0 erreur, 0 requête en échec, pas de débordement horizontal.
- Corrigé : la barre de nav mobile du bas (5 liens) défilait en interne et masquait « Contact » (« Terrasse et groupes » tronqué). Libellé court « Terrasse » en mobile (`.nav__plus`), « Accueil » masqué sous 420 px hors page courante et sous 340 px, paddings réduits. Vérifié par mesure (scrollWidth = clientWidth de la nav à 320, 360, 390 sur terrasse ; 320 sur accueil) et capture de /carte/ en 390 : les 4 liens visibles.
- Non corrigé : axe color-contrast sur la 404 (`.kyw-footer__note` #6b787d sur #fbfaf8, 4,36:1) = paquet `packages/kyw-footer`, hors périmètre ; 0 violation sur accueil et carte. À reporter au paquet.
- Accueil mobile à 390 : nav de 312 px pour 312 px visibles, OK. LCP mobile accueil 3,6 s (mesure throttlée, hero WebP), non traité.
- Pages /histoire/, /terrasse/, /reservation/ : non capturées en planche par l'agent captures ; terrasse vérifiée en 390 (nav, scrollX = 0).

## Placeholders
- Slogan du hero « mézès, grillades et nappes bleues, rue de la Halle » (copy proposée, pastille « exemple »).
- Photos de plats libres : aucune utilisée (aucune au dossier).
- Annonce de fermeture de fin d'année en dur (`site.annonce`) : à retirer après le 1er janvier 2027.
- Avis cités sans pseudonymes ni note ; e-mail inconnu, jamais affiché ; pas de réservation en ligne (téléphone).

## Points ouverts
- `gabarits/UTILISATION.md` : ajouter « guinguette | le-myconos » (session mère).
- Contraste footer KYW sur la 404 (paquet).
