// Photo du client (data/restaurants/brasserie-126/photos/). Crédit : « photos : Brasserie 126 ».
// 851 x 315 px : servie en petit format seulement (jamais agrandie). Alt d'après le champ `sujet` de photos/index.json.
import charcuterie from '../assets/photos/01-plat-charcuterie-verre-vin.jpg';

export const photos = {
  charcuterie: { src: charcuterie, alt: 'Une assiette de charcuterie et de roquette, un verre de vin rouge, des convives attablés.' },
} as const;
export type CleePhoto = keyof typeof photos;
