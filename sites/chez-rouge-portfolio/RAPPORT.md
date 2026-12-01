# RAPPORT, chez-rouge-portfolio (phase 3, QA)

## Placeholders
Aucun (aucune donnée marquée `placeholder: true`).

## QA (1er décembre 2026)
- `QA-build.md` de l'agent « captures » absent : QA ciblée faite ici (build, serveur propre port 4473 arrêté, scripts Playwright).
- Build : 6 pages (accueil, carte, histoire, presse, réservation, 404), passe.
- 6 pages x 2 largeurs (1440 et 390) : pas de débordement horizontal, 1 h1, `lang="fr"`, `noindex, nofollow`, mention « Maquette KYW, certaines données sont illustratives », KywFooter présent, aucune image sans alt ni cassée, aucun tiret cadratin, aucune erreur console, aucune réponse HTTP >= 400.
- Clics réels sur les 5 liens de l'en-tête (1440, après `is-loaded`) : `elementFromPoint` renvoie bien le lien, l'URL change. Avant `is-loaded` (loader, ~2 à 4 s) l'en-tête est recouvert : comportement voulu.
- Bas de page 1440 (fenêtre) : bande du site, mention KYW et logo KYW visibles. Mobile : bas de fenêtre lu, pied du site correct ; la bande KYW n'a pas été relue en 390 (contrôle texte seulement).
- Corrections : aucune nécessaire.

## Non vérifié
Shoot/audit complets (axe, LCP, loader en série), clavier complet du menu mobile, contraste du tampon bille sur kraft, bande KYW visuelle en 390.
