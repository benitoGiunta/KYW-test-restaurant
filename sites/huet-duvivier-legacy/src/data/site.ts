// Faits : data/avocats/huet-duvivier/donnees.json et site-actuel/ (25/12/2026). Aucun contenu inventé.
export const u = (p = '') => import.meta.env.BASE_URL.replace(/\/?$/, '/') + p.replace(/^\//, '');
export const nom = 'Avocats Huet-Duvivier';
export const tels = [
  { txt: '081\u00a073\u00a079\u00a040', href: 'tel:+3281737940' },
  { txt: '0472\u00a060\u00a029\u00a066', href: 'tel:+32472602966' },
];
export const mailBoth = 'mailto:n.duvivier@avocatshd.be,h.huet@avocatshd.be';
export const mailRdv = mailBoth + '?subject=Demande%20de%20rendez-vous';
export const adresse = { lieu: 'Les Avresses', rue: 'Rue Jean-Baptiste Brabant\u00a024, boîte\u00a08', ville: '5000 Namur' };
export const carte = 'https://maps.app.goo.gl/XZmXQ11zepL3fRiN8';
export const permanences = [
  { jours: 'Du lundi au mercredi', heures: 'de 14\u00a0h\u00a030 à 17\u00a0h' },
  { jours: 'Le jeudi et le vendredi', heures: 'de 14\u00a0h\u00a030 à 16\u00a0h' },
];
export const nav = [
  ['domaines', 'Matières'], ['histoire', 'Histoire'], ['equipe', 'Équipe'], ['honoraires', 'Honoraires'], ['contact', 'Contact'],
];
export const matieres = [
  ['Circulation routière', 'Infractions, accidents, permis, assurances et conséquences civiles ou pénales.'],
  ['Préjudice corporel', 'Évaluation du dommage, expertises, négociation et indemnisation des victimes.'],
  ['Responsabilité civile', 'Responsabilité, assurances et litiges liés au dommage.'],
  ['Responsabilité médicale', 'Accompagnement dans les dossiers de responsabilité médicale.'],
  ['Famille et patrimoine', 'Droit de la famille, contrats, bail, biens et conflits civils du quotidien.'],
];
export const serments = [
  { an: '1967', nom: 'Me JP Huet †', role: 'Docteur en droit, fondateur du cabinet.' },
  { an: '1998', nom: 'Me Nathalie Duvivier', role: 'Licenciée en droit, administrateur de la société.' },
  { an: '2024', nom: 'Me Hélène Huet', role: 'Titulaire d’un master en droit, collaboratrice.' },
];
