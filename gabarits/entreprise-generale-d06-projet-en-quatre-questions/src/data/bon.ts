// Le bon de demande : questions et règles de la fiche, en clair. Aucune règle ne conclut : « peut », « à vérifier ».
export interface Choix { valeur: string; label: string }

export const travaux: Choix[] = [
  { valeur: 'construction-neuve', label: 'Construction neuve' },
  { valeur: 'renovation', label: 'Rénovation' },
  { valeur: 'extensions', label: 'Extension ou annexe' },
  { valeur: 'toiture-facade', label: 'Toiture, isolation, façade' },
  { valeur: 'interieur', label: 'Aménagement intérieur' },
  { valeur: 'exterieur', label: 'Aménagement extérieur' },
];

export const ages: Choix[] = [
  { valeur: 'plus10', label: 'Plus de 10 ans' },
  { valeur: 'moins10', label: '10 ans ou moins' },
  { valeur: 'neuf', label: 'Construction neuve' },
  { valeur: 'inconnu', label: 'Je ne sais pas' },
];

export const surfaces: Choix[] = [
  { valeur: 'moins20', label: 'Moins de 20 m²' },
  { valeur: '20a50', label: '20 à 50 m²' },
  { valeur: '50a100', label: '50 à 100 m²' },
  { valeur: 'plus100', label: 'Plus de 100 m²' },
  { valeur: 'inconnu', label: 'Je ne sais pas' },
];

export const questions = [
  { cle: 'type', numero: 1, court: 'Travaux', titre: 'Quels travaux préparez-vous ?', aide: 'Une seule réponse. Le détail vient ensuite, à la visite.' },
  { cle: 'commune', numero: 2, court: 'Commune', titre: 'Dans quelle commune ?', aide: 'Tapez le nom, puis Entrée.' },
  { cle: 'age', numero: 3, court: 'Logement', titre: 'Votre logement a-t-il plus de 10 ans ?', aide: 'L’âge compte pour certaines conditions de TVA.' },
  { cle: 'surface', numero: 4, court: 'Surface', titre: 'Quelle surface, à peu près ?', aide: 'Un ordre de grandeur suffit.' },
] as const;

export const verifications = {
  tva: 'TVA : le taux réduit peut s’appliquer sous conditions (logement privé de plus de 10 ans), à vérifier.',
  permis: 'Permis : à vérifier auprès de la commune.',
  horsListe: 'Commune hors de la zone annoncée ou non reconnue : à confirmer avec l’entreprise.',
  surface: 'Surface : à mesurer à la visite.',
  /** Une ligne par case remplie (jury 2) : la fiche dit, case après case, ce qui se vérifiera sur place. */
  metiers: {
    'construction-neuve': 'gros œuvre, toiture, menuiseries, techniques et finitions',
    renovation: 'démolition, gros œuvre, techniques et finitions, selon l’existant',
    extensions: 'fondations, gros œuvre, toiture et raccord à l’existant',
    'toiture-facade': 'couverture, isolation, façade et échafaudage',
    interieur: 'cloisons, électricité, sanitaire et finitions',
    exterieur: 'terrassement, maçonnerie et abords',
  } as Record<string, string>,
  travaux: (label: string, metiers: string) => `Travaux (${label}) : ${metiers}, à détailler et coordonner à la visite.`,
  communeConnue: (nom: string) => `Commune (${nom}) : urbanisme et permis éventuel à vérifier auprès du service communal.`,
  permisCommune: (nom: string) => `Permis : à vérifier auprès du service urbanisme de ${nom}.`,
  ageAVerifier: 'Logement : date de première occupation à vérifier, elle compte pour le taux de TVA.',
  surfaceDeclaree: (label: string) => `Surface (${label}) : ordre de grandeur, métré à la visite.`,
};

export const liensOfficiels = {
  tva: { libelle: 'SPF Finances : TVA et habitation', url: 'https://finances.belgium.be/fr/particuliers/habitation/tva' },
  territoire: { libelle: 'SPW : Territoire, urbanisme et permis en Wallonie', url: 'https://territoire.wallonie.be/fr' },
};

