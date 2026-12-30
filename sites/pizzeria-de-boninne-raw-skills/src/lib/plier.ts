// Repli d'un texte pour la recherche : minuscules, sans accents, « œ » lu « oe ».
export const plier = (s: string): string =>
  s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/æ/g, 'ae');
