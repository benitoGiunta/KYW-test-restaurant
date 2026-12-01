# RAPPORT pho-bo / portfolio (phase 3, QA)

## Résultat QA
- Build OK (6 pages). Audit (agent captures) : 0 FAIL, 2 WARN faux positifs (robots/sitemap sous base). Console 0 erreur, 0 requête en échec, pas de débordement, CLS <= 0,006.
- Planches accueil et carte lues (desktop, mobile, transitions) : rien de cassé.
- Corrigé : (1) axe color-contrast sérieux (sous-titres `small` de « Ça s'empile », crème sur vert 3,78:1) : texte en blanc et vert des aplats assombri (#1b7f45, environ 5:1). (2) Descriptions de la carte héritées du site actuel avec tirets parasites (« -sauce citronnelle- ») : remplacés par une phrase propre (« Sauce citronnelle. »).
- Vérifié par capture ciblée de l'accueil (`.shots/pho3-home`) et grep du HTML de la carte.
- Non corrigé, faux positifs ou connus : 404 d'axe (page serveur brute) ; skipLinkFirst ; LCP mobile 5,8 s sur l'accueil (photo du hero, shoot bridé) ; « 48 contrastes à revoir » (fonds image/aplat, non tranchés).

## Placeholders
- E-mail : null (non affiché). Texte « La maison » illustratif. Rouge #c8102e non mesuré sur le logo. Mention « Maquette KYW, certaines données sont illustratives » présente.

## Leçons structurelles
- Voir data/usage/test-3/lecons-proposees/pho-bo.md.
