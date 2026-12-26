// Travaux visibles par réalisation, tirés du texte du dossier et des sujets d'actifs.json (rien d'autre).
import { fr } from '../lib/fr';

const BRUT: Record<string, string[]> = {
  'annexe-bois-terrasse': ['Volume d’annexe à toit plat', 'Bardage en bois et panneaux gris', 'Sous-face en bois clair', 'Pose de baies coulissantes', 'Terrasse en grands carreaux clairs devant les baies'],
  'annexe-brique-foncee': ['Fouilles et élévation en blocs', 'Portique métallique contre la maison', 'Parement en brique foncée', 'Annexe en U ouverte sur le jardin'],
  'maison-brique-baie-cintree': ['Pignons en blocs et façade en brique', 'Grande arche en brique, coffrée et armée', 'Baie cintrée', 'Entrée encadrée de pierre bleue', 'Baies vitrées en retrait sous un porte-à-faux'],
  'batiment-en-pierre': ['Transformation de ce bâtiment ancien, façade et pignon', 'Isolation de la façade', 'Parement en pierre', 'Pignon vitré, oculus et porte en bois'],
  'abords-pierre-bleue': ['Muret en blocs noirs et jardinières', 'Allée pavée avec caniveau à grille', 'Perron et marches en pierre bleue', 'Pavage devant la porte de garage et l’escalier d’entrée'],
  'salle-de-bain-sous-toiture': ['Douche carrelée de noir avec une bande de mosaïque', 'Baignoire sous la pente, tablier carrelé', 'Meuble vasque suspendu en chêne', 'Lumière par les fenêtres de toit'],
  'garage-et-piscine': ['Terrassement et fouilles contre la maison', 'Dalle en béton avec attentes d’évacuation', 'Murs en blocs', 'Piscine enterrée, plage en carreaux clairs et muret en pierre'],
  'terrasses-et-allees': ['Terrasse en bois composite sur deux niveaux', 'Terrasse en grandes dalles et mur en gabions', 'Escalier et allée en pierre bleue entre des murets', 'Allée latérale en dalles de pierre bleue'],
  'combles-amenages': ['Aménagement des combles sous fenêtres de toit', 'Parquet stratifié', 'Plaques de plâtre et murs enduits', 'Poutre ancienne laissée apparente', 'Accès à une salle de bain à double vasque'],
};

export const travaux = (slug: string): string[] | null => BRUT[slug]?.map((t) => fr(t)) ?? null;
