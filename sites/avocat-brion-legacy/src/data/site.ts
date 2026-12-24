// Source : data/avocats/avocat-brion/{donnees.json,dossier.md,site-actuel/textes}. Rien d’autre.
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const lien = (p = '') => base + p;
export const cabinet = {
  nom: 'Yvon Brion',
  rue: 'Chaussée de Charleroi 63/002',
  ville: '5000 Namur',
  tel: { texte: '081/73.68.78', href: 'tel:+3281736878' },
  gsm: { texte: '0475/28.62.78', href: 'tel:+32475286278' },
  fax: '081/73.40.31',
  emails: ['info@avocat-brion.be', 'yb@avocat-brion.be'],
  bce: '0818.343.765',
  itineraire: 'https://www.google.com/maps/search/?api=1&query=Chauss%C3%A9e+de+Charleroi+63%2C+5000+Namur',
};
export const nav = [
  { href: 'le-cabinet/', nom: 'Votre avocat' },
  { href: 'matieres/', nom: 'Compétences' },
  { href: 'deontologie/', nom: 'Déontologie' },
  { href: 'plan-dacces/', nom: 'Plan d’accès' },
  { href: 'contact/', nom: 'Contact' },
];
export const matieres: { nom: string; predilection?: boolean; page?: string }[] = [
  { nom: 'Droit de la famille', predilection: true, page: 'droit-de-la-famille/' },
  { nom: 'Droit du divorce', predilection: true, page: 'droit-du-divorce/' },
  { nom: 'Droit pénal', predilection: true },
  { nom: 'Droit des étrangers' },
  { nom: 'Droit des successions' },
  { nom: 'Droit de la jeunesse' },
  { nom: 'Droit du roulage (circulation routière)' },
  { nom: 'Droit des saisies' },
  { nom: 'Droit des assurances et responsabilités' },
  { nom: 'Recouvrement de créances' },
];
export const textes = {
  devise: 'Une relation basée sur l’écoute, la confiance et l’efficacité',
  famille: 'En droit de la famille, la collaboration entre parents est recommandée, notamment par la médiation, de plus en plus préconisée par les Juges aux affaires familiales, pour tenter de résoudre les conflits.',
  divorce: 'La décision d’introduire une procédure de divorce est toujours une démarche difficile à engager. Que ce soit à l’amiable ou par voie contentieuse, le divorce sera introduit devant le Tribunal de la Famille et de la jeunesse compétent.',
  presentation: 'Au fil des années, Maître Yvon Brion a acquis des compétences pluridisciplinaires tout en gardant un cabinet à taille humaine, proche de ses clients et de leurs besoins spécifiques.',
  histoire: 'C’est en 1971 qu’Yvon Brion obtint le diplôme de Docteur en droit au terme d’études en droit à l’université de Leuven. La même année, il intègre le Barreau de Namur où il mène depuis une carrière d’avocat dans de multiples disciplines.',
  territoire: 'Le cabinet ne dispose d’aucune limite géographique et intervient devant les divers tribunaux en Belgique, mais peut également représenter ses clients en France et au Grand-Duché de Luxembourg.',
  dossier: [
    { t: 'En concertation', p: 'Les décisions se prennent en concertation avec vous.' },
    { t: 'Avec votre accord', p: 'Les actes de procédure sont accomplis après votre validation.' },
    { t: 'En vous tenant au courant', p: 'Vous êtes tenu régulièrement au courant de l’état d’avancement de votre dossier.' },
  ],
  protection: 'Avant toute démarche, Maître Yvon Brion examine avec vous l’éventuelle prise en charge des frais par votre assurance en protection juridique et se charge des mesures à prendre pour en obtenir l’intervention.',
};
