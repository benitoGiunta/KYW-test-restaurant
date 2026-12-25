// d04 « La main passe » : voix de la direction et paires cédant → repreneur.
// Les noms et les verbes sont copiés de references[].resultat et references[].intervention (donnees.json) ;
// rien d'autre n'est affirmé sur les personnes.
import { frProfond } from '../lib/fr';

export interface Passation {
  ref: string;              // id de references[] (secteur, ancre d'étude de cas)
  entreprise: string;
  cede: string[];           // noms entiers, un par ligne
  roleCede: string;         // intitulé de colonne
  verbe: string;            // le témoin : verbe de la source
  reprend: string[];
  roleReprend: string;
  precision: string | null; // nuance de la source (le cédant reste, le rôle exact)
}

export const passations: Passation[] = frProfond([
  { ref: 'omega-group', entreprise: 'Omega Group', cede: ['Petros Ioannou'], roleCede: 'Omega Group', verbe: 'transmet les rênes à', reprend: ['Jérémy Busiau'], roleReprend: 'Reprend en Management Buy-Out',
    precision: 'Petros Ioannou accompagnera les premières étapes aux côtés de Jérémy Busiau.' },
  { ref: 'entreprises-denis', entreprise: 'Entreprises Denis', cede: ['Fabrice Nibus'], roleCede: 'À la tête des Entreprises Denis', verbe: 'passe la main à', reprend: ['Jérémy Monciaux'], roleReprend: 'Reprend',
    precision: 'Jérémy Monciaux prend la direction opérationnelle de Denis.' },
  { ref: 'yvelec', entreprise: 'Yvelec', cede: ['Yves Dauginet'], roleCede: 'A fondé Yvelec en 1994', verbe: 'l’entreprise est reprise par', reprend: ['Benoît Fabry', 'Jan Van der Beke'], roleReprend: 'Reprennent',
    precision: 'Yves Dauginet restera activement impliqué pour transmettre son expertise et accompagner les équipes.' },
]);

// /etudes-de-cas : l'entreprise est le sujet de la phrase « titre | verbe | repreneur » (mots des titres, interventions
// et résultats de references[] ; titre propre seulement quand l'entreprise reprise n'est pas le client).
export const casPhrases: Record<string, { titre?: string; verbe: string; repreneur: string }> = frProfond({
  fidusud: { verbe: 'cédée à', repreneur: 'Thomas Decamps' },
  yvelec: { verbe: 'reprise par', repreneur: 'Benoît Fabry et Jan Van der Beke' },
  synaco: { verbe: 'reprise par', repreneur: 'Geoffroy Dieu et Raphaël Mirgaux' },
  'omega-group': { verbe: 'transmise à', repreneur: 'Jérémy Busiau' },
  'entreprises-denis': { verbe: 'cédées à', repreneur: 'Jérémy Monciaux' },
  'r-medic': { verbe: 'ouvre son capital à', repreneur: 'Stéphane Masson' },
  'si-hbel-stassart': { titre: 'JM Stassart', verbe: 'rejoint', repreneur: 'Le Groupe SI-HBEL' },
  houppe: { verbe: 'ouvre son capital à', repreneur: 'Une dizaine d’investisseurs namurois' },
  solidfog: { verbe: 'rejoint', repreneur: 'Devea Environnement' },
});

// Études de cas (revue de collection, 3.2) : ce que Closing a fait, réduit au fait de references[].intervention
// (« a eu le plaisir », « est ravi », « est fier » retirés ; noms et objet de l'opération inchangés).
export const casFaits: Record<string, string> = frProfond({
  fidusud: 'Closing a accompagné la famille Legrain dans la cession de Fidusud à Thomas Decamps.',
  yvelec: 'Closing a accompagné la transmission d’Yvelec, spécialiste des installations électriques tertiaires et industrielles.',
  synaco: 'Closing a accompagné Pascale Azzam tout au long du processus de cession.',
  'omega-group': 'Closing a accompagné les parties et mis en œuvre l’ensemble du processus ayant conduit à la transaction.',
  'entreprises-denis': 'Closing a accompagné la cession des Entreprises Denis à Jérémy Monciaux.',
  'r-medic': 'Closing a accompagné le groupe de transport médical R-Medic dans l’ouverture de son capital à Stéphane Masson.',
  'si-hbel-stassart': 'Closing a accompagné le Groupe SI-HBEL dans l’acquisition de la société Travaux Publics JM Stassart SA.',
  houppe: 'Closing a accompagné la Brasserie Houppe dans l’ouverture de son capital.',
  solidfog: 'Closing a accompagné Yves Marée, actionnaire fondateur de Solidfog Technologies, dans son rapprochement avec Devea Environnement.',
});

