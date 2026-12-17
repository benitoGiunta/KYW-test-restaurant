# ETAT pizzeria-treviglio · portfolio · phase 1/3 (17/12/2026)

## Fait
- Gabarit forno (via l'adaptation pizzeria de dolce-vita-wepion-portfolio), DESIGN.md avec matrice et décision.
- `src/data/site.ts` + `carte.json` : nom, adresse, GPS, 2 téléphones, e-mail du site, horaires réels (fermé lundi, midi + soir), réseaux, 68 plats (prix), 6 avis du site actuel (3 affichés), histoire neutre, manifeste, levée, à emporter.
- 7 pages : accueil, carte, pizzas, la maison (/histoire/), à emporter, réservation, 404. Palette brun/farine/tomate, favicon, OG, apple-touch-icon.
- 8 photos réelles agrandies (900 px + vignettes 300). Build OK (`dist/pizzeria-treviglio/portfolio/`, 1,5 Mo), noindex, mention Maquette KYW et pied KYW sur chaque page ; aucune trace de dolce-vita (grep).

## Reste (phases 2 et 3)
- QA navigateur : levée à 900 px sur grand écran (flou ?), contrastes du rouge, débordements mobile, 404, clics d'en-tête, bas de page.
- Animations : moteur du gabarit inchangé ; non vérifié.
- Page réservation : texte du gabarit conservé (« contactez le restaurant ») ; envisager le lien vers le formulaire du site actuel (`site.reservation.url`, non utilisé).
- Photos libres marquées placeholder (photos.mjs non utilisé : Picsum aléatoire, hors sujet).
- Logo client (`public/photos/logo.png`) copié mais non affiché.
- `gabarits/UTILISATION.md` non mis à jour (gabarits/ interdit à cette passe) : ajouter pizzeria-treviglio à la ligne forno.
- `pnpm index` non lancé (phase 1). Rien d'illustratif marqué `placeholder: true` à ce stade.

## Décisions et hypothèses
- Forno réutilisé malgré le gabarit non utilisé (guinguette) : voir DESIGN.md.
- « Signature » = sélection éditoriale (Treviglio, Ragù, Ossobuco, Calamari fritti, Gamberi alla griglia, Ravioli al tartufo : spécialités du dossier et plats cités par les avis).
- Avis : auteur « Un client », source « avis affiché sur le site de la pizzeria » (prénoms absents du dossier).
- Livraison : aucune condition inventée.
