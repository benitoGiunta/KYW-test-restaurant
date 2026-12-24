// Contenu : data/avocats/avocat-buy/{donnees.json,dossier.md,site-actuel/textes}. Aucun contenu inventé ni illustratif.
import dims from './dimensions.json';
import pubs from './publications.json';

export interface Matiere { id: string; nom: string; resume: string; situations: string[] }

export const site = {
  cabinet: {
    nom: 'Avocat Julien Buy',
    titre: 'Avocat fiscaliste à Namur',
    barreau: 'Namur',
    bce: '0823.877.319',
    tva: 'BE0823.877.319',
    email: 'j.buy@avocat.be',
    telephone: '+32 81 40 79 40',
    gsm: '+32 497 26 64 83',
    heures: { jours: 'Du lundi au vendredi', heures: '9 h – 18 h', mention: 'Sur rendez-vous.' },
    adresses: [
      { libelle: 'Cabinet principal', rue: 'Rue Henri Lemaître 53', cp: '5000', commune: 'Namur (Salzinnes)', tel: '+32 81 40 79 40' },
      { libelle: 'Cabinet secondaire', rue: 'Rue de l’Escalier 29', cp: '5000', commune: 'Beez (Namur)', tel: '+32 497 26 64 83' },
    ],
    reseaux: { LinkedIn: 'https://www.linkedin.com/in/julien-buy-4796b5186/', Facebook: 'https://www.facebook.com/Avocat.Julien.Buy' },
    blog: 'https://blog.forumforthefuture.be/fr/author/julien-buy/461025',
  },
  avocat: {
    nom: 'Julien Buy',
    photo: 'photos/portrait-julien-buy.webp',
    role: 'Avocat fiscaliste au barreau de Namur, associé du cabinet Walter, à Namur',
    presentation: 'J’entends vous rendre un service personnalisé, être à l’écoute de vos besoins et de vos souhaits et traiter personnellement votre dossier.',
    parcours: [
      { date: '2007', texte: 'Juriste au département « Corporate Tax » d’Ernst & Young à Bruxelles.' },
      { date: '2009', texte: 'Avocat fiscaliste au barreau de Namur.' },
      { date: '2016', texte: 'Master en gestion fiscale (ULB, Solvay), avec grande distinction.' },
      { date: '2018', texte: 'Médiateur de dettes.' },
      { date: '2024', texte: 'Curateur de faillites.' },
    ],
    formation: ['Master en droit (UCL)', 'Master complémentaire en droit économique et fiscal (ULg)', 'Master en gestion fiscale (ULB, Solvay)'],
    enseignement: 'Séminaires et cours en matière fiscale aux Ateliers des FUCaM, à l’O.E.C.C.B.B. et à l’EPHEC. Chaque année, plusieurs articles consacrés à la procédure fiscale.',
  },
  matieres: [
    { id: 'contentieux-fiscal', nom: 'Contentieux fiscal', resume: 'Impôts sur les revenus, TVA, fiscalité communale, etc.', situations: ['Réponse à un avis de rectification', 'Réclamation', 'Conciliation fiscale', 'Recours judiciaire, défense en justice'] },
    { id: 'endettement-fiscal', nom: 'Endettement fiscal', resume: 'Les dettes envers le fisc et leur recouvrement.', situations: ['Surséance indéfinie au recouvrement de l’impôt', 'Règlement administratif de dettes', 'Remise d’amendes et exonération des intérêts de retard'] },
    { id: 'regularisation-fiscale', nom: 'Régularisation fiscale', resume: 'Déclaration libératoire unique et rapatriement de fonds.', situations: ['Déclaration libératoire unique (DLU)', 'Assistance dans le rapatriement de fonds étrangers'] },
    { id: 'planification-patrimoniale', nom: 'Planification patrimoniale', resume: 'Succession et transmission d’entreprise.', situations: ['Programmation successorale', 'Cession d’entreprises'] },
    { id: 'droits-d-auteurs', nom: 'Fiscalité des droits d’auteurs', resume: 'Dossiers de consultance en fiscalité des droits d’auteurs.', situations: [] },
    { id: 'ruling', nom: 'Consultation et ruling', resume: 'Consultation fiscale, avec la demande de décision anticipée.', situations: ['Demande de ruling au Service des décisions anticipées (SDA)'] },
    { id: 'demembrements', nom: 'Démembrements de propriété', resume: 'Usufruit, superficie, emphytéose.', situations: ['Usufruit', 'Superficie', 'Emphytéose'] },
    { id: 'difficultes', nom: 'Entreprises et personnes en difficulté', resume: 'Droit des entreprises et des personnes en difficulté financière.', situations: ['Procédure en réorganisation judiciaire (PRJ)', 'Faillite', 'Médiation de dettes'] },
    { id: 'recouvrement', nom: 'Recouvrement de créances', resume: 'Obtenir le paiement d’une somme due, de la mise en demeure à la citation.', situations: ['Mise en demeure', 'Citation'] },
    { id: 'bail-roulage-actionnaires', nom: 'Bail, roulage, actionnaires', resume: 'D’autres problèmes peuvent aussi être traités par Me Buy.', situations: ['Bail', 'Bail commercial', 'Roulage', 'Conflits entre actionnaires'] },
  ] as Matiere[],
  publications: pubs as { titre: string; date: string }[],
};

