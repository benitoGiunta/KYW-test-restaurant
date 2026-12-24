// Source : data/avocats/avocats-heger/{donnees.json,dossier.md,site-actuel/textes/} (site du cabinet et BCE, 24/12/2026).
// Aucun champ inventé. La répartition A / B des situations est un classement éditorial (voir DESIGN.md).
export const cabinet = {
  nom: 'Heger Association',
  denomination: 'HEGER Association d’avocats, SRL', // BCE
  bce: '0463.855.780', // BCE
  tva: 'BE 0463.855.780', // BCE (assujettie)
  rue: 'Route de Louvain-la-Neuve 4, boîte 2', // BCE, siège actuel
  cp: '5001',
  commune: 'Namur',
  tel: '081\u00a023\u00a008\u00a013', // site du cabinet
  telHref: 'tel:+3281230813',
  email: 'info@avocatsheger.be', // site du cabinet
  plan: 'https://www.google.com/maps/search/?api=1&query=Route+de+Louvain-la-Neuve+4%2C+5001+Namur',
};

export const personnel = [ // vos-avocats
  { nom: 'Isabelle Laloux', fonction: 'Assistante administrative', depuis: '1990' },
  { nom: 'Cécile Vranckx', fonction: 'Assistante administrative', depuis: '1999' },
];

export interface Avocat { id: string; prenom: string; nom: string; titre: string; serment: string | null; barreau: string | null; arrivee: string; formation: string[]; matieres: string[]; publications: string[] }
export const avocats: Avocat[] = [ // vos-avocats
  { id: 'de-fauconval', prenom: 'Grégory', nom: 'de Fauconval', titre: 'Avocat associé', barreau: 'Namur', serment: '2013', arrivee: 'Au cabinet depuis 2013, associé depuis 2018. Membre de la Conférence du Jeune Barreau de Namur de 2014 à 2017.', formation: ['Master en droit, ULB, 2011'], matieres: ['Droit des assurances et des responsabilités (médicale, professionnelle, incendie, familiale, etc.)', 'Indemnisation de dommages corporels', 'Droit de la circulation routière (défense pénale et civile)', 'Droit de la construction', 'Droit de la chasse et des dégâts de gibier'], publications: ['«\u00a0L’alcool et le consentement en droit civil\u00a0», in S. Gilson (dir.), L’alcool et le droit, Anthemis, 2021, pp. 35-46'] },
  { id: 'bayet', prenom: 'Marie-Luce', nom: 'Bayet', titre: 'Avocat collaborateur', barreau: 'Namur', serment: '1989', arrivee: 'Au cabinet depuis 1989. Oratrice dans le cadre de diverses conférences.', formation: ['Licence en droit, UCL, 1989'], matieres: ['Droit des assurances et des responsabilités', 'Responsabilité médicale', 'Indemnisation de dommages corporels', 'Droit de la construction', 'Expropriations pour cause d’utilité publique', 'Droit commercial', 'Droit du bail'], publications: ['Coauteur de «\u00a0La responsabilité médicale, essai de synthèse\u00a0»'] },
  { id: 'van-helleputte', prenom: 'Emmanuelle', nom: 'van Helleputte', titre: 'Avocat collaborateur', barreau: null, serment: '2007, barreau de Bruxelles', arrivee: 'Au cabinet depuis 2024.', formation: ['Licence en droit, UCL, 2006', 'LL.M en propriété intellectuelle et technologies de l’information et télécommunications, 2018', 'Master en Notariat, 2018'], matieres: ['Droit des assurances et des responsabilités', 'Responsabilité médicale', 'Indemnisation des préjudices corporels', 'Droit de la construction'], publications: [] },
  { id: 'colot', prenom: 'Perrine', nom: 'Colot', titre: 'Avocat collaborateur', barreau: 'Namur', serment: null, arrivee: 'Au cabinet depuis 2026.', formation: ['Master en droit, UCL'], matieres: ['Droit des assurances et des responsabilités', 'Droit de l’indemnisation des dommages corporels', 'Droit du bail et des conflits de voisinage', 'Droit des biens'], publications: [] },
  { id: 'pierard', prenom: 'Inès', nom: 'Pierard', titre: 'Avocat collaborateur', barreau: 'Namur', serment: null, arrivee: 'Au cabinet depuis 2026.', formation: ['Master en droit, UCL'], matieres: ['Droit des assurances et des responsabilités', 'Droit de l’indemnisation des dommages corporels', 'Droit de la famille', 'Droit du bail et des conflits de voisinage', 'Droit des biens'], publications: [] },
];

