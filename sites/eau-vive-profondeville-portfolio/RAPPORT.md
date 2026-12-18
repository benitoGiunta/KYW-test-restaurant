# RAPPORT : eau-vive-profondeville / portfolio (gabarit velours)

## QA (phase 3)
- Planches lues : accueil et menu (desktop, transitions, mobile 390) ; capture ciblée du bas d'accueil en 1440 après défilement (bandeau KYW, mention « Maquette KYW, certaines données sont illustratives », un seul logo : OK).
- Audit d'origine : 0 FAIL, 9 WARN ; axe : 0 violation sur accueil et menu ; 0 erreur console ; pas de débordement ; LCP desktop < 120 ms, mobile ≤ 1,3 s ; CLS 0.
- Corrigé : libellés d'horaires du pied de page (« Fermé Mardi Et Mercredi » devenu « Fermé mardi et mercredi », majuscule initiale seule) ; meta descriptions de l'accueil (197), de la privatisation (191) et de la carte (168) ramenées à 105-139 caractères (vérifié dans dist).
- Non corrigé, faux positifs ou sans objet : contraste `.kyw-footer__note` sur la 404 (mesure transitoire pendant le rideau ; couleur calculée finale #55646a sur #fbfaf8, conforme) ; WARN robots.txt / sitemap sous base ; phrases d'horaires répétées (accueil, réservation) : répétition voulue (bloc horaires + pied de page).
- Point ouvert mineur : dans le pied de page, la colonne « Services » est étroite en 1440 (valeurs d'horaires sur 4 lignes) ; lisible, non retouché.
- Build final : OK, 7 pages (`pnpm build:site`).

## Placeholders
- Aucun champ entièrement fictif. Un marqueur « à confirmer » : composition du Black Angus (carte). Outil de réservation inconnu : bouton vers eau-vive.be. Gault&Millau, Tripadvisor, Restaurant Guru non repris.
- À ajouter par la session mère : « velours | eau-vive-profondeville » dans gabarits/UTILISATION.md (dossier protégé).

## Leçons structurelles
- `text-transform: capitalize` sur un libellé de données capitalise chaque mot : utiliser `lowercase` + `::first-letter { uppercase }`.
- La contrainte de 160 caractères de la meta description se mesure sur le contenu de l'attribut, pas sur la ligne `grep`.
