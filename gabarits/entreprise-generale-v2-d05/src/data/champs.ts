// Le champ « type de travaux » devient un choix en tuiles : les six services, plus « autre ».
import { parcoursPrincipal, site } from './site';
import { fr } from '../lib/fr';

// Jury final 3 : les choix suivent les six services (salle de bain, toiture, piscine… ne tombent plus dans « Autre »).
const OPTIONS = [...(site.services ?? []).map((s) => s.nom), 'Autre demande'].map((o) => fr(o));
export const champsDevis = () =>
  parcoursPrincipal()?.formulaire?.map((c) => (c.nom === 'type_travaux' ? { ...c, type: 'radio' as const, options: OPTIONS, aide: null } : c)) ?? null;
