// Contenu tiré de data/avocats/avocats-heger/ (donnees.json, dossier.md, site-actuel/). Aucun fait ajouté.
export const typo = (s: string) => s.replace(/ ([:;!?€%»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');

export const cabinet = {
  nom: 'Heger Association',
  sousTitre: 'Cabinet d’avocats',
  societe: 'HEGER Association d’avocats',
  forme: 'SRL',
  bce: '0463.855.780',
  rue: 'Route de Louvain-la-Neuve 4, boîte 2',
  ville: '5001 Namur',
  tel: { texte: '+32 (0)81 23 08 13', href: 'tel:+3281230813' },
  email: 'info@avocatsheger.be',
  facebook: 'https://www.facebook.com/avocats.namur.heger',
  linkedin: 'https://www.linkedin.com/company/heger-association-avocats-namur/',
  itineraire: 'https://www.google.com/maps/search/?api=1&query=Route+de+Louvain-la-Neuve+4%2C+5001+Namur',
  original: 'https://www.avocatsheger.be',
  memos: 'https://www.avocatsheger.be/memos-juridiques/',
  outils: 'https://www.avocatsheger.be/outils-en-ligne/',
  viePrivee: 'https://www.avocatsheger.be/vie-privee-et-conditions-dutilisation-du-site-web/',
  secretariat: ['Isabelle Laloux, au secrétariat depuis 1990', 'Cécile Vranckx, au secrétariat depuis 1999'],
};

// Liste de sous-matières dans une phrase : minuscule après la première entrée (sigles et « Fonds » exceptés).
export const enPhrase = (l: string[]) => l.map((s, i) => (i === 0 || /^(RC |Fonds )/.test(s) ? s : s[0].toLowerCase() + s.slice(1))).join(', ');

export const matieres = [
  { slug: 'circulation-routiere', nom: 'Droit de la circulation routière', court: 'Circulation routière',
    sous: ['Infractions de roulage', 'Accidents de la circulation', 'Indemnisation des victimes', 'Assurance protection juridique'],
    notes: ['Lorsqu’elles sont poursuivies, leur auteur est cité devant le tribunal de police.', 'Après un accident, il faut déterminer les responsabilités, notamment à partir du constat.', 'La victime peut demander au responsable ou à son assureur la réparation de ses dommages matériels et corporels.', 'Selon les conditions de la police, elle peut prendre en charge les frais de défense.'],
    situations: ['J’ai commis une infraction de roulage et je suis cité devant le tribunal de police.', 'J’ai été victime d’un accident et je souhaiterais obtenir réparation des dommages.'] },
  { slug: 'responsabilite-medicale', nom: 'Droit de la responsabilité médicale', court: 'Responsabilité médicale',
    sous: ['Droit médical', 'RC des soins de santé', 'Fonds des accidents médicaux', 'Indemnisation des dommages'],
    notes: ['La responsabilité pour faute suppose une faute, un dommage et un lien entre les deux.', 'L’assureur du prestataire de soins peut prendre la direction du litige ; un conflit d’intérêts avec lui reste possible.', 'Sous conditions, il peut intervenir pour un dommage grave causé sans faute d’un prestataire de soins.', 'L’évaluation d’un préjudice corporel passe en général par une expertise médicale, amiable ou judiciaire.'],
    situations: ['Je suis victime d’une erreur médicale et je subis des préjudices corporels.', 'Je suis un professionnel des soins de santé et ma responsabilité pourrait être engagée.', 'J’ai été victime de dommages corporels et je souhaiterais obtenir réparation.'] },
  { slug: 'immobilier', nom: 'Droit immobilier', court: 'Immobilier',
    sous: ['Droit de la construction', 'Litiges locatifs et conflits de voisinage', 'Dégâts de gibier', 'RC incendie et immeuble'],
    notes: ['Maître de l’ouvrage, architecte, ingénieur et entrepreneur ont chacun leurs obligations.', 'Le bail est encadré par la loi, avec des règles qui varient selon la destination des lieux. Un trouble excessif entre voisins peut aussi donner lieu à compensation, même sans faute.', 'Pour les dégâts du gros gibier, la loi présume la responsabilité des titulaires du droit de chasse. Les délais pour agir sont courts.', 'Un refus d’intervention de l’assureur peut être contesté, au regard des conditions de la police.'],
    situations: ['J’ai entrepris des travaux de construction ou de rénovation de mon habitation. Rien ne se passe comme prévu.', 'Je suis propriétaire ou locataire d’un immeuble. L’exécution du contrat de bail est compliquée et il y a des arriérés de loyer.', 'Je suis en conflit avec mon voisin et je subis un trouble excessif de voisinage.', 'Mon assureur RC incendie ou immeuble refuse d’intervenir et d’indemniser mes dommages.', 'Je suis confronté à des dégâts de gibier, soit comme chasseur, soit comme agriculteur ou particulier.'] },
  { slug: 'obligations-professionnelles', nom: 'Obligations professionnelles', court: 'Obligations professionnelles',
    sous: ['Responsabilités', 'Récupération de créances', 'Contrats et conditions générales', 'RC professionnelle'],
    notes: ['Un manquement à une obligation contractuelle, réglementaire ou déontologique peut engager la responsabilité professionnelle.', 'Une facture impayée peut être réclamée à l’amiable ou en justice.', 'Ils fixent les engagements de chaque partie et doivent respecter la loi.', 'Certaines professions doivent être assurées ; l’assureur peut néanmoins refuser d’intervenir.'],
    situations: ['Je suis confronté à une faute professionnelle et j’aimerais connaître mes droits.', 'Je souhaiterais éditer un contrat ou revoir mes conditions générales.', 'Mon assurance RC professionnelle refuse d’intervenir pour défendre mes intérêts.', 'J’ai besoin d’un avis circonstancié.'] },
  { slug: 'famille', nom: 'Droit de la famille', court: 'Famille',
    sous: ['Divorces et séparations', 'Successions', 'Aide et protection de la jeunesse', 'RC familiale'],
    notes: ['En cas de divorce ou de séparation de parents, le tribunal de la famille est compétent.', 'Le partage d’une succession peut donner lieu à un conflit entre héritiers.', 'Le juge de la jeunesse peut prendre des mesures à l’égard d’un mineur en danger ou poursuivi pour un fait qualifié infraction.', 'Les parents peuvent devoir réparer le dommage causé par leur enfant mineur ; l’assurance familiale peut intervenir.'],
    situations: ['Je souhaiterais me séparer mais je ne connais pas mes droits.', 'Mon enfant fait l’objet de mesures protectionnelles du juge de la jeunesse.', 'Mon enfant a commis un acte objectivement illicite et ma responsabilité civile est engagée.', 'J’ai besoin d’un calcul d’indemnisation.'] },
  { slug: 'penal', nom: 'Droit pénal', court: 'Pénal',
    sous: ['Détention préventive', 'Droit pénal financier', 'Tribunal correctionnel', 'Cour d’assises'],
    notes: ['La chambre du conseil examine à intervalles réguliers si la détention doit être maintenue.', 'Un dirigeant de société peut notamment se voir reprocher un blanchiment, un détournement ou un abus de confiance.', 'Il juge les délits et les crimes correctionnalisés ; on y est cité ou renvoyé.', 'Elle juge, avec un jury, les crimes les plus graves.'],
    situations: ['Je dirige une société et il m’est reproché des infractions financières : blanchiment, détournement, abus de confiance, etc.', 'Je suis en détention préventive et comparais régulièrement devant la chambre du conseil.', 'J’aimerais être libéré au plus vite.', 'Je suis cité à comparaître ou renvoyé devant le tribunal correctionnel.', 'J’ai commis un crime susceptible d’être renvoyé devant la cour d’assises.'] },
];

export interface Avocat { id: string; nom: string; titre: string; barreau: string; photo: string | null; initiales: string; px?: number; formation: string[]; parcours: string[]; matieres: string[]; publications: string[]; poles: Record<string, string> }
export const avocats: Avocat[] = [
  { id: 'gregory-de-fauconval', nom: 'Grégory de Fauconval', titre: 'Avocat associé', barreau: 'Barreau de Namur, serment en 2013', photo: 'de-fauconval.webp', px: 520, initiales: 'GF',
    formation: ['Master en droit, ULB, 2011'], parcours: ['Collaborateur du cabinet depuis 2013, associé depuis 2018.', 'Membre de la Conférence du Jeune Barreau de Namur de 2014 à 2017.'],
    matieres: ['Droit des assurances et des responsabilités (médicale, professionnelle, incendie, familiale, etc.)', 'Indemnisation de dommages corporels (responsabilités, expertise, évaluation, indemnisation)', 'Droit de la circulation routière (défense pénale et civile)', 'Droit de la construction (maîtres d’ouvrage, architecte, ingénieur, entrepreneur)', 'Droit de la chasse et des dégâts de gibier'],
    publications: ['« L’alcool et le consentement en droit civil », in S. Gilson (dir.), L’alcool et le droit, Anthemis, 2021, pp. 35-46'],
    poles: { 'circulation-routiere': 'Droit de la circulation routière', 'responsabilite-medicale': 'Assurances et responsabilités, dont médicale', immobilier: 'Construction, chasse et dégâts de gibier', 'obligations-professionnelles': 'Assurances et responsabilités, dont professionnelle', famille: 'Assurances et responsabilités, dont familiale' } },
  { id: 'marie-luce-bayet', nom: 'Marie-Luce Bayet', titre: 'Avocat collaborateur', barreau: 'Barreau de Namur, serment en 1989', photo: 'bayet.webp', px: 520, initiales: 'MB',
    formation: ['Licence en droit, UCL, 1989'], parcours: ['Collaboratrice du cabinet depuis 1989.', 'Oratrice dans le cadre de diverses conférences.'],
    matieres: ['Droit des assurances et des responsabilités', 'Responsabilité médicale', 'Indemnisation de dommages corporels', 'Droit de la construction', 'Expropriations pour cause d’utilité publique', 'Droit commercial', 'Droit du bail'],
    publications: ['Coauteur de « La responsabilité médicale, essai de synthèse »'],
    poles: { 'responsabilite-medicale': 'Responsabilité médicale', immobilier: 'Construction, bail, expropriations', 'obligations-professionnelles': 'Droit commercial' } },
  { id: 'emmanuelle-van-helleputte', nom: 'Emmanuelle van Helleputte', titre: 'Avocat collaborateur', barreau: 'Serment au barreau de Bruxelles en 2007', photo: 'van-helleputte.webp', px: 172, initiales: 'EH',
    formation: ['Licence en droit, UCL, 2006', 'LL.M en propriété intellectuelle et technologies de l’information et télécommunications, 2018', 'Master en notariat, 2018'], parcours: ['Collaboratrice du cabinet depuis 2024.'],
    matieres: ['Droit des assurances et des responsabilités', 'Responsabilité médicale', 'Indemnisation des préjudices corporels', 'Droit de la construction'], publications: [],
    poles: { 'responsabilite-medicale': 'Responsabilité médicale', immobilier: 'Droit de la construction' } },
  { id: 'perrine-colot', nom: 'Perrine Colot', titre: 'Avocat collaborateur', barreau: 'Barreau de Namur', photo: null, initiales: 'PC',
    formation: ['Master en droit, UCL'], parcours: ['Collaboratrice du cabinet depuis 2026.'],
    matieres: ['Droit des assurances et des responsabilités', 'Droit de l’indemnisation des dommages corporels', 'Droit du bail et des conflits de voisinage', 'Droit des biens'], publications: [],
    poles: { immobilier: 'Bail, conflits de voisinage, droit des biens' } },
  { id: 'ines-pierard', nom: 'Inès Pierard', titre: 'Avocat collaborateur', barreau: 'Barreau de Namur', photo: null, initiales: 'IP',
    formation: ['Master en droit, UCL'], parcours: ['Collaboratrice du cabinet depuis 2026.'],
    matieres: ['Droit des assurances et des responsabilités', 'Droit de l’indemnisation des dommages corporels', 'Droit de la famille', 'Droit du bail et des conflits de voisinage', 'Droit des biens'], publications: [],
    poles: { immobilier: 'Bail, conflits de voisinage, droit des biens', famille: 'Droit de la famille' } },
];