// Ce qui suit l'opération quand references[].resultat est vide (R-Medic) : le fait de la source, sans bloc « issue ».
// Études de cas (jury final 3, F2 créativité) : le cédant nommé à gauche quand la source le nomme (intervention,
// contexte ou résultat de references[]), avec le verbe dont il est le sujet ; sinon l'entreprise reste le sujet.
export const casCedants: Record<string, { nom: string; verbe: string }> = frProfond({
  fidusud: { nom: 'La famille Legrain', verbe: 'cède Fidusud à' },
  synaco: { nom: 'Pascale Azzam', verbe: 'cède Synaco à' },
  yvelec: { nom: 'Yves Dauginet', verbe: 'l’entreprise est reprise par' },
  'omega-group': { nom: 'Petros Ioannou', verbe: 'transmet les rênes à' },
  'entreprises-denis': { nom: 'Fabrice Nibus', verbe: 'passe la main à' },
});

export const casApres: Record<string, string> = frProfond({
  'r-medic': 'Stéphane Masson s’associe aux actionnaires fondateurs, Stéphane Richter et Éric Romain.',
});

// Fiches : cas réel montré en avant / après dans la colonne « Avec Closing » (opération de la même nature).
export const casFiches: Record<string, string[]> = {
  cession: ['entreprises-denis'],
  acquisition: ['si-hbel-stassart'],
  'levee-de-fonds': ['houppe', 'r-medic'],
  'conseil-financier-strategique': ['r-medic'],
};

export const voix = frProfond({
  h1Sur: 'Transmission d’entreprise à Namur',
  h1: 'De main en main',
  sousTitre: 'Closing accompagne cédants et repreneurs de PME jusqu’au bouclage de l’opération.',
  entretien: 'Demander un entretien',
  passationsTitre: 'Trois passations accompagnées',
  situationsTitre: 'De quel côté de la table êtes-vous ?',
  situations: [
    { id: 'cession', titre: 'Vous cédez', texte: 'Vendre une entreprise, c’est préparer le dossier, trouver les bons acquéreurs, puis tenir la négociation jusqu’aux conventions.' },
    { id: 'acquisition', titre: 'Vous reprenez', texte: 'Une reprise commence par un profil de cible. Viennent ensuite les prises de contact, l’évaluation et le financement.' },
    { id: 'transmission-familiale', titre: 'La relève est dans la famille', texte: 'Il faut accorder trois calendriers : celui du cédant, celui du successeur et celui de l’entreprise.' },
  ],
  autresTitre: 'D’autres opérations, un même passage',
  equipeTitre: 'Ceux qui tiennent le relais',
  invitation: 'Votre entreprise changera de mains : parlons-en',
  invitationTexte: 'Projet mûri ou première réflexion : le premier entretien est sans engagement.',
});

// Texte propre à chaque fiche (voix de la direction ; matière générique d'exemples.json, sans aucun fait).
export const fiches: Record<string, string> = frProfond({
  cession: 'Une cession se prépare avant d’être annoncée. L’organisation, la place du dirigeant et la lisibilité des comptes pèsent sur l’intérêt des repreneurs : mieux vaut les regarder tôt.',
  acquisition: 'Reprendre commence par dire ce que l’on cherche : un secteur, une taille, une région, le rôle que l’on veut jouer. Les cibles se choisissent ensuite, avant toute offre.',
  'transmission-familiale': 'Transmettre à un enfant mêle l’entreprise, le patrimoine et la famille. Il faut préparer le successeur, organiser le retrait du cédant et choisir un montage adapté : vente, donation ou les deux.',
  'levee-de-fonds': 'Ouvrir son capital ou se refinancer, c’est aussi choisir avec qui l’on continue. Le dossier doit dire clairement ce que les fonds permettront.',
  'conseil-financier-strategique': 'Ces missions accompagnent la direction dans la gestion courante comme dans les grandes décisions de haut de bilan.',
  evaluation: 'La valeur d’une entreprise ne sort pas d’une formule unique : rentabilité, perspectives, actifs et attentes d’un acquéreur se croisent. Le résultat est une fourchette argumentée, base de la négociation.',
  'montage-financier': 'Un projet chiffré permet de parler aux banques et aux investisseurs avec les mêmes chiffres que vous.',
  reporting: 'Des tableaux de bord réguliers permettent de décider sur des chiffres à jour, et préparent aussi le jour où un tiers les lira.',
});

