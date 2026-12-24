# d08 « Rack de besoins » · direction artistique

## Concept Card
- Sujet : électricien pour locaux professionnels (bureaux, commerces, showrooms, cabinets, parties communes), Boninne.
- Visiteur : un gérant de PME qui pense en besoins (lumière, réseau, sécurité, entretien).
- Métaphore : le rack 19 pouces ; un besoin = un module à sa hauteur U, étiqueté, prouvé par une photo de chantier.
- Moment mémorable : quatre modules de couleur pleine glissent dans un rack dessiné et s'arrêtent avec un cran (phase 2), puis le module sorti devient le panneau plein écran.
- Verbe de mouvement : insérer.
- Phrase d'ouverture : « Ce qu'il faut à vos locaux ».
- Étalon : kitchenenergysolutions (aplats pleins, un par besoin, sans icône). Composants repris : liste filetée + photo numérotée (havenconstructions), expertises dépliables (sireos).

## Système
- Palette : fond #F2F2EE, encre #121412, vert sapin #1E5A44 (éclairage), ardoise #33546B (réseau), encre (vidéosurveillance), ocre #E0B04A (maintenance), blanc #FFFFFF. Texte doux #4A504B. Sur vert, ardoise, encre : texte blanc ; sur ocre : encre. Une seule couleur par écran dans les panneaux.
- Typographie : Geist (Google, auto-hébergée, 400 et 600), tracking -0.03em sur les titres. Chiffres tabulaires pour U1 à U4.
- Grille : 12 colonnes ; texte colonnes 1 à 5, rack colonnes 7 à 12 ; panneaux : liste 5, média 6.
- Forme : radius 0 ; trait 1px (rails, filets, dessin) ; vis dessinées.
- Imagerie : photos documentaires du client ; vidéosurveillance = dessin au trait (aucune photo chez le client). Aucune texture, aucune icône.
- Rythme : ouverture, 4 panneaux de 100svh, sections blanches courtes.

## Motion (phase 2, fait)
- Insertion (`src/motion/rack.ts`, `src/styles/signature.css`) : chaque module glisse depuis la droite (`--in` 0 → 1, power3.inOut, 0,52 s), recule de 4 px et se cale (`--cran`, 0,07 + 0,11 s), décalage 0,14 s. Modules du premier écran avec l'intro de la page (après la transition), les autres à leur arrivée à l'écran (390 px, racks longs). Sur toutes les pages (même composant `Rack`).
- Le module devient le panneau (accueil) : chaque `[data-panel]` part en `clip-path` de la forme du module (colonne du rack en desktop, bande de 9rem entre gouttières en mobile) et s'ouvre en plein écran au défilement (`--plein`, scrub 0,5, de « top bottom » à « top 12% »).
- Transition de page : un aplat entre par la droite avec son cran, à la couleur du module cliqué (vert pour les boutons devis, encre sinon), puis ressort à gauche ; la nouvelle page montre le rack vide puis l'insertion.
- États : module `--sort` 8 px vers la droite au survol et au focus (3 px à l'appui) ; boutons : l'aplat entre par la droite ; navigation : filet tiré depuis la droite ; liens de panneau : flèche qui avance.
- GSAP n'anime que des variables CSS (aucune transform GSAP sur ces éléments) : les `translate` CSS ne se battent pas avec lui.
- Repos : immobile (décision : un rack ne bouge pas, pas de voyant). Pas de préchargeur.
- Reduced motion : modules en place, panneaux pleins, aucune transition de position ; transition de page en fondu court (moteur).
- 390 px : bouton devis fixe replié tant que l'ouverture (et son bouton) est à l'écran ; menu `<details>` fermé par Échap (focus rendu au résumé), clic dehors, clic sur un lien.

## Wireframes
```
Accueil, ouverture                     Panneau (x4, 100svh, aplat)
+-------------------------------+      +-------------------------------+
| Dyvelec  nav  [Devis entrepr.]|      | U1  Éclairage      |          |
| Ce qu'il faut   |#[U1 |photo]#|      | titre              |  photo   |
| à vos locaux    |#[U2 |photo]#|      | lien ------------> |          |
| chapeau         |#[U3 |dessin]|      | lien ------------> |          |
| [Chiffrer] tél  |#[U4 |photo]#|      | [Chiffrer pour mes |  légende |
+-------------------------------+      +-------------------------------+
Types de locaux                        Maintenance / Garanties
| Bureaux      | [ photo ]      |      | titre | + Visites préventives |
| Commerces    |                |      |       | + Tests               |
| ...          | 1/5  légende   |      | 5 ans | 2 ans | RGIE 1 2 3    |
Devis : U1 locaux, U2 besoin, U3 coordonnées (fieldsets en modules)
Page intérieure : même ouverture (titre à gauche, rack propre à la page à droite).
390 px : titre, rack pleine largeur (photo à gauche, étiquette à droite), sections empilées, bouton devis fixe en bas à droite.
```

## Pages
`/`, `/eclairage/`, `/cablage-wifi/`, `/videosurveillance/`, `/maintenance/`, `/realisations/`, `/devis/`, `/contact/`, `/faq/`, `/garanties/`, `/zone/`, `/conformite-rgie/`, `/services/` (les 15 services, tarifs, méthode bornes, marques : rien de `donnees.json` n'est perdu), `404`.

## Test de généricité
Sans le nom, il reste les chantiers réels (rack, bureau, tableau, parking), la garantie publiée du câblage structuré et le contenu exact du contrat de maintenance. Le rack n'est pas transposable tel quel à un autre métier.
