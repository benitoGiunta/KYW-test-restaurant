// Révision finale (revue de collection, F1 contenu) : trois faits par chantier, tirés mot pour mot des sujets des photos
// (actifs.json) et du texte de la réalisation (donnees.json). Rien d'autre : ni commune, ni année, ni durée, ni demande du
// client (absentes du dossier, demandées dans client/a-demander-au-client.md).
export interface Fait { libelle: string; texte: string }

export const FAITS: Record<string, Fait[]> = {
  'annexe-bois-terrasse': [
    { libelle: 'Ouvrage', texte: 'Une annexe à toit plat, ouverte par des baies coulissantes sur une terrasse.' },
    { libelle: 'Matériaux', texte: 'Bardage en bois clair et panneaux gris ; terrasse en grands carreaux clairs.' },
    { libelle: 'Le chantier', texte: 'Le volume est bardé avant la pose des menuiseries ; détail d’angle de la sous-face et du bardage en bois clair.' },
  ],
  'annexe-brique-foncee': [
    { libelle: 'Ouvrage', texte: 'Une annexe en U contre la maison, avec un volume d’angle ouvert sur le jardin.' },
    { libelle: 'Matériaux', texte: 'Murs en blocs, portique métallique, parement en brique foncée.' },
    { libelle: 'Le chantier', texte: 'Élévation en blocs et structure métallique, étais sous une baie courbe en attente, puis le parement.' },
  ],
  'maison-brique-baie-cintree': [
    { libelle: 'Ouvrage', texte: 'Une maison neuve : pignons montés en blocs, façades en brique rouge-brun.' },
    { libelle: 'Matériaux', texte: 'Brique, pierre bleue autour de la porte d’entrée double, porte de garage sectionnelle.' },
    { libelle: 'Le chantier', texte: 'La grande arche est coffrée et armée avant la brique ; la baie cintrée reçoit ensuite ses menuiseries.' },
  ],
  'batiment-en-pierre': [
    { libelle: 'Ouvrage', texte: 'Une ancienne grange en pierre et brique, au jardin en friche, transformée.' },
    { libelle: 'Matériaux', texte: 'Isolation de façade, parement en pierre, pignon vitré avec oculus, porte en bois.' },
    { libelle: 'Le chantier', texte: 'La façade est isolée pignon bâché, par deux ouvriers, avant le parement.' },
  ],
  'abords-pierre-bleue': [
    { libelle: 'Ouvrage', texte: 'Les abords d’une maison : côté rue, perron et entrée de garage.' },
    { libelle: 'Matériaux', texte: 'Pierre bleue pour les marches, le palier et le pavage ; muret en blocs noirs.' },
    { libelle: 'Le chantier', texte: 'Allée pavée avec caniveau à grille, marches devant une porte en bois et une façade en moellons.' },
  ],
  'salle-de-bain-sous-toiture': [
    { libelle: 'Ouvrage', texte: 'Une salle de bain sous la pente du toit, éclairée par des fenêtres de toit.' },
    { libelle: 'Matériaux', texte: 'Carrelage noir et bande de mosaïque, meuble vasque en chêne suspendu.' },
    { libelle: 'Le chantier', texte: 'La baignoire est logée sous la pente, son tablier carrelé de noir ; la douche a un receveur blanc.' },
  ],
  'garage-et-piscine': [
    { libelle: 'Ouvrage', texte: 'Un garage en blocs et brique contre la maison, et une piscine enterrée.' },
    { libelle: 'Matériaux', texte: 'Béton armé pour les fondations et la dalle, blocs, plage en grands carreaux clairs.' },
    { libelle: 'Le chantier', texte: 'Fouilles et piquets d’implantation, poutre de fondation coffrée et ferraillée, dalle coulée avec ses évacuations.' },
  ],
  'terrasses-et-allees': [
    { libelle: 'Ouvrage', texte: 'Des terrasses devant la maison, des allées et un escalier.' },
    { libelle: 'Matériaux', texte: 'Bois composite ou dalles, mur en gabions et claustra, pierre bleue avec bordures.' },
    { libelle: 'Les lieux', texte: 'Plusieurs jardins, un ouvrage chacun : terrasse dallée sous pergola, terrasse en bois composite, allée latérale, escalier en pierre bleue.' },
  ],
  'combles-amenages': [
    { libelle: 'Ouvrage', texte: 'Des combles aménagés : palier, pièce et salle de bain à double vasque.' },
    { libelle: 'Matériaux', texte: 'Plaques de plâtre, murs enduits, parquet stratifié, fenêtres de toit.' },
    { libelle: 'Le chantier', texte: 'La poutre ancienne reste apparente sous la fenêtre de toit.' },
  ],
};
