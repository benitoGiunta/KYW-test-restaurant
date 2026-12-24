# Rapport, themis-ambre, variante portfolio (avocat-v1, 24/12/2026)

## Gabarit
Gabarit d06 (dossier annoté) ; choix et matrice dans `DESIGN.md`.

## QA (phase 3)
- Build `scripts/build-site.mjs` : passe, 16 pages.
- Shoot (accueil, matières) : 0 erreur console, 0 requête en échec, pas de débordement, CLS 0 à 0,001, LCP mobile < 1 s.
- Autres pages (avocats, 2 fiches, honoraires, contact, formulaire, mentions, fiche famille, 404) capturées à 1440 et 390 : ni débordement ni erreur console.
- Audit : 0 FAIL, 3 WARN non bloquants : onglets « § 1 à § 5 » répétés (voulu, `aria-hidden`) ; robots.txt et sitemap cherchés à la racine du serveur (présents dans `dist/themis-ambre/portfolio/`).
- La 404 « axe color-contrast » du shoot est le repli du serveur local, pas `404.html` (pied KYW `#55646a`, conforme).
- Corrigé : folio « § n » orphelin sous le texte des pages intérieures en mobile ; onglets de marge à 24 px au moins ; liens dans les paragraphes remis en ligne (interlignage des mentions) ; libellés de contact alignés ; « 21 % » insécable ; méta-description des mentions.

## Contrôle déontologique
Grep § 9 : occurrences sur `/honoraires/` seulement (pourcentages et TVA des conditions générales, « expert » des débours, « succès » de l'honoraire de résultat, texte du cabinet). Formulaire : `mailto:`, mise en garde de confidentialité présente.

## Placeholders
Aucun. Seule mention illustrative : celle du pied KYW.

## Faits non trouvés / points ouverts
- Montant indexé actuel du taux horaire non publié (dit tel quel).
- Coline Blanquart non citée : à trancher avant démarchage.
- URL Twitter, LinkedIn, Facebook reprises du dossier, non vérifiées.
- Droits du portrait d'Isabelle Sohet à vérifier.
- `pnpm index`, commit et publication : session de correction.
