# DESIGN — Brasserie François, variante portfolio (gabarit « Ardoise »)

Passe construction-1 (phase 1 sur 3) : concept, contenu, pages statiques, build. Pas d'animation ajoutée, pas de QA navigateur.

## Choix du gabarit

Matrice sur 5 (positionnement, ambiance, richesse du contenu, type de carte, réservation, signature), établie sur les
FICHE.md. Les autres gabarits (affiche, braise, forno, encre, quatre-mains, verger, nocturne, guinguette, collage,
comptoir) ne correspondent pas à une brasserie classique de place.

| Gabarit | Posit. | Ambiance | Contenu | Carte | Résa | Signature | Total /30 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **ardoise** | 5 | 4 | 4 | 5 | 5 | 4 | **27** |
| journee | 4 | 3 | 3 | 3 | 4 | 3 | 20 |
| maree | 3 | 3 | 3 | 4 | 4 | 2 | 19 |
| velours | 2 | 4 | 2 | 1 | 4 | 4 | 17 |
| cahier | 2 | 2 | 3 | 3 | 3 | 3 | 16 |

Décision : **ardoise**. La carte (11 rubriques, 56 lignes) est la première chose que l'on veut lire dans une brasserie de
place ouverte midi et soir ; la FICHE cite « brasseries classiques à carte longue ». Ardoise a déjà servi à trois
restaurants (le-royal, partage, le-felicien) : on se démarque par la palette (noir charbon, ivoire, or du logo) et par la
structure (onglets Carte / Boissons au lieu de Midi / Soir, brunch et salle de réceptions). Journée (inutilisé) était le
second choix, mais son cadran à six moments suppose des services que le dossier ne prouve pas.
`gabarits/UTILISATION.md` n'a pas été modifié (consigne : ne pas toucher à gabarits/) : à ajouter par la session mère.

## Concept

L'ardoise de la brasserie : le nom en deux lignes, une ligne de la carte qui s'efface et se réécrit (« À l'ardoise »),
la carte en lignes plat / prix tabulaires, photos d'assiettes seulement au survol. Le décor parisien est évoqué par
le noir et l'or, pas par des ornements.

## Art direction

- Tokens : fond `#1c1a18`, ivoire `#f5f0e6`, accent or `#d4af5a` (or du logo BF), fond clair `#f1ebdd` pour salle et réservation. Le bordeaux du widget Zenchef n'est pas utilisé en phase 1.
- Typo : Cabinet Grotesk 800 (titres en capitales) et Schibsted Grotesk (texte), inchangées ; `--t-mega` réduit en mobile pour « BRASSERIE » (9 lettres).
- Photos : 8 assiettes du site actuel en aperçus 4:5 (560 x 700, recadrage centré) et en pleine taille ; salle de réceptions et terrasse (900 x 360, panoramiques) ; logo WebP ; OG = table dressée 1200 x 630 ; favicon SVG monogramme BF.

## Sections

- Conservées : accueil (ardoise, onglets, ligne à l'ardoise, horaires, accès), carte, réservation, 404, barre d'état, barre basse.
- Remplacées : « formules » devient **Brunch et réceptions** (`/brunch/`, trois tarifs du brunch, salle classée de l'étage) ; « suggestion du jour » devient **À l'ardoise** (7 lignes réelles de la carte, aucune suggestion quotidienne inventée) ; onglets Midi / Soir devenus **Carte / Boissons** (la carte est la même midi et soir).
- Retirées : équipe, avis cités (rien de prouvé), bon cadeau, privatisation du samedi ; le formulaire passe de 6 à 15 couverts.
- « La maison » : texte du dossier sans fondateur ni date ; section « Repères » (Petit Futé 4,5/5 sur 26 avis, Google 4,2/5 via Sluurpy, marqués à confirmer, aucune citation).
- « La salle » : salle de réceptions, terrasse (trois cabanons chauffés), photos de table et de cuisine.

## Adéquation estimée : 82 %

1. La carte réelle complète est lisible d'un coup d'œil, avec aperçus photo sur cinq lignes.
2. Noir, or et ivoire reprennent l'identité observée (logo doré, charbon).
3. Brunch, réceptions et terrasse ont leur page ; réservation Zenchef et téléphone partout.

Limiteraient encore : aucune photo de la salle principale ni de façade (le décor parisien n'est pas montré), pas
d'histoire ni d'équipe prouvées, carte des vins non transcrite, 8 photos seulement pour l'aperçu.

## Passe construction-2 (phase 2 sur 3) : motion, états, mobile

Le système de motion du gabarit Ardoise (loader à trait, rideau de page, lignes qui s'écrivent, ligne « À l'ardoise »
effacée puis réécrite, aperçu photo au pointeur, prix écrits, mots géants, barre d'état) est conservé tel quel et
vérifié avec le contenu de la brasserie. Ajouts et corrections :

- Mobile : l'en-tête débordait à 390 px (scrollWidth 409) ; « Réserver » quitte l'en-tête mobile (il reste dans la barre
  basse fixe), le nom de la brasserie et deux liens tiennent.
- Ligne « À l'ardoise » : flèches gauche / droite du clavier dans le bloc, balayage horizontal au doigt ; mouvement réduit
  inchangé (changement sans animation).
- Prix écrits : le prix garde un `aria-label` complet, les caractères animés passent en `aria-hidden`.
- Onglets Carte / Boissons : le trait doré est reposé quand les polices sont chargées.
- Réservation : zone d'état `role="status"` (nouvel onglet ouvert, ou navigateur qui l'a bloqué), champs invalides
  signalés (`:user-invalid`), survol et focus de `select`.
- Lignes à aperçu photo : `role="group"` sur le bloc focalisable étiqueté.
- Reduced motion : aucune révélation cachée (contrôle sur 6 pages), barre d'état statique, aperçu photo désactivé.
