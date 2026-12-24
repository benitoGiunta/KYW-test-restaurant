// Les cinq chiffres du cabinet, calculés au build depuis donnees.json (jamais saisis à la main).
import { cabinet, expertises, transactions } from './metier';
import { e } from './site';
import { fr } from '../lib/fr';

export interface Chiffre { id: string; valeur: string; court: string; long: string }
const fusacq = cabinet.chiffres?.[0] ?? null;

export const chiffres: Chiffre[] = [
  cabinet.fondation ? { id: 'fondation', valeur: String(cabinet.fondation), court: fr(`l’année où ${e.nom} a été fondé`), long: fr('Année de fondation du cabinet, à Namur.') } : null,
  cabinet.bureaux ? { id: 'bureaux', valeur: String(cabinet.bureaux.length), court: fr('bureaux, de Namur à Bruxelles'), long: fr('Bureaux en Wallonie et à Bruxelles.') } : null,
  transactions.length ? { id: 'operations', valeur: String(transactions.length), court: fr('opérations publiées au registre'), long: fr('Opérations publiées : cessions, acquisitions, levées de fonds et rapprochements.') } : null,
  // Libellé complet obligatoire, dans les deux états.
  fusacq ? { id: 'fusacq', valeur: fusacq.valeur, court: fr(`${fusacq.libelle}, chiffre déclaré par le cabinet`), long: fr(`${fusacq.libelle}, chiffre déclaré par le cabinet`) } : null,
  expertises.length ? { id: 'expertises', valeur: String(expertises.length), court: fr('expertises, de la cession au reporting'), long: fr('Expertises réparties en transactions et conseil financier.') } : null,
].filter((c): c is Chiffre => c !== null);

export const chiffre = (id: string) => chiffres.find((c) => c.id === id) ?? null;
