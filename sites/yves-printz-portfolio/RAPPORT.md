# Rapport : yves-printz, portfolio (gabarit avocats-d07)

## Livré
38 pages dans `dist/yves-printz/portfolio/` (accueil à roue de 24 situations, 24 situations, matières et 6 fiches, cabinet,
honoraires, rendez-vous, contact, mentions, 404).

## QA (24/12/2026)
- Shoot et audit (voir `QA-build.md`) : 0 erreur console, 0 requête en échec, CLS max 0,021, audit 0 FAIL.
- Contrôle des 38 pages à 1440 et 360 px après le build final : pas de débordement, d'image cassée, de lien interne mort
  ni d'erreur ; un h1 et le pied KYW partout. Clics réels sur les liens d'en-tête (accueil, honoraires, mentions) : OK.
- Corrigé : parcours de l'avocat passé de 15 à 17 px (règle d'accessibilité) ; espaces insécables avant ; : ? ! et dans
  les guillemets des textes (évite un signe seul en début de ligne).
- Faux positifs : « phrase répétée » (la présentation d'une matière accompagne chacune de ses situations), robots.txt et
  sitemap (présents sous la base du site), contraste du pied sur la 404 capturée (404 générique du serveur local, pas
  celle du site), lien d'évitement et en-tête au milieu des captures pleine page.
- Grep déontologie § 9 : « 21 % » (TVA publiée par le cabinet) et « expertise » (frais d'expertise, débours), justifiés.

## Placeholders
Aucun contenu inventé ni illustratif. Seule la mention du pied KYW l'est. Formulaire sans envoi (ouvre la messagerie).

## Sections réduites faute de matière, faits non repris
- LinkedIn (URL non vérifiée), mobile de la BCE (non affiché par le cabinet).
- Vie privée : renvoi à l'accueil du site du cabinet (URL exacte des conditions générales non relevée).
- Lien AVOCATS.BE : accueil avocats.be, pas la page du code de déontologie.

## Points ouverts
- `pnpm index` et publication : au niveau du lot.
