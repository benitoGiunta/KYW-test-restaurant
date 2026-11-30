# ETAT : terrasses-du-prince-portfolio (phase 1 sur 3, 30/11/2026)

## Fait
- Gabarit ardoise copié et adapté ; DESIGN.md (matrice, décisions) ; contenu réel dans `src/data/site.ts` + `carte.json`.
- 7 pages (accueil, carte, formules, salle, histoire, réservation, 404) ; build OK (`dist/terrasses-du-prince/portfolio/`, 2,3 Mo).
- 14 photos WebP (`public/photos/`), og.jpg tiré de la photo de salle.
- noindex, mention Maquette KYW et pied KYW vérifiés par grep sur chaque page.

## Reste (phases 2 et 3)
- QA navigateur : captures desktop/mobile, galerie `nth-child(3n)` avec 8 portraits, aperçus flottants, débordements 320-390 px, nom en deux lignes (« Les Terrasses » / « du Prince ») dans le hero et le loader, contraste de l'accent.
- Test de clic réel de l'en-tête, bas de page en 1440 (leçon intégrée).
- Favicon (encore celui du gabarit), `RAPPORT.md`, `pnpm index`, commit.
- Loader.astro et Footer.astro non relus pour du texte propre au gabarit.

## Décisions et hypothèses
- Adresse : Gembloux (Avenue des Combattants 95), pas le siège BCE de Namur ; tél. 081 877 008 ; e-mail non affiché.
- Horaires : 12h-14h30 et 18h30-22h, samedi midi fermé ; autres fermetures inconnues.
- Chefs (Résimont, Tasseroul) cités avec « à confirmer » (2022) ; aucune distinction ni chiffre inventé.
- Aperçu « Rigatoni » (photo de pâtes à la burrata) et « Cocktail Maison » : rapprochements plausibles, alt neutres, à signaler.
- Placeholders : aucun plat, avis ou chiffre inventé ; seul `email.placeholder: true`.
- `gabarits/UTILISATION.md` non modifié (protégé) : ajouter ardoise → terrasses-du-prince.
