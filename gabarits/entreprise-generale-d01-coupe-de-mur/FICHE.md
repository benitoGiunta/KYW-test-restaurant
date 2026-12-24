# Coupe de mur (d01) : FICHE

## Pour qui
- **Segments** : entreprise générale ou maçonnerie qui fait le gros oeuvre, la rénovation, l'extension et l'isolation ; l'argument est la qualité de ce qui est caché.
- **Gamme** : artisan ou PME établie, clientèle qui compare des devis et veut comprendre ce qu'elle paie.
- **Parcours** : comprendre (coupe couche par couche), voir les métiers, voir les chantiers, demander un devis (un clic depuis chaque page, barre fixe sur mobile).

## Sections
- Accueil : ouverture sur fond terre (coupe au trait), chapitre « Ce qui ne se voit plus » (7 couches), métiers, réalisations, méthode, devis.
- Pages : `services`, `realisations` (index et 7 fiches), `entreprise`, `devis`, `404`.

## Composants
- `Coupe.astro` : SVG de 7 calques, modes `plein`, `trait`, `partiel`, `reperes`.
- `motion/coupe.ts` (pose au scrub, jauge cliquable), `motion/ouverture.ts`, `motion/devis.ts` (un champ par écran sous 768 px, `mailto`).
- `Fiche`, `FormDevis`, `BandeDevis`, `Header`, `Footer`, `Loader`.

## Limites
- La coupe décrit un mur à coulisse (maçonnerie belge). Ossature bois ou mur plein : redessiner le SVG.
- Les réalisations reposent sur des photos de chantier ; sans photos, le site perd la moitié de sa preuve.
- Le formulaire ouvre le client mail ; aucun envoi côté serveur, les photos sont à joindre à la main.

## Données exigées
- Nom, adresse, téléphone, e-mail, TVA/BCE, horaires.
- Liste des métiers, chacun relié à des couches (`couchesParService`).
- Épaisseurs réelles des couches et composition du mur.
- Au moins 6 chantiers photographiés (titre, texte, type ; paires avant/après si possible), droits d'usage.
- Étapes de la méthode ; aides ou primes avec source officielle.
