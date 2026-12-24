// Le champ « type de travaux » devient un choix de matière en tuiles, plus « autre ».
import { parcoursPrincipal } from './site';
import { fr } from '../lib/fr';

const OPTIONS = ['Brique : maison ou annexe', 'Pierre bleue : rénovation ou abords', 'Bois : bardage ou ossature', 'Autre demande'].map((o) => fr(o));
export const champsDevis = () =>
  parcoursPrincipal()?.formulaire?.map((c) => (c.nom === 'type_travaux' ? { ...c, type: 'radio' as const, options: OPTIONS, aide: null } : c)) ?? null;