// Communes des provinces annoncées par l'entreprise (Namur, Hainaut, Brabant wallon) : sert à reconnaître, jamais à refuser.
const namur = 'Andenne|Anhée|Assesse|Beauraing|Bièvre|Cerfontaine|Ciney|Couvin|Dinant|Doische|Éghezée|Fernelmont|Floreffe|Florennes|Fosses-la-Ville|Gedinne|Gembloux|Gesves|Hamois|Hastière|Havelange|Houyet|Jemeppe-sur-Sambre|La Bruyère|Mettet|Namur|Ohey|Onhaye|Philippeville|Profondeville|Rochefort|Sambreville|Sombreffe|Somme-Leuze|Viroinval|Vresse-sur-Semois|Walcourt|Yvoir';
const brabantWallon = 'Beauvechain|Braine-l’Alleud|Braine-le-Château|Chastre|Chaumont-Gistoux|Court-Saint-Étienne|Genappe|Grez-Doiceau|Hélécine|Incourt|Ittre|Jodoigne|La Hulpe|Lasne|Mont-Saint-Guibert|Nivelles|Orp-Jauche|Ottignies-Louvain-la-Neuve|Perwez|Ramillies|Rebecq|Rixensart|Tubize|Villers-la-Ville|Walhain|Waterloo|Wavre';
const hainaut = 'Aiseau-Presles|Anderlues|Antoing|Ath|Beaumont|Belœil|Bernissart|Binche|Boussu|Braine-le-Comte|Brugelette|Brunehaut|Celles|Chapelle-lez-Herlaimont|Charleroi|Châtelet|Chièvres|Chimay|Colfontaine|Comines-Warneton|Courcelles|Dour|Écaussinnes|Ellezelles|Enghien|Erquelinnes|Estaimpuis|Estinnes|Farciennes|Fleurus|Flobecq|Fontaine-l’Évêque|Frameries|Frasnes-lez-Anvaing|Froidchapelle|Gerpinnes|Ham-sur-Heure-Nalinnes|Hensies|Honnelles|Jurbise|La Louvière|Le Roeulx|Lens|Les Bons Villers|Lessines|Leuze-en-Hainaut|Lobbes|Manage|Merbes-le-Château|Momignies|Mons|Mont-de-l’Enclus|Montigny-le-Tilleul|Morlanwelz|Mouscron|Pecq|Péruwelz|Pont-à-Celles|Quaregnon|Quévy|Quiévrain|Rumes|Saint-Ghislain|Seneffe|Silly|Sivry-Rance|Soignies|Thuin|Tournai';

export const communes: { nom: string; zone: string }[] = [
  { nom: 'Malonne', zone: 'province de Namur' },
  ...namur.split('|').map((nom) => ({ nom, zone: 'province de Namur' })),
  ...brabantWallon.split('|').map((nom) => ({ nom, zone: 'Brabant wallon' })),
  ...hainaut.split('|').map((nom) => ({ nom, zone: 'province de Hainaut' })),
];

// Trois photos du client par type répondu (« Projets comparables »). Clé vide : aucune réponse.
export const comparables: Record<string, string[]> = {
  '': ['photos/neuf-01.webp', 'photos/transformation-03.webp', 'photos/annexe-05.webp'],
  'construction-neuve': ['photos/neuf-01.webp', 'photos/neuf-03.webp', 'photos/neuf-07.webp'],
  renovation: ['photos/transformation-03.webp', 'photos/transformation-02.webp', 'photos/transformation-01.webp'],
  extensions: ['photos/annexe-05.webp', 'photos/annexe-04.webp', 'photos/annexe-03.webp'],
  'toiture-facade': ['photos/annexe-01.webp', 'photos/annexe-08.webp', 'photos/transformation-02.webp'],
  interieur: ['photos/sanitaire-06.webp', 'photos/sanitaire-05.webp', 'photos/sanitaire-08.webp'],
  exterieur: ['photos/exterieur-03.webp', 'photos/exterieur-05.webp', 'photos/exterieur-01.webp'],
};
