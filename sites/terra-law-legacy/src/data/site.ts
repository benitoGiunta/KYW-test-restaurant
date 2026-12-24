// Tout vient de donnees.json (copie de data/avocats/terra-law) ; rien n'est ajouté.
import donnees from './donnees.json';

const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const u = (p = '') => BASE + p.replace(/^\//, '');

const nb = (t: string) => t.replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
export const cabinet = 'Terra Law';
export const adresse = { rue: 'Rue Jean-Baptiste Brabant 56', ville: '5000 Namur' };
export const itineraire = 'https://www.google.com/maps/dir/?api=1&destination=Rue+Jean-Baptiste+Brabant+56%2C+5000+Namur';
export const barreau = 'barreau de Namur-Dinant';
export const nl = 'https://www.terra.law/nl/';

export const id = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Biographies reprises des fiches du cabinet ; phrases datées ou non prouvées retirées (voir DESIGN.md).
const bios: Record<string, string[]> = {
  'julien-bouillard': [
    'Avocat depuis 2008, Julien Bouillard est actif principalement en droit de l’urbanisme et de l’environnement (recours administratif, Conseil d’État, infractions), en droit immobilier et en droit des biens (notamment le contentieux locatif et les conflits de voisinage et de servitude).',
    'Il assiste ses clients dans la rédaction des actes liés à ces matières, dans les négociations et devant les cours et tribunaux. Il a été trésorier de la Conférence du Jeune Barreau de Namur de 2009 à 2011.',
  ],
  'gautier-beaujean': [
    'Depuis 2007, Gautier Beaujean exerce au barreau de Namur, où il assiste ses clients en droit public et immobilier au sens large (urbanisme, marchés publics, environnement, droit des biens).',
    'Il a commencé sa carrière aux Pays-Bas au service juridique de la Province du Limbourg, avant de rejoindre le barreau de Bruxelles. Il contribue à la rédaction de publications.',
  ],
  'sophie-baudoin': [
    'Sophie Baudoin traite de dossiers en matière d’urbanisme, de droit administratif, de droit de la construction et de marchés publics, mais aussi en matières civiles telles que l’immobilier et le droit des biens.',
  ],
  'loic-anciaux-de-faveaux': [
    'Loïc Anciaux de Faveaux est avocat depuis le 1er octobre 2000. Il pratique le droit des assurances et de la circulation routière au sens large (défense devant le tribunal de police, indemnisation du dommage consécutif à un accident), ainsi que le droit social et le droit des étrangers.',
  ],
  'lucas-conroux': [
    'Lucas Conroux collabore avec Me Julien Bouillard et Me Gautier Beaujean. Il pratique principalement le droit de l’urbanisme et de l’environnement.',
  ],
  'nelson-gattucci': [
    'Nelson Gattucci collabore avec Me Julien Bouillard et Me Gautier Beaujean. Il pratique principalement le droit de l’urbanisme et le droit administratif.',
  ],
  'chloe-playoust': [
    'Chloé Playoust collabore avec Me Sophie Baudoin et Me Gautier Beaujean. Elle intervient principalement en matière de droit des subsides et de marchés publics.',
  ],
  'louise-kramski': [
    'Louise Kramski collabore avec Me Julien Bouillard et Me Sophie Baudoin. Elle développe une pratique orientée vers le droit de l’urbanisme, le droit immobilier et le droit des biens.',
  ],
};
// Ordre de la page Contact du cabinet.
const ordre = ['julien-bouillard', 'gautier-beaujean', 'sophie-baudoin', 'loic-anciaux-de-faveaux', 'lucas-conroux', 'nelson-gattucci', 'chloe-playoust', 'louise-kramski'];

export const avocats = donnees.avocats
  .map((a) => {
    const slug = id(`${a.prenom} ${a.nom}`);
    return {
      ...a,
      slug,
      complet: `${a.prenom} ${a.nom}`,
      photo: slug === 'loic-anciaux-de-faveaux' ? 'loic-anciaux' : slug,
      bio: bios[slug] ?? [],
      tel: a.telephone ? { txt: a.telephone, href: `tel:+32${a.telephone.replace(/\D/g, '').slice(1)}` } : null,
    };
  })
  .sort((a, b) => ordre.indexOf(a.slug) - ordre.indexOf(b.slug));

export const associes = avocats.filter((a) => a.titre.includes('associé'));

// Les matières de la page Matières du cabinet (celles du seul avocat groupé restent sur sa fiche).
const propres = ['Circulation routière', 'Droit social', 'Droit des étrangers'];
export const matieres = donnees.matieres
  .filter((m) => !propres.includes(m.nom))
  .map((m) => ({
    nom: m.nom,
    ancre: id(m.nom),
    situations: m.situations.map(nb),
    avocats: m.avocats.map((n) => avocats.find((a) => a.complet === n)!).filter(Boolean),
  }));

// Libellé composé dont la source ne prouve qu'une partie pour cette personne (déontologie § 3).
export const partiel: Record<string, Record<string, string>> = {
  'droit-administratif-et-communal': { 'Sophie Baudoin': 'Droit administratif' },
};

// Deux billets portent le même titre sur le site du cabinet : un seul est listé.
export const actualites = donnees.publications
  .filter((p) => !p.url.endsWith('-2019-2/'))
  .map((p) => ({ ...p, titre: nb(p.titre.replace(/(\S)\?$/, '$1 ?').replace(/CoDT:/, 'CoDT\u00a0:').replace(/d([’'])Etat/, 'd$1État')) }));
export const dateFr = (d: string) =>
  new Intl.DateTimeFormat('fr-BE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(`${d}T12:00:00Z`)).replace(/^1 /, '1er ');

export const aideJuridique = avocats.filter((a) => a.aide_juridique_annuaire);
