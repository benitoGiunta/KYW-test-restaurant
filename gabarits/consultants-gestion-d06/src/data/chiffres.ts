// Les cinq chiffres du cabinet, calculés au build depuis donnees.json (jamais saisis à la main).
import { cabinet, expertises, transactions } from './metier';
import { e } from './site';
import { fr } from '../lib/fr';

export interface Chiffre { id: string; valeur: string; court: string; long: string }
const fusacq = cabinet.chiffres?.[0] ?? null;
// Jury final (F3) : le registre compte aussi des rapprochements ; le libellé donne les deux types principaux, comptés.
const nOp = (op: string) => transactions.filter((t) => t.operation === op).length;

export const chiffres: Chiffre[] = [
  cabinet.fondation ? { id: 'fondation', valeur: String(cabinet.fondation), court: fr(`l’année où ${e.nom} a été fondé`), long: fr('Année de fondation du cabinet, à Namur.') } : null,
  cabinet.bureaux ? { id: 'bureaux', valeur: String(cabinet.bureaux.length), court: fr('bureaux, de Namur à Bruxelles'), long: fr('Bureaux en Wallonie et à Bruxelles.') } : null,
  transactions.length ? { id: 'operations', valeur: String(transactions.length), court: fr(`opérations récentes, dont ${nOp('cession')} cessions et ${nOp('acquisition')} acquisitions`), long: fr('Opérations récentes : cessions, acquisitions, levées de fonds, rapprochements et rachat par la direction.') } : null,
  // Revue de collection (F0) : un chiffre, son année et le classement tiers, sans commentaire sur son origine.
  fusacq ? { id: 'fusacq', valeur: fusacq.valeur, court: fr('transactions M&A en 2025 · top 20 du classement FUSACQ'), long: fr('Transactions M&A en 2025 · top 20 du classement FUSACQ.') } : null,
  expertises.length ? { id: 'expertises', valeur: String(expertises.length), court: fr('expertises, de la cession au reporting'), long: fr('Expertises réparties en transactions et conseil financier.') } : null,
].filter((c): c is Chiffre => c !== null);

export const chiffre = (id: string) => chiffres.find((c) => c.id === id) ?? null;
