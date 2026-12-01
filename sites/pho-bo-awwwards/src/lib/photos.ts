// Photos du client (data/restaurants/pho-bo/photos/), détourées sur transparence : posées sur fond de couleur du système.
// Alt d'après `sujet` de photos/index.json. Non utilisées : 01, 02, 04, 05, 06, 08, 09, 10, 12 (doublons des visuels de catégorie), logos (public/).
import pho from '../assets/photos/pho.webp';
import locLac from '../assets/photos/locLac.webp';
import rolls from '../assets/photos/rolls.webp';
import bobun from '../assets/photos/bobun.webp';
import pateRiz from '../assets/photos/pateRiz.webp';
import thai from '../assets/photos/thai.webp';
import extra from '../assets/photos/extra.webp';
import emporter from '../assets/photos/emporter.webp';
import dimsum from '../assets/photos/dimsum.webp';
import nems from '../assets/photos/nems.webp';
import bobunBoeuf from '../assets/photos/bobunBoeuf.webp';
import { photos as meta } from '../data/site';

const src = { pho, locLac, rolls, bobun, pateRiz, thai, extra, emporter, dimsum, nems, bobunBoeuf };
export const photos = Object.fromEntries(meta.map((m) => [m.cle, { src: src[m.cle], alt: m.alt, credit: m.credit }])) as Record<keyof typeof src, { src: ImageMetadata; alt: string; credit: string }>;
export type CleePhoto = keyof typeof src;
