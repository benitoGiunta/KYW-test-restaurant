// Horaires réels (site officiel), partagés par les pages et par le pilote client (aucun autre import côté client).
export type Service = { id: 'midi' | 'soir'; label: string; ouvre: [number, number]; ferme: [number, number]; texte: string };
export const services: Service[] = [
  { id: 'midi', label: 'Midi', ouvre: [11, 30], ferme: [14, 0], texte: '11\u00a0h\u00a030 à 14\u00a0h' },
  { id: 'soir', label: 'Soir', ouvre: [18, 0], ferme: [22, 0], texte: '18\u00a0h à 22\u00a0h' },
];
// 0 = dimanche … 6 = samedi (Date.getDay). Le mardi (2) est fermé.
export const jourFerme = 2;
