// SVS Avocats. Chaque fait vient de data/avocats/avocats-svs/ (site du cabinet, annuaire AVOCATS.BE, BCE).
// Les textes de matière sont des informations générales, pas des engagements du cabinet. Rien d'illustratif.
export interface Avocat { id: string; nom: string; specialisations: string[]; preferentielles: string[] }
export interface Matiere { id: string; nom: string; court: string; texte: string; avocats: string[] }

export const site = {
  cabinet: {
 "nom": "SVS Avocats",
 "denomination": "SVS AVOCATS, société civile d'avocats",
 "forme": "société en nom collectif",
 "barreau": "Namur-Dinant",
 "bce": "0823.480.114",
 "tva": "BE0823.480.114",
 "adresse": {
  "rue": "Rue Saint-Jacques 32",
  "cp": "5000",
  "commune": "Namur"
 },
 "repere": "À 500 mètres du Palais de Justice de Namur.",
 "telephone": "081 22 33 26",
 "fax": "081 23 17 28",
 "email": "info@avocats-svs.be",
 "site": "http://www.avocats-svs.be"
},
  avocats: [
 {
  "id": "philippe-versailles",
  "nom": "Philippe Versailles",
  "specialisations": [
   "Droit du travail",
   "Droit de la sécurité sociale"
  ],
  "preferentielles": [
   "Droit de la jeunesse",
   "Droit de l’urbanisme et de l’environnement",
   "Baux à loyer et baux commerciaux"
  ]
 },
 {
  "id": "aurelie-caruso",
  "nom": "Aurélie Caruso",
  "specialisations": [],
  "preferentielles": [
   "Droit de la famille",
   "Droit des étrangers"
  ]
 },
 {
  "id": "manon-willems",
  "nom": "Manon Willems",
  "specialisations": [],
  "preferentielles": []
 }
] as Avocat[],
  matieres: [
 {
  "id": "travail",
  "nom": "Droit du travail",
  "court": "Travail",
  "texte": "Le droit du travail règle la relation entre l’employeur et le travailleur : le contrat, son exécution et sa rupture.",
  "avocats": [
   "philippe-versailles"
  ]
 },
 {
  "id": "securite-sociale",
  "nom": "Droit de la sécurité sociale",
  "court": "Sécurité sociale",
  "texte": "La sécurité sociale concerne les cotisations et les prestations, par exemple le chômage, les indemnités de maladie et les pensions.",
  "avocats": [
   "philippe-versailles"
  ]
 },
 {
  "id": "famille",
  "nom": "Droit de la famille",
  "court": "Famille",
  "texte": "Le droit de la famille concerne le couple, la filiation, les enfants et le patrimoine familial.",
  "avocats": [
   "aurelie-caruso"
  ]
 },
 {
  "id": "etrangers",
  "nom": "Droit des étrangers",
  "court": "Étrangers",
  "texte": "Le droit des étrangers règle l’accès au territoire, le séjour et l’éloignement des personnes qui n’ont pas la nationalité belge.",
  "avocats": [
   "aurelie-caruso"
  ]
 },
 {
  "id": "jeunesse",
  "nom": "Droit de la jeunesse",
  "court": "Jeunesse",
  "texte": "Le droit de la jeunesse concerne les mineurs, notamment les mesures de protection qu’une juridiction de la jeunesse peut prendre à leur égard.",
  "avocats": [
   "philippe-versailles"
  ]
 },
 {
  "id": "urbanisme-environnement",
  "nom": "Droit de l’urbanisme et de l’environnement",
  "court": "Urbanisme",
  "texte": "L’urbanisme et l’environnement touchent aux permis, à l’aménagement du territoire et à la protection de l’environnement, en grande partie réglés par la Région.",
  "avocats": [
   "philippe-versailles"
  ]
 },
 {
  "id": "baux",
  "nom": "Baux à loyer et baux commerciaux",
  "court": "Baux",
  "texte": "Le bail est le contrat de location. Des règles particulières s’appliquent au logement et au local où s’exploite un commerce.",
  "avocats": [
   "philippe-versailles"
  ]
 }
] as Matiere[],
  mentions: {
    ordre: 'Ordre des avocats du barreau de Namur-Dinant, membre d’AVOCATS.BE (Ordre des barreaux francophones et germanophone)',
    deontologie_url: 'https://avocats.be',
    annuaire_url: 'https://avocats.be/trouver-une-avocate',
  },
};

export const description = `${site.cabinet.nom}, avocats au barreau de ${site.cabinet.barreau}, ${site.cabinet.adresse.rue} à Namur : matières, avocats et contact.`;
export const adresseLigne = () => `${site.cabinet.adresse.rue}, ${site.cabinet.adresse.cp} ${site.cabinet.adresse.commune}`;
export const telHref = () => `tel:+3281223326`;
export const carteHref = () => `https://www.openstreetmap.org/search?query=${encodeURIComponent(adresseLigne())}`;
