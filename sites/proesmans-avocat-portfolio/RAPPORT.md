# Rapport, proesmans-avocat portfolio (24/12/2026)

Gabarit avocats-d09 adapté (choix et matrice : `DESIGN.md`). 9 pages, sortie `dist/proesmans-avocat/portfolio/`.

## QA
- Accueil, Particuliers, 404 du site : shoot de l'agent captures (axe 0 violation, CLS 0, aucune erreur console, aucun débordement ; détail dans `QA-build.md`).
- Entreprises, Votre avocat, Contact, Exposer votre situation, Honoraires, Mentions : captures à 390 et 1440, aucun débordement, aucun texte de `main` sous 17 px, aucune erreur console.
- Audit final : 0 FAIL, 2 WARN attendus (robots.txt et sitemap à la racine de QA ; site en noindex).
- Corrigé : saut de niveau de titre sur « Votre avocat » (h1 vers h3) ; 404 qui affichait deux fois « Page introuvable » (étiquette « Erreur 404 »).
- Contrôle métier : aucune ALERTE (lien du code de déontologie 200, aucune police tierce, aucun montant). Grep déontologie § 9 : aucune occurrence.
- Formulaire : `method="post"` vers `mailto:`, bouton désactivé sans JavaScript, `noscript` avec téléphone et e-mail.

## Placeholders
Aucun contenu illustratif ; seule la mention du pied KYW l'est.

## Sans matière
Pas de montants d'honoraires, ni horaires, ni publications, ni FAQ, ni photo des bureaux.

## Points ouverts
- Structure responsable des Mentions (personne physique ou SRL) à confirmer : les deux numéros BCE figurent.
- Licence de la photo « Namur de nuit » (Luc Viatour) non précisée par le site du cabinet.
- Le 081 de l'annuaire n'est pas repris (absent du site du cabinet).
- Non mesuré : zoom 200 %, 1366x768 sur les pages intérieures.
