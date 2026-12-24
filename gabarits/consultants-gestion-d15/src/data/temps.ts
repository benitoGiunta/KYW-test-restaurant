// d15 : une phrase par temps de la méthode (exemples.json, usage « methode » ; sans durée ni livrable). La
// description des données l'emporte quand elle existe ; un titre absent d'ici reste sans phrase.
import { fr } from '../lib/fr';

export const temps: Record<string, string> = Object.fromEntries(Object.entries({
  'Réflexion': 'Avant toute démarche, on clarifie ce que vous voulez : céder tout ou partie, à qui, à quel moment, et ce que vous en attendez pour vous et pour l’entreprise. Ce cap guide la suite.',
  'Préparation': 'On rassemble ce dont un acquéreur ou un investisseur aura besoin pour se forger une opinion : analyse de l’entreprise, valorisation, documents de présentation.',
  'Mise en œuvre': 'Viennent les contacts, les échanges et les négociations jusqu’aux conventions. Le conseil coordonne avocats, comptables et banques pour que chacun avance au même rythme.',
  'Bouclage (le « closing »)': 'Les conventions se signent. C’est le moment que tout le travail précédent prépare.',
}).map(([k, v]) => [fr(k), fr(v)]));