// « Avant » des fiches (jury final 3, F1 contenu) : la situation du dirigeant avant d'agir, puis ses questions.
// Voix de la direction, matière générique (exemples.json) ; aucun fait, chiffre, délai ni prix.
export const avant: Record<string, { situation: string; questions: string[] }> = frProfond({
  cession: { situation: 'Vous dirigez votre entreprise depuis des années et l’idée de la vendre s’installe : un âge, une offre reçue, l’envie d’autre chose. Rien n’est encore annoncé, ni aux équipes ni aux clients.', questions: [
    'Combien vaut-elle, et à qui pourrait-elle intéresser ?',
    'Que faut-il remettre en ordre avant d’en parler ?',
    'Comment garder les contacts confidentiels jusqu’à la signature ?',
  ] },
  acquisition: { situation: 'Vous voulez reprendre une entreprise, seul ou avec des associés, ou faire grandir la vôtre par un rachat. Les entreprises à vendre s’annoncent rarement, et les bonnes cibles ne se présentent pas d’elles-mêmes.', questions: [
    'Quel secteur, quelle taille, quelle région viser ?',
    'Comment approcher un dirigeant qui n’a rien mis en vente ?',
    'Quel prix payer, et comment financer le rachat ?',
  ] },
  'transmission-familiale': { situation: 'Un enfant ou un proche pourrait reprendre l’affaire. Le sujet revient en famille, mais personne n’a encore fixé de date, de rôle ni de prix, et les enfants qui ne reprennent pas ont aussi leur mot à dire.', questions: [] },
  'levee-de-fonds': { situation: 'Votre entreprise a un projet plus grand que sa trésorerie : un site, une machine, un marché à ouvrir. Le crédit bancaire seul ne suffira pas, ou vous envisagez de faire entrer un investisseur au capital.', questions: [
    'Combien lever, et pour financer quoi exactement ?',
    'Faut-il ouvrir le capital, et à qui ?',
    'Que voudra comprendre un investisseur avant de s’engager ?',
  ] },
  'conseil-financier-strategique': { situation: 'L’entreprise a grandi plus vite que sa fonction financière. Les chiffres arrivent tard, et une décision lourde se profile : un associé qui sort, un rachat, un refinancement.', questions: [
    'Les chiffres disponibles suffisent-ils pour décider ?',
    'Qui prépare l’opération quand il n’y a pas de directeur financier à temps plein ?',
    'Comment présenter le projet au conseil d’administration et à la banque ?',
  ] },
  evaluation: { situation: 'Une offre est arrivée, un associé veut sortir ou une transmission se prépare. Il faut un chiffre, et celui que vous avez en tête n’est pas forcément celui d’un acquéreur.', questions: [] },
  'montage-financier': { situation: 'Vous avez un projet : investir, racheter, vous développer. Il est clair dans votre tête, moins sur papier, et la banque demandera des chiffres avant de répondre.', questions: [] },
  reporting: { situation: 'Les comptes annuels arrivent des mois après la clôture et les décisions se prennent au ressenti. Les chiffres existent, mais ils sont dispersés entre la comptabilité, des tableurs et la mémoire de chacun.', questions: [] },
});

// Fiches courtes (jury final 3, F2 contenu) : quand y penser. Conseil générique, sans délai chiffré, livrable ni prix
// (données à demander au client : client/a-demander-au-client.md).
export const moments: Record<string, string> = frProfond({
  evaluation: 'Avant toute discussion de prix : une offre reçue, la sortie d’un associé, une donation ou une succession. Une valeur argumentée évite de négocier contre un chiffre posé sans méthode, d’un côté comme de l’autre.',
  'montage-financier': 'Avant le premier rendez-vous bancaire, pas après. Un plan chiffré part de vos hypothèses : ce que vous vendrez, à quel prix, avec quelles équipes et quels investissements. Il se teste ensuite contre des scénarios moins favorables, pour savoir jusqu’où le projet tient. Le même dossier sert à décider, à convaincre une banque ou un investisseur, puis à suivre le réalisé.',
  reporting: 'Le plus tôt possible, et en tout cas avant une décision lourde : un investissement, l’entrée d’un associé, une cession. Un tableau de bord se construit avec ceux qui le liront : la direction choisit les chiffres qui comptent, la comptabilité les alimente, et le rythme de lecture se décide ensemble. Un reporting utile tient sur peu de pages et se lit sans traduction, par un banquier comme par un repreneur.',
  'transmission-familiale': 'Bien avant le retrait du cédant, quand chacun peut encore choisir. Le successeur a le temps de prendre sa place auprès des équipes, des clients et des banques ; le cédant prépare son retrait et le rôle qu’il gardera ; la famille comprend le montage retenu. Une transmission préparée laisse de la marge pour corriger ce qui doit l’être.',
});

