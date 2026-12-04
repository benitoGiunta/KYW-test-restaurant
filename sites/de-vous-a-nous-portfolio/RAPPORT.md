# RAPPORT — de-vous-a-nous · portfolio (gabarit velours) · QA phase 3

## QA
- Build final : `pnpm build:site` OK, 7 pages, `dist/de-vous-a-nous/portfolio/`.
- Contrôle navigateur (7 pages x 1440 et 390) : 0 erreur console, 0 débordement horizontal, noindex et mention « Maquette KYW » présents partout.
- Bas de page 1440 après défilement à la molette : bande du site, mention KYW et logo KYW visibles (capture lue).
- Planche de l'accueil (agent captures) lue : hero, chapitres, galerie, clôture, menu mobile corrects.
- Corrigé : meta description de l'accueil (172 puis 136 caractères). Vérifié dans le HTML construit.
- Audit de l'agent captures : 0 FAIL ; WARN restants : phrases d'horaires répétées (accueil, carte, réservation : affichage volontaire en clôture, pied et page), pas de robots.txt/sitemap (faux positifs sous base, noindex voulu).
- Limite : captures complètes des 5 autres pages non faites (shoot bloqué chez l'agent captures) ; contrôles faits par mesures DOM seulement.

## Placeholders
- Baseline du hero (illustratif) ; citation Google via Restaurant Guru (à confirmer) ; distinctions Michelin/Gault&Millau (à confirmer) ; horaires (à confirmer) ; textes des 3 espaces de groupes (illustratifs) ; `chiffres` 2005 et 40 personnes (champs détournés) ; réservation par téléphone seulement (URL en ligne inconnue).

## Leçons structurelles
- Voile `.onglets::before` en z-index -1 masqué par les photos : même défaut dans `gabarits/velours/` (non corrigé, dossier interdit).
- `gabarits/UTILISATION.md` : ajouter « velours : de-vous-a-nous ».
