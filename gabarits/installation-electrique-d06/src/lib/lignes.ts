// Construit les lignes de la feuille de tarifs (signature), à partir des données seules.
import { site, feuille, forfaitAssocie, visiteConseil } from '../data/site';
import { u } from './url';

export interface Ligne {
  id: string;
  nom: string;
  compris: string[];
  avant: string;
  montant: string | null; // null : « Sur devis »
  apres: string;
  href: string;
  devis: string;
  photo: string | null;
  legende: string;
  urgence: boolean;
}

export const lignesForfaits = (): Ligne[] =>
  feuille.map((f, i) => {
    const forfait = site.forfaits![i];
    const [montant, ...reste] = forfait.a_partir_de.split(' ');
    return {
      id: f.id, nom: forfait.nom, compris: forfait.inclus, avant: 'à partir de', montant, apres: reste.join(' '),
      href: u(`/services/${f.service}/`), devis: u(`/devis/?travaux=${f.service}`),
      photo: f.photo, legende: f.legende, urgence: f.photo === null,
    };
  });

export const ligneForfait = (id: string) => lignesForfaits().find((l) => l.id === id)!;

export const ligneService = (id: string): Ligne => {
  const i = feuille.findIndex((f) => f.service === id || f.id === forfaitAssocie[id]);
  const s = site.services.find((x) => x.id === id)!;
  const commun = { nom: s.nom, compris: s.inclus, href: u(`/services/${id}/`), devis: u(`/devis/?travaux=${id}`), urgence: id === 'depannage' };
  const image = s.photo ? s.photo.replace(/\.jpg$/, '.webp') : null;
  if (i >= 0) {
    const f = lignesForfaits()[i];
    const directe = feuille[i].service === id;
    return { ...f, ...commun, id, photo: directe ? f.photo : image, legende: directe ? f.legende : legende(image) };
  }
  if (id === visiteConseil.service) {
    return { ...commun, id, avant: visiteConseil.avant, montant: visiteConseil.montant, apres: visiteConseil.apres, photo: image, legende: legende(image) };
  }
  return { ...commun, id, avant: '', montant: null, apres: '', photo: image, legende: legende(image) };
};

/** Sujet réel d'une photo, lu dans les réalisations. */
export function legende(src: string | null): string {
  if (!src) return '';
  const base = src.replace(/\.(webp|jpg)$/, '');
  for (const r of site.realisations) {
    const p = r.photos.find((x) => x.src.replace(/\.(webp|jpg)$/, '') === base);
    if (p) return p.sujet;
  }
  return '';
}