export const methodeTextes: string[] = frProfond([
  'Un premier échange, à votre rythme : où vous en êtes, ce que vous attendez.',
  'Clarifier ce que vous voulez céder ou reprendre, avec qui, à quel moment. Cette réflexion fixe le cap.',
  'Rassembler ce qu’un acquéreur ou un investisseur voudra comprendre : analyse, valorisation, documents de présentation.',
  'Les contacts, les échanges et les négociations. Avocats, comptables et banques avancent au même rythme.',
  'La signature des conventions, puis le passage effectif des clés.',
]);

export const questions: { q: string; r: string }[] = frProfond([
  { q: 'À quoi sert un premier échange ?', r: 'À comprendre votre projet, l’endroit où vous en êtes et ce que vous attendez d’un accompagnement. Vous en sortez avec une vue plus claire des étapes possibles.' },
  { q: 'Quand faut-il y penser ?', r: 'Bien avant la vente : plus la réflexion commence tôt, plus il reste de marge pour corriger ce qui peut l’être.' },
]);

// Phase 2b : le témoin des pages intérieures (verbe posé sur la ligne de partage, à la jonction).
// Études de cas : verbe de la source (titre ou intervention de references[]) ; les cinq passations reprennent le leur.
// Jury final 3 (F0) : plus d'« interlocuteur » désigné par fiche (donnees.json n'affecte aucun consultant à une
// expertise) ; l'équipe est présentée sur /cabinet.
// Le témoin des fiches est réservé aux vrais couples de noms (cas réels) : plus de « la main passe » entre « Avant » et
// « Avec Closing » (jury final 3, F2 créativité).

export const temoins = frProfond({
  expertises: 'soutenues par',
  fiche: 'la main passe',
  cabinet: 'tiennent le relais',
  contact: 'à vous la parole',
  proposition: 'en confiance',
  perdu: 'par ici',
  cas: {
    'r-medic': 'ouvre son capital à',
    'si-hbel-stassart': 'rejoint le groupe',
    houppe: 'ouvre son capital',
    solidfog: 'unit ses forces à',
  } as Record<string, string>,
});

// Périmètre des expertises sans déroulé : le résumé de la source découpé en items (mêmes mots).
export const perimetres: Record<string, { tete: string | null; items: string[] }> = frProfond({
  'conseil-financier-strategique': { tete: 'Support du Board, CEO, CFO :', items: [
    'gestion financière courante : reporting périodique, diagnostic spécifique ;',
    'opérations de « haut de bilan » : partenariat, scission, acquisition, investissement, ouverture du capital, refinancement.',
  ] },
  'montage-financier': { tete: null, items: [
    'Business plan',
    'Modélisation de projets d’investissement',
    'Analyse d’opportunité ou de faisabilité',
    'Dossier de (re)financement, de levée de fonds, de rachat d’entreprise',
  ] },
  reporting: { tete: null, items: [
    'Design et implémentation de systèmes de reporting financier',
    'Tableaux de bord de gestion',
    'Préparation de reportings périodiques',
  ] },
});

