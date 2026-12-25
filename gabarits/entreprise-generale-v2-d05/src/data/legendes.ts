// Légendes visibles des photos (passe défauts communs, 25/12/2026) : courtes (≤ 35 signes), de métier (étape et
// matériau), dérivées du `sujet` d'actifs.json sans rien y ajouter. La description complète reste dans l'alt.
// Aucune légende ne dit l'état de la photo (« en cours », « photo prise pendant… ») ni un compte de photos.
const LEGENDES: Record<string, string> = {
  'annexe-01': 'Annexe bois en construction',
  'annexe-02': 'Annexe en brique, gros œuvre',
  'annexe-03': 'Annexe en brique, avant menuiseries',
  'annexe-04': 'Annexe en brique, côté jardin',
  'annexe-05': 'Annexe bois, terrasse carrelée',
  'annexe-06': 'Gros œuvre : portique métallique',
  'annexe-07': 'Gros œuvre : élévation en blocs',
  'annexe-08': 'Sous-face et bardage bois clair',
  'direct-2592': 'Salle de bain, douche vitrée',
  'direct-2593': 'Annexe bois et terrasse claire',
  'direct-2594': 'Pignon en brique, porte de garage',
  'exterieur-01': 'Abords : muret et allée pavée',
  'exterieur-02': 'Pavage en pierre bleue',
  'exterieur-03': 'Perron en pierre bleue',
  'exterieur-04': 'Marches en pierre bleue',
  'exterieur-05': 'Pavage pierre bleue, accès garage',
  'exterieur-06': 'Cour : gabions, bois et dallage',
  'exterieur-07': 'Volume en brique claire, élévation',
  'exterieur-08': 'Volume neuf en brique claire',
  'garage-piscine-01': 'Armature de dalle avant coulage',
  'garage-piscine-02': 'Coffrage de poutre de fondation',
  'garage-piscine-03': 'Garage en blocs et brique',
  'garage-piscine-04': 'Fondations du garage',
  'garage-piscine-05': 'Terrassement et implantation',
  'garage-piscine-06': 'Dalle de béton coulée',
  'garage-piscine-07': 'Élévation du mur en blocs',
  'garage-piscine-08': 'Piscine, plage en carreaux clairs',
  'neuf-01': 'Façade brique, baie cintrée',
  'neuf-02': 'Pignon en brique, porte de garage',
  'neuf-03': 'Entrée encadrée de pierre bleue',
  'neuf-04': 'Coffrage d’une arche en brique',
  'neuf-05': 'Gros œuvre : blocs et brique',
  'neuf-06': 'Pignons en blocs, échafaudages',
  'neuf-07': 'Façade arrière en brique',
  'neuf-08': 'Angle en brique, baie cintrée',
  'renovation-01': 'Combles : palier et salle de bain',
  'renovation-02': 'Parquet stratifié posé',
  'renovation-03': 'Pièce sous combles, poutre',
  'renovation-04': 'Cuisine blanche avec îlot',
  'renovation-05': 'Sous-pente en plaques de plâtre',
  'sanitaire-01': 'Double vasque sur meuble bois',
  'sanitaire-02': 'Baignoire balnéo et mosaïque',
  'sanitaire-03': 'Meuble double vasque foncé',
  'sanitaire-04': 'Douche carrelée de noir',
  'sanitaire-05': 'Baignoire sous pente, carrelage',
  'sanitaire-06': 'Salle de bain sous toiture',
  'sanitaire-07': 'Salle de bain sous pente',
  'sanitaire-08': 'Meuble vasque en chêne suspendu',
  'terrasse-01': 'Terrasse composite, deux niveaux',
  'terrasse-02': 'Terrasse en dalles et gabions',
  'terrasse-03': 'Terrasse dallée, pergola à lames',
  'terrasse-04': 'Murets en pierre bleue',
  'terrasse-05': 'Allée en dalles de pierre bleue',
  'terrasse-06': 'Allée et bordure en pierre bleue',
  'terrasse-07': 'Escalier en pierre bleue',
  'terrasse-08': 'Allée pierre bleue et caniveau',
  'transformation-01': 'Avant travaux : grange en pierre',
  'transformation-02': 'Grange : isolation de la façade',
  'transformation-03': 'Grange rénovée, parement pierre',
  'transformation-04': 'Ouverture d’un mur porteur',
  'transformation-05': 'Carrelage posé en diagonale',
  'transformation-06': 'Pavés de pierre bleue',
  'transformation-07': 'Pièce sous toiture, baie, parquet',
  'transformation-08': 'Longère en brique, toiture neuve',
};

/** Identifiant d'une photo d'après son chemin (« photos/recadrages/annexe-02.webp » → « annexe-02 »). */
export const idPhoto = (src: string | null | undefined) => (src ? src.replace(/^.*\//, '').replace(/\.[a-z]+$/i, '') : '');

/** Légende courte d'une photo ; repli : premier segment du sujet (avant « ; », « : » ou la première virgule). */
export const legendeCourte = (src: string | null | undefined, sujet?: string | null): string | null => {
  const insec = (t: string) => t.replace(/ ([:;?!])/g, '\u00a0$1');
  const l = LEGENDES[idPhoto(src)];
  if (l) return insec(l);
  if (!sujet) return null;
  return insec(sujet.split(/\s*[;:,]\s*/)[0].trim()) || null;
};
