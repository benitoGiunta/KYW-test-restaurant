// Faits du client : data/restaurants/toque-chez-vous/ (donnees.json, dossier.md, site-actuel/). Rien d'inventé.
const NB = ' ';
export const site = {
  nom: 'Toque & Chez Vous',
  titre: 'Toque & Chez Vous · Chef privé à domicile et traiteur premium à Spontin',
  description: 'Un chef dans votre cuisine, des produits locaux et de saison, et un menu pensé pour vous : dîners à domicile, événements privés et professionnels.',
  tel: '+32 471 79 10 14',
  telHref: 'tel:+32471791014',
  mail: 'toquechezvous@hotmail.com',
  devis: 'https://reservationtoquechezvous.fillout.com/t/g3BsZsBBk4us',
  bonMail: 'mailto:toquechezvous@hotmail.com?subject=Demande%20de%20bon%20gourmand',
  adresse: ['13, Chaussée de Dinant', '5530 Spontin'],
  instagram: 'https://www.instagram.com/toque.chezvous/',
  facebook: 'https://www.facebook.com/toquechezvous/',
  salle: 'https://lasallesurdemande.com',
  matos: 'https://matossurdemande.be',
  pdf: {
    fetes: 'https://toquechezvous.com/wp-content/themes/toque-chez-vous/docs/menu-des-fetes.pdf',
    cadeaux: 'https://toquechezvous.com/wp-content/themes/toque-chez-vous/docs/offres-cadeaux.pdf',
    assis: 'https://toquechezvous.com/wp-content/themes/toque-chez-vous/docs/menu-assis.pdf',
    walking: 'https://toquechezvous.com/wp-content/themes/toque-chez-vous/docs/walking-dinner.pdf',
    buffet: 'https://toquechezvous.com/wp-content/themes/toque-chez-vous/docs/buffet.pdf',
  },
  nav: [
    ['Prestations', '#prestations'], ['Menus', '#menus'], ['Carte cadeau', '#cadeaux'], ['La Salle', '#salle'], ['Le chef', '#chef'],
  ] as [string, string][],
  prestations: [
    { t: 'Chef à domicile', p: 'Un menu en plusieurs services, cuisiné et servi chez vous, pour un dîner entre amis ou en famille.', a: 'Réserver mon dîner' },
    { t: 'Entreprises', p: 'Séminaires, soirées d’entreprise, repas d’affaires et lancements, chez vous ou dans La Salle sur Demande.', a: 'Osez l’événement qui sort du lot' },
    { t: 'Événements privés', p: 'Fêtes de famille, anniversaires et mariages : une cuisine soignée pour vos grands moments.', a: 'Organiser mon événement' },
  ],
  formules: [
    { t: 'Menu assis', p: 'Un repas servi à table, de l’entrée au dessert. Pour les dîners élégants et les réceptions.', pdf: 'assis' },
    { t: 'Walking dinner', p: 'Des bouchées et mini-plats servis debout, pour que vos invités circulent et échangent.', pdf: 'walking' },
    { t: 'Buffet', p: 'Un large choix de plats chauds et froids, en libre-service.', pdf: 'buffet' },
  ] as { t: string; p: string; pdf: 'assis' | 'walking' | 'buffet' }[],
  etapes: [
    { t: 'Votre demande', p: 'Vous indiquez la date, le nombre d’invités et l’occasion dans le formulaire de devis.' },
    { t: 'Le menu', p: 'Je vous propose un menu sur mesure et un devis détaillé.' },
    { t: 'Le jour J', p: 'J’arrive avec les produits, je cuisine sur place et je sers à table.' },
    { t: 'Le départ', p: 'Je laisse la cuisine propre. Il ne vous reste qu’à profiter de la soirée.' },
  ],
  salle: [
    ['Capacité', 'Jusqu’à 40' + NB + 'personnes'], ['Équipement', 'Écran, Wi‑Fi, salle modulable'], ['Accès', 'Parking aisé'], ['Lieu', 'Spontin'],
  ] as [string, string][],
};
