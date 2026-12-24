export const cabinet = {
  nom: 'Englebert', structure: 'SRL ENGLEBERT VLF', bce: '0836.707.647', tva: 'BE 0836.707.647',
  rue: 'Rempart de la Vierge 2', etage: '6e étage, bte 7', ville: '5000 Namur',
  geo: { lat: 50.4669256, lon: 4.8583501 },
  tel: '+32476972864', telAffiche: '+32 476 97 28 64',
  fixe: '+3281230243', fixeAffiche: '+32 81 23 02 43',
  email: 'je@englebert.legal',
  linkedin: 'https://www.linkedin.com/in/jacques-englebert/',
  source: 'https://www.englebert.info',
  conditions: 'https://v3.globalcube.net/clients/englebert/content/medias/downloads/conditions_generales_d_intervention_du_cabinet.pdf',
  charte: 'https://v3.globalcube.net/clients/englebert/content/medias/downloads/charte-rgpd-englebert.pdf',
  cv: 'https://v3.globalcube.net/clients/englebert/content/medias/downloads/curriculum_vitae_je_2020_06.pdf',
};
export const matieres = [
  { route: 'droit-de-l-information', nom: 'Liberté d’expression et droit de l’information', phrase: 'Le droit de l’expression libre est en pleine mutation, soumis à des forces contradictoires.', sujets: ['Liberté d’expression', 'Liberté de la presse', 'Réseaux sociaux', 'Censure', 'Délit de presse', 'Secret des sources', 'Liberté de l’information', 'Droit des médias', 'Calomnie', 'Blasphème', 'Apologie du terrorisme', 'Harcèlement en ligne', 'Chiens de garde de la démocratie'] },
  { route: 'droits-auteurs', nom: 'Droit de la création', phrase: 'Droits d’auteur et droits voisins. L’œuvre au centre, avec son auteur et son interprète.', sujets: ['Droit d’auteur', 'Droits voisins'] },
  { route: 'droit-procedure-civile', nom: 'Droit de la procédure civile', phrase: 'La procédure n’est jamais une fin en soi : elle sert les causes soumises aux cours et tribunaux.', sujets: ['Procédure civile', 'Exécution'] },
];
export const nav = [
  { route: '', nom: 'Matières', href: '#matieres' },
  { route: 'le-cabinet', nom: 'Le cabinet' },
  { route: 'notre-doctrine', nom: 'Doctrine' },
  { route: 'nos-opinions', nom: 'Opinions' },
  { route: 'colloques', nom: 'Actualité' },
  { route: 'honoraires', nom: 'Honoraires' },
  { route: 'contact', nom: 'Contact' },
];
export const doctrine = [
  ['2025-05-09', 'Le délit de presse, la compétence du jury d’assises et la tentation d’y échapper', 'Note d’observations, Revue critique de jurisprudence belge'],
  ['2025-05-01', 'Liberté d’expression : chronique de jurisprudence de la Cour européenne des droits de l’homme', 'Auteurs & Media'],
  ['2022-12-21', 'Liberté d’expression : contours et sanction en cas d’abus', 'Le Pli juridique, n° 62'],
  ['2022-12-20', 'La régulation des contenus haineux sur les réseaux sociaux', 'Ouvrage dirigé par Jacques Englebert, Anthémis, 2022'],
  ['2022-12-15', 'La course folle de la désinformation', 'Espace de liberté, Centre d’Action Laïque'],
];
export const opinions = [
  ['2026-03-23', 'Blasphème, liberté d’expression, censure : retour sur l’affaire qui secoue le centre culturel d’Havelange', 'Revue de presse'],
  ['2023-09-18', 'Interview de Jacques Englebert pour l’émission Tutti Crescendo', 'Idées'],
  ['2021-10-27', 'Cash sur Table, émission d’Alessandra d’Angelo sur Arabel', 'Revue de presse'],
  ['2021-10-26', '« Qui a tué Mamie ? », procès fictif au Festival des libertés', 'Idées'],
  ['2021-10-13', 'La liberté d’expression, les réseaux sociaux et la poursuite du délit de presse devant la cour d’assises', 'Débat sur LN24'],
];
export const actualite = [
  ['2025-06-23', 'Quand le syndicat séquestrait les patrons', 'Conférence et débat, Ixelles'],
  ['2022-12-20', 'Académie des droits humains 2024, Amnesty International', 'Formation'],
  ['2022-12-09', 'Le droit du procès civil : les procédures accélérées et les actions collectives', 'Colloque à l’ULB, direction scientifique avec Xavier Taton'],
  ['2022-05-12', 'La définition, le contrôle et l’application de la politique criminelle', 'Colloque LDH et ASM'],
];
export const dateFr = (iso: string) => new Date(iso + 'T12:00:00').toLocaleDateString('fr-BE', { day: 'numeric', month: 'long', year: 'numeric' }).replace(/^1 /, '1er ');
export const lien = (route: string) => import.meta.env.BASE_URL.replace(/\/?$/, '/') + (route ? route + '/' : '');
export const photo = (f: string) => import.meta.env.BASE_URL.replace(/\/?$/, '/') + 'photos/' + f;