export type Cote = 'a' | 'b';
export interface Matiere { id: string; nom: string; court: string; sous: string[]; situations: [Cote, string][]; avocats: string[] }
export const matieres: Matiere[] = [ // pages de pôles du site ; « avocats » : ceux qui citent la matière dans leur fiche
  { id: 'circulation', nom: 'Droit de la circulation routière', court: 'Circulation routière', sous: ['Infractions de roulage', 'Accidents de la circulation', 'Indemnisation des victimes', 'Assurance protection juridique'], avocats: ['de-fauconval'], situations: [
    ['b', 'J’ai commis une infraction de roulage et je suis cité devant le Tribunal de police.'],
    ['a', 'J’ai été victime d’un accident et je souhaiterais obtenir réparation des dommages.']] },
  { id: 'medical', nom: 'Droit de la responsabilité médicale', court: 'Responsabilité médicale', sous: ['Droit médical', 'RC des soins de santé', 'Fonds des accidents médicaux', 'Indemnisation des dommages'], avocats: ['de-fauconval', 'bayet', 'van-helleputte'], situations: [
    ['a', 'Je suis victime d’une erreur médicale et je subis des préjudices corporels.'],
    ['b', 'Je suis un professionnel des soins de santé et ma responsabilité pourrait être engagée.'],
    ['a', 'J’ai été victime de dommages corporels et je souhaiterais obtenir réparation.']] },
  { id: 'immobilier', nom: 'Droit immobilier', court: 'Immobilier', sous: ['Droit de la construction', 'Litiges locatifs et conflits de voisinage', 'Dégâts de gibier', 'RC incendie / immeuble'], avocats: ['de-fauconval', 'bayet', 'van-helleputte', 'colot', 'pierard'], situations: [
    ['a', 'J’ai entrepris des travaux de construction ou de rénovation de mon habitation. Rien ne se passe comme prévu.'],
    ['a', 'Je suis propriétaire ou locataire d’un immeuble. L’exécution du contrat de bail est compliquée et il y a des arriérés de loyer.'],
    ['a', 'Je suis en conflit avec mon voisin et je subis un trouble excessif de voisinage.'],
    ['a', 'Mon assureur RC incendie / immeuble refuse d’intervenir et d’indemniser mes dommages.'],
    ['a', 'Je suis confronté à des dégâts de gibier, soit comme chasseur, soit comme agriculteur ou particulier.']] },
  { id: 'professionnel', nom: 'Obligations professionnelles', court: 'Obligations professionnelles', sous: ['Responsabilités', 'Récupération de créances', 'Contrats et conditions générales', 'RC professionnelle'], avocats: ['de-fauconval', 'bayet'], situations: [
    ['a', 'Je suis confronté à une faute professionnelle et j’aimerais connaître mes droits.'],
    ['a', 'Je souhaiterais éditer un contrat ou revoir mes conditions générales.'],
    ['a', 'Mon assurance RC professionnelle refuse d’intervenir pour défendre mes intérêts.'],
    ['a', 'Certains clients ne paient pas mes factures et mettent mon entreprise en difficulté.']] },
  { id: 'famille', nom: 'Droit de la famille', court: 'Famille', sous: ['Divorces et séparations', 'Successions', 'Aide et protection de la jeunesse', 'RC familiale'], avocats: ['pierard'], situations: [
    ['a', 'Je souhaiterais me séparer mais je ne connais pas mes droits.'],
    ['b', 'Mon enfant fait l’objet de mesures protectionnelles du Juge de la jeunesse.'],
    ['b', 'Mon enfant a commis un acte objectivement illicite et ma responsabilité civile est engagée.'],
    ['a', 'Un héritage me revient mais je suis en conflit avec mes proches.']] },
  { id: 'penal', nom: 'Droit pénal', court: 'Pénal', sous: ['Détention préventive', 'Droit pénal financier', 'Tribunal correctionnel', 'Cour d’assises'], avocats: [], situations: [
    ['b', 'Je dirige une société et il m’est reproché des infractions financières\u00a0: blanchiment, détournement, abus de confiance, etc.'],
    ['b', 'Je suis en détention préventive et comparais régulièrement devant la Chambre du conseil. J’aimerais être libéré au plus vite.'],
    ['b', 'Je suis cité à comparaître ou renvoyé devant le Tribunal correctionnel.'],
    ['b', 'J’ai commis un crime susceptible d’être renvoyé devant la Cour d’assises.']] },
];

/** Cases numérotées 1..n, dans l'ordre des matières. */
export const circonstances = matieres
  .flatMap((m) => m.situations.map(([cote, texte]) => ({ cote, texte, matiere: m })))
  .sort((x, y) => x.cote.localeCompare(y.cote)) // colonne A d'abord : numéros lus dans l'ordre
  .map((c, i) => ({ ...c, n: i + 1 }));
