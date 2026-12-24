# Rapport · d15 Maison par maison

Concept : chaque maison mérite son numéro, et la page se tourne pour passer au suivant.

## État
- Build : 13 pages. Audit : 0 FAIL, 2 WARN attendus sous `base` (robots, sitemap à la racine).
- Accueil, une réalisation, services, entreprise, contact et 404 capturés : 0 erreur console, 0 violation axe,
  CLS 0, premier arrêt clavier « Aller au contenu » (accueil, article, services, entreprise, contact).
- LCP mobile : accueil 3,8 s ramené à 1,5 s (recadrage 720x900 servi sous 768 px) ; services 3,3 s ramené à 1,4 s ;
  entreprise 2,4 s (proche du seuil) ; article 1,6 s.
- Phase 3 : phrases sur le patron sorties des `.astro` vers `magazine` dans `site.ts`.

## Placeholders
Titres, chapeaux et articles des numéros (mention « exemple, à confirmer ») ; aides et étapes marquées dans les données.

## Ce qui manque
- Confirmation des textes et accord sur les photos par le client.
- Dates et communes des chantiers, crédits photo, avis.
- Variantes mobiles des autres grandes photos (`garage-piscine-05/06`, `transformation-08` : 250 à 480 Ko).

## Leçons structurelles
- Une image de une en 4:5 tirée d'une photo 4:3 fait charger au mobile 40 % de pixels hors cadre : servir un
  recadrage dédié sous 768 px.
- Une photo en haut d'une page intérieure ne doit pas rester en `loading="lazy"` (LCP mobile).
