// Les bureaux dans l'ordre de la ligne (schéma : ni carte ni distance). Numéro affiché seulement s'il est propre.
import { cabinet } from './metier';
import { e } from './site';
import { telHref } from '../lib/fr';

const ORDRE = ['Namur', 'Marche-en-Famenne', 'Gosselies', 'Herstal', 'Kain', 'Louvain-la-Neuve', 'Watermael-Boitsfort'];
const communeDe = (localite: string) => localite.replace(/^\d{4}\s+/, '');
const rang = (c: string) => { const i = ORDRE.indexOf(c); return i === -1 ? ORDRE.length : i; };

export const bureaux = (cabinet.bureaux ?? [])
  .map((b) => {
    const commune = communeDe(b.localite);
    const propre = b.telephone && (commune === e.adresse?.commune || telHref(b.telephone) !== telHref(e.telephone ?? ''));
    const region = b.nom && b.nom !== commune ? b.nom : null; // « Liège » pour Herstal, « Bruxelles » pour Watermael-Boitsfort
    return { commune, region, rue: b.rue, localite: b.localite, tel: propre ? { href: telHref(b.telephone!), texte: b.telephone! } : null };
  })
  .sort((a, b) => rang(a.commune) - rang(b.commune));

const MOTS = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze'];
export const enMots = (n: number) => MOTS[n] ?? String(n);
export const autresBureaux = bureaux.length - 1;
