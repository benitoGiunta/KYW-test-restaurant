import chou from '../assets/photos/chou-rouge.jpg';
import trancheuse from '../assets/photos/trancheuse.jpg';
import comptoir from '../assets/photos/comptoir.jpg';
import patates from '../assets/photos/patates.jpg';
import equipe from '../assets/photos/equipe.jpg';
import facade from '../assets/photos/facade.jpg';
import couteaux from '../assets/photos/couteaux.jpg';
import poire from '../assets/photos/poire.jpg';
import duo from '../assets/photos/duo.jpg';
import portrait from '../assets/photos/portrait.jpg';
import cuisine from '../assets/photos/cuisine.jpg';
import ardoise from '../assets/photos/ardoise.jpg';
import tuileL from '../assets/photos/tuile-l.png';
import tuileO from '../assets/photos/tuile-o.png';
import tuileC from '../assets/photos/tuile-c.png';
import tuileFleur from '../assets/photos/tuile-fleur.png';

export const credit = 'Photos : Loco';
export const photos = {
  chou: { src: chou, alt: 'Chou rouge en préparation sur un plan de travail carrelé' },
  trancheuse: { src: trancheuse, alt: 'Trancheuse à pain et bacs de garnitures dans la cuisine' },
  comptoir: { src: comptoir, alt: 'Le comptoir, ses lampes chauffantes et ses boiseries' },
  patates: { src: patates, alt: 'Bacs de patates douces et de poires épluchées' },
  equipe: { src: equipe, alt: 'Trois personnes au travail dans la cuisine' },
  facade: { src: facade, alt: 'L’intérieur du lunch vu depuis la vitrine, comptoir et boiseries' },
  couteaux: { src: couteaux, alt: 'Couteaux aux poignées vertes et roses accrochés au mur de la cuisine' },
  poire: { src: poire, alt: 'Des mains épluchent une poire au-dessus de l’évier' },
  duo: { src: duo, alt: 'Deux cuisiniers au travail' },
  portrait: { src: portrait, alt: 'Un cuisinier en tablier devant une écumoire' },
  cuisine: { src: cuisine, alt: 'La cuisine en plan large, deux cuisiniers à leur poste' },
  ardoise: { src: ardoise, alt: 'Ardoise « Suggestions de saison » sur un mur carrelé' },
  tuileL: { src: tuileL, alt: 'Lettre L verte sur fond rose' },
  tuileO: { src: tuileO, alt: 'Lettre O orange sur fond vert' },
  tuileC: { src: tuileC, alt: 'Lettre C en rayons roses sur fond brique' },
  tuileFleur: { src: tuileFleur, alt: 'Motif de fleur bleue sur fond jaune' },
} as const;
export type CleePhoto = keyof typeof photos;
