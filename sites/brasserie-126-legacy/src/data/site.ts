// Données réelles : data/restaurants/brasserie-126/{donnees.json,dossier.md,site-actuel/page.html}.
// Tout ce qui n'est pas prouvé est null ou marqué placeholder.
export const site = {
  nom: 'Brasserie 126',
  baseline: 'Brasserie française et méditerranéenne',
  ville: 'Namur (Jambes)',
  titre: 'Brasserie 126, brasserie française et méditerranéenne à Jambes, Namur',
  description:
    'Viandes grillées, cuisine ouverte et grande terrasse dans une ancienne maison de maître à Jambes (Namur). Réservation par téléphone.',
  adresse: { rue: 'Avenue du Bourgmestre Jean Materne 126', ville: '5100 Namur (Jambes)' },
  carte: 'https://maps.app.goo.gl/LW7Sm94oRTCmVHrY7',
  tel: '+32478607505',
  telAffiche: '0478 60 75 05',
  email: 'brasserie0126@gmail.com',
  facebook: 'https://www.facebook.com/126lugardelgeo',
  // Horaires du site d'origine ; lundi fermé, dimanche midi seulement.
  horaires: [
    { jour: 'Lundi', creneaux: null },
    { jour: 'Mardi', creneaux: ['12:00-14:30', '18:00-20:30'] },
    { jour: 'Mercredi', creneaux: ['12:00-14:30', '18:00-20:30'] },
    { jour: 'Jeudi', creneaux: ['12:00-14:30', '18:00-20:30'] },
    { jour: 'Vendredi', creneaux: ['12:00-14:30', '18:00-20:30'] },
    { jour: 'Samedi', creneaux: ['12:00-14:30', '18:00-20:30'] },
    { jour: 'Dimanche', creneaux: ['12:00-14:30'] },
  ] as { jour: string; creneaux: string[] | null }[],
  nonStop: { de: '14 h 30', a: '18 h 00', sauf: 'grillades et fritures' },
  // Spécialités citées par le site d'origine, sans prix ni plat inventé.
  specialites: [
    { titre: 'Viandes grillées', texte: 'La spécialité de la maison.' },
    { titre: 'Suggestions', texte: 'Elles changent chaque semaine.' },
    { titre: 'Poisson', texte: 'Le vendredi.' },
    { titre: 'Tapas', texte: 'Au chalet, au fond de la terrasse.' },
    { titre: 'Cocktails', texte: 'Au chalet, les soirs d’événement.' },
  ],
  soirees: [
    { titre: 'STUDIO126', texte: 'Le vendredi et le samedi, au chalet au fond de la terrasse.' },
    { titre: 'KARAOKE126', texte: 'Une à deux fois par mois, au même endroit.' },
    { titre: 'Cocktails et tapas', texte: 'Au chalet.' },
  ],
  photos: {
    hero: {
      src: 'photos/charcuterie.jpg', width: 851, height: 315,
      alt: 'Assiette de charcuterie et de roquette, verre de vin rouge, convives à table',
      credit: 'site d’origine (851 × 315 px, à remplacer par une prise de vue plus grande)',
    },
    // Slot sans photo : à fournir par le client.
    terrasse: { alt: 'La grande terrasse privative à l’arrière de la maison de maître', placeholder: true, label: 'Photo de la terrasse à fournir' },
  },
};
