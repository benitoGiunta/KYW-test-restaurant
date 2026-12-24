# Direction artistique : Le Lodge Wépion (skill website-art-direction)

Date : 23/12/2026. Variante D3. Étape réalisée **avant** Refero.

## 1. Cadrage de la décision

- **Site** : vitrine de 4 pages (accueil, carte, la maison, infos pratiques) pour Le Lodge, brasserie, restaurant et tea-room au bord de la Meuse à Wépion.
- **Public** : clientèle namuroise et de passage qui cherche à réserver, à lire la carte et, aujourd'hui, à savoir **où** retrouver l'équipe (la maison de Wépion est fermée depuis l'incendie du 21/05/2026 ; l'équipe accueille au Wine & More, Erpent, 6 jours sur 7).
- **Décision à prendre** : une direction visuelle unique, tirée d'un objet réel du lieu, qui rende la carte lisible et dise clairement la situation actuelle.
- **Contraintes** : Astro statique, CSS/JS vanilla, photos existantes seulement (aucune banque d'images), pied de page KYW, AA, contenu visible sans JS.
- **Propriétaire de la décision** : l'étape « stop for approval » est remplacée (consigne R&D) par un choix motivé sur des critères écrits (§5).

## 2. Inventaire des preuves et limites

| Preuve | Ce qu'elle apporte (visuel seulement) |
|---|---|
| `photos/01-facade-jour.jpg` | Façade blanche, **baie en demi-lune** à deux meneaux au-dessus d'une véranda à **bandeau d'acier noir** portant l'enseigne « LE LODGE » en capitales évasées blanches ; toit d'ardoise ; tente blanche de terrasse. |
| `photos/08-facade-nuit.jpg` | La même demi-lune **allumée** à l'heure bleue (ciel ≈ #011464, lumière pâle ≈ #F0F2D4), vue depuis la berge. |
| `photos/10-salle-voutee.jpg` | La demi-lune vue **de l'intérieur** : arc noir sur mur clair, tables rondes, suspension circulaire. |
| `photos/03-terrasse-meuse.jpg` | Terrasse sous voile taupe, la Meuse et les rochers en face. |
| `photos/04-dessert-coupelle.jpg` | Coupelle beige sur assiette noire, **biscuit estampillé « LE LODGE »**. |
| `photos/02, 05` | Salles : mobilier gris clair, acier noir des menuiseries, vue sur l'eau. |
| `photos/06, 07, 09, 12, 13` | Plats en portrait, lumière chaude, fond sombre, faible profondeur de champ. |
| `photos/00-logo-blanc.svg` | Logotype « LE LODGE » : capitales glyphiques évasées (famille Optima/Trajan), « LE » en petit, en exposant. |
| `site-actuel/*.png` | Site actuel : crème + serif + zigzag texte/image, cartes blanches flottantes, grille de 8 vignettes carrées. |
| `photos/11-photo-enseigne-beau-rivage.jpg` | **Exclue** (personne devant une autre enseigne). |

**Limites** : pas de photo du lieu provisoire (Wine & More), pas de photo de la carte imprimée, pas de charte connue en dehors du logo. Aucune recherche externe (consigne). Les photos de plats ne sont pas identifiées avec certitude : aucune légende ne nommera un plat.

## 3. Audit de l'existant

**Observations**
- Typographie : serif de titrage fine sur fond crème, corps gris petit ; capitales espacées pour les liens.
- Couleur : crème, blanc, gris-vert du bandeau d'annonce ; le noir n'apparaît qu'en pied de page.
- Composition : trois blocs « carte blanche flottante » en zigzag, puis une grille de vignettes carrées qui recadre toutes les photos au même format (les portraits de plats sont rognés).
- Imagerie : les photos de 2024 sont soignées mais posées en vignettes ; aucune n'est mise en scène ; la façade (le bâtiment le plus reconnaissable) est réduite à une affiche vidéo sous une fenêtre modale.
- Hiérarchie : la carte est un diaporama externe, non lisible sur la page ; l'information « fermé / où nous trouver » n'est qu'un bandeau et une fenêtre modale.
- Lisibilité : corps clair sur crème, contraste faible sur les petits textes.

**Hypothèses de design**
- Le bâtiment (demi-lune, bandeau noir) est l'actif le plus singulier et il est absent du site actuel : le remettre au centre rendrait le site impossible à confondre.
- Le gabarit crème + serif + zigzag fait « restaurant chic générique » ; la vraie palette du lieu est **chaux, acier noir, ardoise et heure bleue**.
- La situation (fermeture, accueil provisoire) doit devenir une information de premier rang, posée comme une enseigne, pas comme une alerte.

## 4. Trois directions (chacune sur un objet réel nommé)

### A. « La demi-lune » — objet : la baie en demi-lune de la façade (`01-facade-jour.jpg`, `08-facade-nuit.jpg`, `10-salle-voutee.jpg`)
- **Concept** : la demi-lune est la fenêtre du Lodge sur la Meuse, visible de la route, de la berge et de la salle. Le site regarde le lieu à travers elle.
- **Système** : cadres photo **à sommet en plein cintre** (arc + deux meneaux en filet noir) pour les photos de support ; héros à fond perdu ; fond chaux #F2F2EE, encre acier #1C1D1F, bande « heure bleue » #0B1A5C pour la nuit et la réservation, lumière pâle #EEF0CF seulement sur le bleu. Titrage glyphique évasé (Marcellus, parent du logotype), texte en grotesque nette (Instrument Sans). Le substitut graphique là où il n'y a pas de photo est **la demi-lune dessinée** (arc + meneaux en SVG).
- **Adéquation** : parle aux habitués (ils reconnaissent la façade), dit « Wépion » sans le dire, et la demi-lune allumée porte naturellement le message « la maison se prépare à rouvrir ».
- **Risques** : l'arche peut devenir un tic décoratif → limitée aux photos de support (jamais sur le texte, jamais sur la carte), 1 à 3 par page.
- **Implications** : masque CSS `border-radius` en plein cintre, filets 2 px ; ratios 2:3 (arche) et 3:2 ; carte en registre typographique pur.

### B. « Le bandeau d'enseigne » — objet : la frise d'acier noir de la véranda portant « LE LODGE » (`01-facade-jour.jpg`)
- **Concept** : le site comme une suite de frises noires horizontales, chacune portant un intitulé en capitales évasées blanches, comme l'enseigne.
- **Système** : fond blanc, bandes noires pleine largeur, capitales partout pour les intitulés, photos en bandes panoramiques 21:9.
- **Adéquation** : forte lisibilité, bonne pour la carte (chaque catégorie = une frise).
- **Risques** : 14 catégories de carte = 14 frises noires : lourd, monotone ; capitales en série (défaut relevé en R&D) ; les plats en portrait se prêtent mal aux bandes 21:9 (recadrage destructeur).
- **Implications** : beaucoup de capitales, photos rognées.

### C. « Le biscuit estampillé » — objet : le biscuit marqué « LE LODGE » posé sur la coupelle (`04-dessert-coupelle.jpg`)
- **Concept** : le tea-room et le fait maison ; l'empreinte du nom comme un tampon.
- **Système** : beige biscuit, terre de la coupelle, noir de l'assiette ; motifs d'estampille ronds.
- **Adéquation** : chaleureuse, mais centrée sur l'après-midi et les desserts alors que le Lodge est d'abord une brasserie.
- **Risques** : glisse vers la palette crème/terre cuite « restaurant chic » (défaut n° 3 de la R&D) ; une seule photo pour porter tout un système ; le tampon rond est un ornement facile à appliquer à n'importe quel salon de thé.
- **Implications** : peu de photos cohérentes avec la palette, carte dans un registre « pâtisserie ».

## 5. Comparaison et choix

Critères écrits (notés de 1 à 3) :

| Critère | A. Demi-lune | B. Bandeau | C. Biscuit |
|---|---|---|---|
| Singularité (inapplicable à un autre restaurant) | 3 : la forme exacte de la baie, vue de trois points | 2 : un bandeau noir reste un motif courant | 2 : objet singulier, mais traitement (tampon) générique |
| Faisabilité avec les photos | 3 : trois photos montrent l'objet ; les portraits de plats entrent dans l'arche 2:3 sans perte | 2 : portraits rognés en 21:9 | 1 : une seule photo porte l'objet |
| Lisibilité de la carte | 3 : carte typographique sur chaux, sans ornement | 2 : lisible mais saturée de bandes noires | 2 : correcte |
| Cohérence avec la situation (fermé / provisoire) | 3 : demi-lune allumée = la maison attend | 2 | 1 |
| **Total** | **12** | 8 | 6 |

**Recommandation (séparée des observations)** : A, « La demi-lune », en reprenant **un seul** trait de B : la barre de navigation est une frise d'acier noir portant le logotype blanc, comme le bandeau de la véranda.

**Directions rejetées**
- B « Le bandeau d'enseigne » : 14 frises pour la carte, capitales en série, recadrage destructeur des plats en portrait ; seul le bandeau de navigation est repris.
- C « Le biscuit estampillé » : une seule photo pour tout le système, pente vers la palette crème/terre « restaurant chic », centré sur le tea-room au détriment de la brasserie.

**Preuves manquantes** : aucune photo du lieu provisoire (le bloc « aujourd'hui » utilisera le substitut graphique), pas de vraie carte imprimée (la carte sera composée typographiquement).

## 6. Principes d'implémentation (repris en tête du DESIGN.md)

- **Typographie** : Marcellus (glyphique évasé, parent du logotype) pour les titres en casse mixte, jamais en italique, jamais de mot isolé changé de style ; Instrument Sans pour tout le reste, chiffres tabulaires pour les prix. Capitales réservées au logotype.
- **Couleur** : chaux #F2F2EE (fond), acier #1C1D1F (texte, filets, cadres), ardoise #4A4C50 (texte secondaire), heure bleue #0B1A5C (une bande de nuit par page au plus + bouton Réserver), lumière #EEF0CF uniquement sur l'heure bleue. Pas de crème, pas de terre cuite.
- **Espacement** : rythme vertical ample entre sections (grandes respirations comme la façade), serré dans la carte (registre de prix compact).
- **Imagerie** : un héros par page à fond perdu ou cadré ; photos de support dans l'**arche à deux meneaux** ou en 3:2 ; demi-lune dessinée comme substitut.
- **Hiérarchie** : 1) où et comment réserver aujourd'hui, 2) la carte, 3) la maison. La situation est posée comme une enseigne (frise), jamais comme une alerte rouge.
