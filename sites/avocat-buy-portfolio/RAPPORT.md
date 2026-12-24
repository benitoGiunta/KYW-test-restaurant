# RAPPORT · avocat-buy portfolio (avocat-v1, 24/12/2026)

Gabarit avocats-d06, 19 pages. Sortie : `dist/avocat-buy/portfolio/`. Build final : OK.

## QA
- Captures (agent « captures ») : accueil, Matières, 404. Aucune erreur console, requête en échec ni débordement ; CLS <= 0,005.
  La 404 capturée et son défaut de contraste sont ceux de la page racine du dépôt, pas la 404 du site (hors périmètre).
- Audit : 0 FAIL, 21 WARN. « No robots.txt / no sitemap » porte sur la racine du serveur (les deux fichiers existent dans le dossier du site).
- Corrigé en passe 3 : horaires « 9 h à 18 h » (sans tiret) ; onglets de marge portés à 24 x 24 px.
  Vérifié par capture et mesure : lien d'évitement bien premier arrêt de tabulation (le signalement contraire de l'audit ne se reproduit pas).
- Tirets restants : titres des publications, repris tels quels.
- Déontologie § 9 (grep sur dist) : seuls « 21 % » (TVA) et des séquences d'URL encodées. `noindex` et mention maquette présents.

## Placeholders
Aucun contenu illustratif ni placeholder : seule la mention du pied KYW.

## Sections retirées faute de matière
Secrétariat et équipe, barème proportionnel, mémos et FAQ, aide juridique, protection juridique, indemnité de procédure, conditions « à préciser » (voir DESIGN.md).

## Points ouverts
- En mobile, les pages intérieures (hors contact) n'affichent le téléphone que dans « Sommaire ».
- Formulaire sans envoi réel (maquette).