export const honoraires = {
  taux: '100 à 150 € HTVA',
  millesime: '2025',
  intro: 'Les honoraires constituent la contrepartie des prestations accomplies dans votre dossier. Dans la majorité des cas, ils sont calculés sur la base d’un tarif horaire.',
  variation: 'En 2025, le taux horaire varie entre 100 € et 150 € HTVA, selon la matière, la complexité du dossier et votre situation financière. Il est majoré si le dossier doit être traité dans l’urgence.',
  forfait: 'Dans certains cas, un forfait peut être négocié ensemble. Pour des questions récurrentes, un abonnement peut être mis en place.',
  frais: 'Les frais (déplacements, frais postaux et téléphoniques, copies du dossier, etc.) et les débours (frais de justice) sont comptés séparément.',
  tva: 'La facture est majorée de la TVA de 21 %.',
  premier: 'La première réunion dure une heure au maximum et coûte 125 € HTVA. Elle sert à examiner votre situation et à vous donner les premiers conseils.',
  convention: 'Si le dossier est ouvert, une convention d’honoraires détaillée vous est envoyée avant toute prestation, pour que vous puissiez valider la mission.',
  provision: 'La facturation se fait par provisions, avec des factures intermédiaires régulières.',
};

export const dimensions: Record<string, { largeur: number; hauteur: number }> = dims;

export const dossier = {
  reference: 'Dossier Buy',
  note_taux: 'Taux horaire publié pour 2025, hors frais. Première réunion : 125 € HTVA.',
  note_tva: 'La TVA s’ajoute : 21 %.',
  secret: 'Ce que vous confiez à un avocat est couvert par le secret professionnel.',
  sommaire: [
    { num: '1', titre: 'Qui tient le dossier', ancre: 's1' },
    { num: '2', titre: 'Matières', ancre: 's2' },
    { num: '3', titre: 'Honoraires', ancre: 's3' },
    { num: '4', titre: 'Situations types', ancre: 's4' },
    { num: '5', titre: 'Premier rendez-vous', ancre: 's5' },
    { num: '6', titre: 'Fiche d’ouverture', ancre: 's6' },
    { num: '7', titre: 'Mentions', ancre: 's7' },
  ],
};

export const description = 'Julien Buy, avocat fiscaliste au barreau de Namur : contentieux fiscal, consultance, honoraires publiés et rendez-vous.';
export const href = (t: string) => `tel:${t.replace(/[^+\d]/g, '')}`;
export const telHref = () => href(site.cabinet.telephone);
export const adresseLigne = (i = 0) => { const a = site.cabinet.adresses[i]; return `${a.rue}, ${a.cp} ${a.commune}`; };
