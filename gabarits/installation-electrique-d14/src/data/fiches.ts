// Détails zoomables des fiches (coordonnées relevées sur les photos, scène 3:4).
import type { Zone } from '../lib/zoom';
import { Z } from './notices';

export const types: Record<string, string> = {
  renovation: 'Rénovation', borne: 'Borne de recharge', photovoltaique: 'Photovoltaïque', domotique: 'Domotique', tertiaire: 'Tertiaire',
};

export const details: Record<string, { label: string; image: string; zone: Zone }[]> = {
  'chateau-annevoie': [{ label: 'La porte d’entrée', image: 'cour-chateau-annevoie', zone: [0.36, 0.4, 0.28, 0.24] }],
  'chapelle-strip-led': [{ label: 'La rosace éclairée', image: 'led-chapelle', zone: [0.28, 0.24, 0.45, 0.34] }],
  'bornes-parking': [{ label: 'Une borne au mur', image: 'bornes-easee-mur-parking', zone: [0.6, 0.32, 0.18, 0.18] }],
  'photovoltaique-toit-plat': [{ label: 'Les modules', image: 'panneaux-toit-plat', zone: [0.2, 0.3, 0.5, 0.45] }],
  'tableau-electrique': [
    { label: 'Différentiel', image: 'tableau-electrique', zone: Z.differentiel },
    { label: 'Borniers', image: 'tableau-electrique', zone: Z.borniers },
  ],
  'tableau-domotique': [{ label: 'Les modules', image: 'tableau-domotique', zone: [0.4, 0.42, 0.4, 0.46] }],
  'rack-informatique': [{ label: 'La baie', image: 'rack-informatique', zone: [0.26, 0.22, 0.42, 0.42] }],
};
