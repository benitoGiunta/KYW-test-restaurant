// Données de la Brasserie 126 (data/restaurants/brasserie-126/donnees.json + dossier.md, 18/12/2026).
// HYPOTHÈSES (voir RAPPORT.md) :
//  - Statut d'activité à confirmer (faillite de la SRL ouverte le 06/03/2026, site client toujours en ligne) : seule la réserve « illustratif, activité à confirmer » figure dans le hero ; l'arbitrage (publier ou non) revient à la session mère.
//  - La carte n'est pas publiée : les plats sont illustratifs (`placeholder: true`) ; seuls les noms cités par des offres ou avis tiers
//    (planche apéritive, fondue savoyarde, raclette, tapas, cocktails) ont un ancrage (`cite: true`). Tous les prix sont illustratifs.
//  - Une seule photo du client (851 x 315 px) : jamais agrandie ; le reste est composé en typographie.
//  - Del et Geo : prénoms seuls (rapprochement avec les administrateurs de la BCE non confirmé).
export const nb = '\u00a0';
const hm = (t: string) => { const [h, m] = t.split(':'); return m === '00' ? `${+h}${nb}h` : `${+h}${nb}h${nb}${m}`; };
export const plage = (a: string, b: string) => `${hm(a)} à ${hm(b)}`;

export const site = {
  nom: 'Brasserie 126',
  baseline: 'Brasserie française et méditerranéenne',
  description: 'Brasserie française et méditerranéenne à Jambes (Namur) : viandes grillées, cuisine ouverte, grande terrasse privative à l’arrière de la maison de maître.',
  typeCuisine: 'Brasserie française et méditerranéenne, viandes grillées',
  adresse: { rue: 'Avenue du Bourgmestre Jean Materne', numero: '126', cp: '5100', commune: 'Namur (Jambes)', localite: 'Namur', pays: 'BE' },
  telephone: '+32478607505',
  telephoneAffiche: `+32${nb}478${nb}60${nb}75${nb}05`,
  email: 'brasserie0126@gmail.com',
  reservationUrl: null as string | null, // aucun module en ligne : téléphone et e-mail
  plan: 'https://maps.app.goo.gl/LW7Sm94oRTCmVHrY7',
  reseaux: [{ nom: 'Facebook', url: 'https://www.facebook.com/126lugardelgeo' }],
  credit: 'photos : Brasserie 126',
} as const;

export type Creneau = { debut: string; fin: string };
const midi: Creneau = { debut: '12:00', fin: '14:30' };
const soir: Creneau = { debut: '18:00', fin: '20:30' };
export const semaine: { jour: string; court: string; schema: string; ouvert: boolean; midi?: Creneau; soir?: Creneau }[] = [
  { jour: 'Lundi', court: 'Lun', schema: 'Monday', ouvert: false },
  { jour: 'Mardi', court: 'Mar', schema: 'Tuesday', ouvert: true, midi, soir },
  { jour: 'Mercredi', court: 'Mer', schema: 'Wednesday', ouvert: true, midi, soir },
  { jour: 'Jeudi', court: 'Jeu', schema: 'Thursday', ouvert: true, midi, soir },
  { jour: 'Vendredi', court: 'Ven', schema: 'Friday', ouvert: true, midi, soir },
  { jour: 'Samedi', court: 'Sam', schema: 'Saturday', ouvert: true, midi, soir },
  { jour: 'Dimanche', court: 'Dim', schema: 'Sunday', ouvert: true, midi },
];
export const horairesSchema = [
  { dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: midi.debut, closes: midi.fin },
  { dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: soir.debut, closes: soir.fin },
];

/** Les pièces de la maison, de la rue au fond du jardin. Faits : donnees.json (histoire, valeurs, specialites) et dossier.md. */
export const pieces = [
  { id: 'salle', nom: 'La salle', repere: 'Midi et soir', texte: 'Une ancienne maison de maître, rénovée par leurs soins. Une brasserie familiale, à Jambes.' },
  { id: 'cuisine', nom: 'La cuisine ouverte', repere: 'À vue', texte: 'La cuisine est ouverte : les curieux peuvent regarder. Viandes grillées, suggestions qui changent chaque semaine, poisson le vendredi.' },
  { id: 'terrasse', nom: 'La terrasse', repere: 'À l’arrière', texte: 'Une grande terrasse privative derrière la maison, d’un calme rare.' },
  { id: 'chalet', nom: 'Le chalet', repere: 'Au fond', texte: 'Tout au fond de la terrasse : STUDIO126 le vendredi et le samedi, KARAOKE126 une à deux fois par mois, cocktails et tapas.', aconfirmer: true },
] as const;

export type Plat = { nom: string; description: string; prix: number | null; categorie: string; placeholder: boolean; cite?: boolean };
export const categories = [
  { id: 'apero', nom: 'Tapas et planches', note: 'À partager, de midi à la nuit.' },
  { id: 'grill', nom: 'Viandes grillées', note: 'La spécialité de la maison.' },
  { id: 'hiver', nom: 'À la table chaude', note: 'Fondue et raclette, quand il fait froid.' },
  { id: 'semaine', nom: 'Suggestions et poisson', note: 'Ce qui change chaque semaine, et le poisson du vendredi.' },
  { id: 'bar', nom: 'Au bar', note: 'Cocktails et vins, du chalet à la salle.' },
] as const;
export const plats: Plat[] = [
  { nom: 'Planche apéritive', description: 'Charcuteries, fromages et roquette, à partager à deux.', prix: 18, categorie: 'apero', placeholder: true, cite: true },
  { nom: 'Tapas du jour', description: 'Petites assiettes méditerranéennes servies ensemble.', prix: 14, categorie: 'apero', placeholder: true, cite: true },
  { nom: 'Entrecôte grillée', description: 'Cuite au grill, sauce au choix, frites et salade.', prix: 27, categorie: 'grill', placeholder: true },
  { nom: 'Côtes d’agneau grillées', description: 'Légumes du soleil, huile d’olive et herbes.', prix: 25, categorie: 'grill', placeholder: true },
  { nom: 'Fondue savoyarde', description: 'Pain, charcuteries et salade, à partir de deux personnes.', prix: 24, categorie: 'hiver', placeholder: true, cite: true },
  { nom: 'Raclette', description: 'Fromage à gratter, pommes de terre et charcuteries.', prix: 24, categorie: 'hiver', placeholder: true, cite: true },
  { nom: 'Suggestion de la semaine', description: 'Un plat qui change d’une semaine à l’autre, écrit à l’ardoise.', prix: null, categorie: 'semaine', placeholder: true, cite: true },
  { nom: 'Poisson du vendredi', description: 'Le poisson du jour, le vendredi.', prix: null, categorie: 'semaine', placeholder: true, cite: true },
  { nom: 'Cocktail de la maison', description: 'Au bar ou dans le chalet, selon la soirée.', prix: 9, categorie: 'bar', placeholder: true, cite: true },
  { nom: 'Verre de vin', description: 'Rouge ou blanc, au verre.', prix: 5.5, categorie: 'bar', placeholder: true },
];
export const prixFmt = (p: number) => `${p.toLocaleString('fr-BE', { minimumFractionDigits: Number.isInteger(p) ? 0 : 2 })}${nb}€`;

export const equipe = [
  { nom: 'Del', role: 'Co-exploitante' , placeholder: true },
  { nom: 'Geo', role: 'Co-exploitant', placeholder: true },
] as const;
export const nonStop = `de ${hm('14:30')} à ${hm('18:00')}, hors grillades et fritures`;
