// Photos du client (data/restaurants/de-vous-a-nous/photos/, origine : site actuel). Crédit : « photos : De Vous à Nous ».
// Alt d'après le champ `sujet` de photos/index.json : aucun plat ni aucune personne nommé sans preuve.
import facade from '../assets/photos/01-facade.jpg';
import foieGras from '../assets/photos/02-plat-foie-gras.jpg';
import viande from '../assets/photos/03-plat-viande-legumes.jpg';
import main from '../assets/photos/04-chef-dressage-nb.jpg';
import fruitsRouges from '../assets/photos/05-plat-foie-gras-fruits-rouges.jpg';
import poitrine from '../assets/photos/07-plat-poitrine-legumes.jpg';
import radis from '../assets/photos/08-plat-poitrine-radis.jpg';
import gibier from '../assets/photos/09-plat-gibier-gaufre.jpg';
import dessus from '../assets/photos/10-plat-vue-dessus.jpg';
import fresque from '../assets/photos/11-salle-fresque.jpg';
import tablesFresque from '../assets/photos/12-salle-tables-fresque.jpg';
import parquet from '../assets/photos/13-salle-parquet-murs-sombres.jpg';
import parasols from '../assets/photos/15-terrasse-parasols-olivier.jpg';
import vigne from '../assets/photos/16-terrasse-tables-vigne.jpg';
import fontaine from '../assets/photos/17-terrasse-fontaine.jpg';
import couvert from '../assets/photos/18-couvert-verres.jpg';
import couverture from '../assets/photos/19-menu-couverture.jpg';

export const photos = {
  facade: { src: facade, alt: 'La façade blanche de la villa, toit de tuiles rouges, derrière une haie taillée et une allée gravillonnée.' },
  foieGras: { src: foieGras, alt: 'Assiette dressée : foie gras, sauce à la betterave, légumes et feuilles vertes.' },
  viande: { src: viande, alt: 'Assiette dressée : tranches de viande, carottes, radis et herbes.' },
  main: { src: main, alt: 'En noir et blanc, une main dresse une assiette creuse avec une pince fine.' },
  fruitsRouges: { src: fruitsRouges, alt: 'Assiette dressée : foie gras poêlé, rondelles d’oignon et fruits rouges.' },
  poitrine: { src: poitrine, alt: 'Assiette blanche dressée : une pièce rôtie, des légumes verts et des pousses, jardin flou derrière.' },
  radis: { src: radis, alt: 'Assiette dressée : poitrine rôtie, radis rose, pousses et herbes.' },
  gibier: { src: gibier, alt: 'Assiette dressée : viande rouge, gaufre, chou de Bruxelles et chou rouge.' },
  dessus: { src: dessus, alt: 'Assiette grise tachetée vue du dessus, sur une table en bois.' },
  fresque: { src: fresque, alt: 'La salle : grande fresque florale sur le mur du fond, tables en bois dressées.' },
  tablesFresque: { src: tablesFresque, alt: 'Une table en bois et des fauteuils gris devant la fresque florale.' },
  parquet: { src: parquet, alt: 'La salle : parquet clair, mur sombre en lattes, tables dressées.' },
  parasols: { src: parasols, alt: 'La terrasse pavée sous les parasols, un olivier et des tables dressées.' },
  vigne: { src: vigne, alt: 'La terrasse ombragée : tables en bois sous la vigne.' },
  fontaine: { src: fontaine, alt: 'Un coin de terrasse : une chaise en bois, un bassin de pierre et la vigne.' },
  couvert: { src: couvert, alt: 'Détail d’une table : verres, couverts et serviette bleue.' },
  couverture: { src: couverture, alt: 'La couverture noire du menu, le nom « De Vous à Nous Restaurant » en lettres dorées dans un carré incliné.' },
} as const;
export type CleePhoto = keyof typeof photos;