// Fiches sans déroulé ni livrables dans la source (évaluation, montage, reporting) : ce que recouvre l'expertise et une
// question fréquente, écrits depuis la matière générique d'exemples.json (faq-valeur-entreprise, methode-preparation) et
// les items du résumé ; aucun livrable, délai, format ni prix (ces données sont à demander au client).
export const precisions: Record<string, { titre: string; items: string[]; q: string; r: string }> = frProfond({
  'transmission-familiale': { titre: 'Trois calendriers à accorder', items: [
    'Celui du cédant : quand se retirer, et quel rôle garder pendant la transition.',
    'Celui du successeur : ce qu’il doit encore apprendre avant de diriger, et avec qui.',
    'Celui de l’entreprise : ses clients, ses équipes et ses banques ne changent pas de rythme pendant la passation.',
  ], q: 'Vente, donation ou les deux ?', r: 'Le montage se choisit selon la famille et le patrimoine, pas selon une formule : vendre à un enfant, lui donner, ou combiner les deux. La médiation familiale aide à ce que chacun comprenne le choix retenu, y compris les enfants qui ne reprennent pas.' },
  evaluation: { titre: 'Ce que l’évaluation croise', items: [
    'La rentabilité de l’entreprise, telle que ses comptes la montrent.',
    'Ses perspectives : ce qu’elle peut raisonnablement produire demain.',
    'Ses actifs, et ce qui tient à la personne du dirigeant.',
    'Ce qu’un acquéreur est prêt à payer, selon la raison pour laquelle il achète.',
  ], q: 'Pourquoi une fourchette plutôt qu’un chiffre ?', r: 'Parce que plusieurs méthodes se croisent et qu’aucune ne suffit seule. Une fourchette argumentée sert ensuite de base à la négociation, avec un acquéreur comme au sein d’une famille.' },
  'montage-financier': { titre: 'Les questions avant de financer un projet', items: [
    'Que coûte le projet, et comment le financer ?',
    'Que doit-il rapporter, et sous quelles hypothèses ?',
    'Que se passe-t-il si ces hypothèses ne tiennent pas ?',
  ], q: 'À qui sert le business plan ?', r: 'À vous d’abord, pour décider. Aux banques et aux investisseurs ensuite, qui liront les mêmes chiffres : c’est aussi la base d’un dossier de rachat ou de levée de fonds.' },
  reporting: { titre: 'Les questions d’un dirigeant sur ses chiffres', items: [
    'Quels chiffres suivre, et à quel rythme ?',
    'Le réalisé s’écarte-t-il du prévu, et depuis quand ?',
    'Un banquier, un associé ou un acquéreur lirait-il ces chiffres sans traduction ?',
  ], q: 'Pourquoi y penser avant une cession ?', r: 'Parce qu’un acquéreur voudra comprendre l’entreprise par ses chiffres. Des reportings tenus depuis longtemps rendent cette lecture plus simple et limitent les surprises en négociation.' },
});

// Expertises voisines : le lien est tiré du résumé ou du déroulé de la source (aucun fait ajouté).
export const voisines: Record<string, { id: string; pourquoi: string }[]> = frProfond({
  cession: [
    { id: 'evaluation', pourquoi: 'La valorisation fait partie de la préparation.' },
    { id: 'transmission-familiale', pourquoi: 'Quand le repreneur est un enfant de la famille.' },
  ],
  acquisition: [
    { id: 'evaluation', pourquoi: 'La valorisation de la cible fait partie de l’action.' },
    { id: 'montage-financier', pourquoi: 'Le financement du rachat demande un dossier chiffré.' },
  ],
  'transmission-familiale': [
    { id: 'evaluation', pourquoi: 'Vente, donation ou succession partent d’une valeur.' },
    { id: 'cession', pourquoi: 'Quand la relève n’est pas dans la famille.' },
  ],
  'levee-de-fonds': [
    { id: 'montage-financier', pourquoi: 'Le business plan ouvre la préparation.' },
    { id: 'evaluation', pourquoi: 'L’évaluation fait partie du dossier de présentation.' },
  ],
  'conseil-financier-strategique': [
    { id: 'reporting', pourquoi: 'Le reporting périodique est la part courante de ces missions.' },
    { id: 'acquisition', pourquoi: 'Une acquisition compte parmi les opérations de haut de bilan.' },
    { id: 'levee-de-fonds', pourquoi: 'L’ouverture du capital et le refinancement aussi.' },
  ],
  evaluation: [
    { id: 'cession', pourquoi: 'Avant de vendre : une fourchette pour négocier.' },
    { id: 'acquisition', pourquoi: 'Avant d’acheter : la valeur de la cible.' },
    { id: 'transmission-familiale', pourquoi: 'Avant de transmettre : une base pour la famille.' },
  ],
  'montage-financier': [
    { id: 'levee-de-fonds', pourquoi: 'Le dossier de levée de fonds en fait partie.' },
    { id: 'acquisition', pourquoi: 'Comme le dossier de rachat d’entreprise.' },
  ],
  reporting: [
    { id: 'conseil-financier-strategique', pourquoi: 'Les reportings périodiques de la direction s’y préparent.' },
    { id: 'montage-financier', pourquoi: 'Les mêmes chiffres nourrissent le business plan.' },
  ],
});

// Publication du cabinet liée à une expertise (date de ressources[], qui l'identifie sans dépendre de la typographie du titre).
export const lectures: Record<string, string[]> = {
  cession: ['2020-11-04'],
  acquisition: ['2019-09-26', '2025-11-19'],
  'levee-de-fonds': ['2025-11-19'],
  'montage-financier': ['2025-11-19'],
  evaluation: ['2019-02-10'],
};
