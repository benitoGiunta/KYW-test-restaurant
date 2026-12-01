const NB = ' ';
export const site = {
  nom: 'Brasserie Entre Nous',
  tel: '+32 81 22 16 31',
  telHref: 'tel:+3281221631',
  email: 'brasserie.entrenous@outlook.fr',
  adresse: { rue: 'Rue des Carmes 83', ville: '5000 Namur', pays: 'Belgique' },
  carte: 'https://www.google.com/maps/search/?api=1&query=Rue+des+Carmes+83+5000+Namur',
  facebook: 'https://www.facebook.com/Brasserie-Entre-nous-1411828805747762/',
  instagram: 'https://www.instagram.com/brasserie_entre_nous/',
  siteActuel: 'https://brasserieentrenous.metro.rest',
  horaires: [
    { jour: 'Lundi', h: ['09:00', '15:30'] },
    { jour: 'Mardi', h: ['09:00', '15:30'] },
    { jour: 'Mercredi', h: ['09:00', '15:30'] },
    { jour: 'Jeudi', h: ['09:00', '16:30'] },
    { jour: 'Vendredi', h: ['09:00', '21:00'] },
    { jour: 'Samedi', h: ['09:00', '21:00'] },
    { jour: 'Dimanche', h: null },
  ] as { jour: string; h: string[] | null }[],
  services: ['Terrasse', 'Climatisation', 'À emporter', 'Événements privés', 'Coin fumeurs', 'Animaux acceptés'],
  paiements: ['Espèces', 'Sans contact', 'MasterCard', 'VISA', 'Carte de débit', 'Maestro', 'Ticket Restaurant'],
};
/** « 09:00 » devient « 9 h 00 » (forme constante des heures). */
export const heure = (h: string) => { const [a, b] = h.split(':'); return `${parseInt(a, 10)}${NB}h${NB}${b}`; };
