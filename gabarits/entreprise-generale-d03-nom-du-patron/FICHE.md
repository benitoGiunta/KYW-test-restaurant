# Fiche · d03 « Nom du patron » (entreprise générale)

## Pour qui
- Segments : petite entreprise de construction, rénovation ou extension portée par une personne identifiable (patron sur chantier, équipe de 1 à 10).
- Gamme : entrée et milieu de gamme ; clientèle de particuliers.
- Parcours : téléphone en un geste (case géante, barre basse) ; devis en un clic depuis chaque page ; preuves (BCE, accès à la profession, responsable) visibles dès l'ouverture.

## Sections et pages (13)
- Accueil : cartouche (nom, métier, vignette chantier, téléphone, devis, responsable, BCE, accès, zone), le patron, services, chantiers, engagements.
- Services (méthode et aide TVA d'exemple), Chantiers (index et 7 fiches « en cours » / « après »), Le patron, Devis et contact (formulaire `mailto:`, FAQ), 404 « feuille 0 ».

## Composants
`Header` (feuilles en voie basse), `CartoucheFixe`, `Feuille`, `Chantier`, `Services`, `Photo`, `Exemple`, `Footer` + `KywFooter`. Signature : rideau plié (`src/motion/setup.ts`), coupé en reduced motion.

## Limites
- Peu de texte éditorial et une seule vignette à l'ouverture : mal adapté à une entreprise qui vend d'abord par l'image.
- Le nom géant est dimensionné pour un nom court (« Depasse ») ; un nom long demande de revoir `--t-mega`.
- Formulaire sans serveur.

## Données exigées (`src/data/site.ts`)
Nom, responsable et sa qualité, téléphone, adresse, BCE, accès à la profession, zone, horaires, services, au moins une vignette et quelques chantiers photographiés (dimensions dans `dimensions`), `og.jpg`.
