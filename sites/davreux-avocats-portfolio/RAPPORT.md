# RAPPORT, davreux-avocats, variante portfolio (gabarit avocats-d07)

## QA (phase 3, 24/12/2026)
- Build : passe, 32 pages (31 et la 404). Sortie : `dist/davreux-avocats/portfolio/`.
- Passe « captures » : 0 erreur console, 0 requête en échec, 0 violation axe, pas de débordement. Audit : 0 FAIL, 12 WARN
  (répétitions de noms et de matières, attendues ; meta description des Mentions, corrigée ; robots et sitemap, faux positifs sous `base`).
- Pages non prises par le crawl (avocats, contact, mentions, rendez-vous, 25 matières, 404) : contrôlées à 320, 390 et
  1440 px (débordement, texte sous 17 px, texte caché, console, mention maquette : aucun écart) et regardées à 390
  (échantillon de 12 matières) et 1440 (toutes).
- Contrôle métier : aucune ALERTE ; lien du code de déontologie sur 32 pages ; 0 police tierce ; aucun montant.
- Grep déontologie § 9 : « Expertise immobilière » (mot du cabinet) et deux « % » d'URL encodées, justifiés.
- Couples avocat et matière des pages matières : conformes au dossier (relecture visuelle).

## Corrigé en phase 3
- CLS de `/matieres/` au téléphone (0,225) : le filtre affiché par script poussait la liste ; il est visible au premier
  rendu et masqué sans JS. Mesuré ensuite : 0,000 à 390, 0,001 à 1440.
- « avocats de Namur » remplacé par « avocats du bureau de Namur » (titre de la page avocats, panneau des matières) :
  le barreau de François Davreux n'est pas prouvé.
- Mentions : intertitres au corps du texte, agrandis ; meta description allongée.

## Sections retirées faute de matière
Honoraires chiffrés (paragraphe général seul), aide juridique, horaires, accès et parking, galerie du bureau, publications,
témoignages, premier rendez-vous détaillé.

## Placeholders
Aucun contenu illustratif ni placeholder. Seule la mention du pied KYW l'est.

## Points ouverts (à vérifier avec le cabinet)
- Statut et barreau actuels de François Davreux (absent de l'annuaire) : présenté comme « avocat ».
- Graphie Sylvianne (site) ou Sylviane (annuaire) Leprince.
- Nom public « THALES Namur » ; la SRL Davreux-Avocats-Associés figure en pied et en mentions.
- Aucune photo attribuée au bureau de Namur ; la photo de salle n'est pas légendée « Namur ».
