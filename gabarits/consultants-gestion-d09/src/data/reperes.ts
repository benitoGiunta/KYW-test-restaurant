// Repères rédigés par expertise (pages /expertises/[id] et /expertises) : matière générique du métier
// (exemples.json, usages faq et methode) reformulée par type de mission. Aucun fait, aucun chiffre, aucune durée,
// aucun honoraire. Chaque chaîne passe par fr() dès ce fichier (espaces avant « : ? ; »).
import { fr } from '../lib/fr';

export interface Reperes {
  /** Explication de chaque temps du déroulé, par nom de temps (« Préparation », « Action »). */
  temps?: Record<string, string>;
  /** Paragraphes de lecture, pour les expertises sans déroulé. */
  lecture?: string[];
  /** Trois points regardés avec le dirigeant : [titre, texte]. */
  points: [string, string][];
}

const brut: Record<string, Reperes> = {
  cession: {
    temps: {
      'Préparation': 'Le premier temps réunit la réflexion stratégique et le diagnostic pré-cession, puis la valorisation de l’entreprise et les documents de présentation remis aux repreneurs.',
      Action: 'Viennent ensuite la recherche d’acquéreurs, la prise de contact, la coordination du processus de cession, les négociations et les conventions. Chaque étape fait intervenir d’autres conseils : avocat, comptable, banque de l’acheteur.',
    },
    points: [
      ['Le profil des repreneurs', 'Concurrent, investisseur, cadre de la maison ou repreneur individuel : chacun regarde autre chose et ne lit pas le dossier de la même façon.'],
      ['La discrétion', 'Dans une cession, le personnel, les clients et les fournisseurs ne devraient pas apprendre la vente par la rumeur : la confidentialité se pose dès le premier contact.'],
      ['Ce que vous voulez après', 'Partir vite, accompagner le repreneur un temps ou garder une part : chaque choix change la liste des acquéreurs à approcher.'],
    ],
  },
  acquisition: {
    temps: {
      'Préparation': 'Le ciblage traduit votre projet en critères vérifiables. Chaque société repérée passe ensuite au crible de ces critères, et la pré-évaluation écarte tôt celles qui ne tiendraient pas la route.',
      Action: 'Nous prenons les premiers contacts pour vous. Viennent ensuite la valorisation de la cible et le financement, préparé en parallèle des négociations pour être prêt au moment des conventions.',
    },
    points: [
      ['Votre rôle après la reprise', 'Diriger seul, avec l’équipe en place ou aux côtés du cédant pendant une transition : la réponse change les cibles à retenir.'],
      ['La capacité de financement', 'Apport, crédit bancaire ou investisseurs à vos côtés : le montage se pense avant l’offre, pas après.'],
      ['Ce que le cédant attend', 'Un vendeur ne regarde pas que le prix. La suite réservée à son personnel et à son nom pèse souvent autant dans sa décision.'],
    ],
  },
  'transmission-familiale': {
    temps: {
      'Préparation': 'Trois calendriers se posent côte à côte : celui du parent qui se retire, celui de l’enfant qui reprend et celui de l’entreprise, avec ses clients et son équipe. Les faire coïncider est le premier travail. Viennent ensuite les questions que chaque famille se pose : vendre, donner ou combiner les deux, et à quel moment en parler au personnel ?',
      Action: 'Quand une partie de la famille reste hors de l’entreprise, la médiation aide chacun à trouver sa place. Le montage se construit ensuite avec vos conseils, jusqu’à l’acte de vente, de donation ou de succession.',
    },
    points: [
      ['La préparation du successeur', 'Reprendre une direction s’apprend : responsabilités confiées pas à pas, relations avec les clients, les banques et les fournisseurs présentées tôt.'],
      ['Le retrait du parent', 'Rester présent un temps, garder un rôle ou partir à une date fixée : le choix se dit clairement, pour l’équipe comme pour la famille.'],
      ['L’équilibre entre enfants', 'Celui qui reprend et ceux qui ne reprennent pas doivent pouvoir s’y retrouver. Le montage en tient compte dès le départ.'],
    ],
  },
  'levee-de-fonds': {
    temps: {
      'Préparation': 'Le business plan dit où va l’entreprise et ce que l’argent levé permettra d’y faire. L’évaluation fixe ce que vaut la société avant l’entrée des fonds, et le dossier de présentation met le tout en forme pour un investisseur.',
      Action: 'Nous cherchons les fonds et les partenaires qui conviennent au projet, puis organisons les rencontres. Les négociations portent autant sur le montant que sur la place laissée à chacun dans les décisions, jusqu’aux conventions.',
    },
    points: [
      ['Le montant juste', 'Lever trop peu oblige à recommencer ; lever trop ouvre le capital sans raison. Le besoin se calcule à partir du plan, étape par étape.'],
      ['Le type de partenaire', 'Investisseur financier, industriel du secteur, fonds public ou proches : chacun apporte autre chose que de l’argent et demande autre chose en retour.'],
      ['Votre place demain', 'Ouvrir le capital change la manière de décider. Mieux vaut en parler avant la première rencontre qu’au moment de signer.'],
    ],
  },
  'conseil-financier-strategique': {
    lecture: [
      'Le dirigeant d’une PME porte souvent seul les questions financières, entre deux urgences commerciales. Un regard extérieur aide à poser les chiffres, à comparer les options et à préparer les décisions qui engagent la société pour longtemps.',
      'L’appui peut être ponctuel, sur une décision précise, ou suivi, aux côtés d’un conseil d’administration ou d’un directeur financier déjà en place.',
      'Rien n’oblige à attendre une opération pour en parler : un résultat qui recule, une banque qui pose des questions ou un associé qui veut sortir sont déjà de bonnes raisons d’ouvrir le dossier.',
    ],
    points: [
      ['Lire la situation', 'Rentabilité, trésorerie, endettement : un diagnostic précis avant de trancher.'],
      ['Comparer les voies', 'Partenariat, refinancement ou ouverture du capital : chaque option est posée avec ses conséquences pour la société et pour ses actionnaires.'],
      ['Préparer le conseil', 'Des documents clairs, pour que les administrateurs décident en connaissance de cause.'],
    ],
  },
  evaluation: {
    lecture: [
      'Une valorisation sert rarement à une seule chose : préparer une vente, accueillir un associé, organiser une transmission, régler le départ d’un actionnaire ou simplement savoir où l’on en est.',
      'Le chiffre final compte moins que le raisonnement qui le porte. Un acheteur, un banquier ou un associé discutera chaque hypothèse ; elles doivent pouvoir se défendre une à une.',
      'Le cabinet retient, parmi les méthodes de valorisation, celles qui conviennent à l’entreprise ou à la branche d’activités concernée.',
    ],
    points: [
      ['Les comptes retraités', 'Les éléments exceptionnels ou propres au dirigeant sont mis à part, pour lire la rentabilité que verrait un repreneur.'],
      ['Les perspectives', 'Ce que l’entreprise peut raisonnablement produire demain, et ce qui la rend fragile.'],
      ['Le marché', 'Ce que des acheteurs comparables acceptent de payer pour ce type d’activité.'],
    ],
  },
  'montage-financier': {
    lecture: [
      'Un investissement, un rachat ou un refinancement se défend devant un banquier ou un investisseur avec des chiffres qui tiennent ensemble. Le business plan raconte le projet ; le modèle financier montre ce qu’il rapporte et ce qu’il coûte.',
      'Un dossier bien construit sert plus d’une fois : il prépare la rencontre avec la banque, éclaire un conseil d’administration et devient la référence pour suivre le projet une fois lancé.',
      'Les questions qui reviennent avant un tel dossier : le projet se finance-t-il par la société seule ou faut-il un partenaire ? Quelle part de risque la banque acceptera-t-elle de porter ? Quels chiffres faudra-t-il suivre une fois le projet lancé pour vérifier qu’il tient ses promesses ?',
    ],
    points: [
      ['L’opportunité', 'Le projet vaut-il d’être mené, et à quelles conditions ?'],
      ['La faisabilité', 'Les ressources, le calendrier et les risques, posés noir sur blanc avant d’engager la société.'],
      ['Le financement', 'La part de fonds propres, de crédit ou d’investisseurs que la société peut porter sans s’étrangler.'],
    ],
  },
  reporting: {
    lecture: [
      'Quand les résultats ne se lisent qu’à la clôture des comptes, il est souvent trop tard pour réagir. Un reporting régulier rapproche le chiffre de la décision.',
      'Les questions qui reviennent : quels chiffres regarder chaque mois, qui les prépare, et comment les présenter pour qu’un associé, un banquier ou un repreneur les lise sans explication ? Un bon tableau de bord répond aussi à une question simple : la trésorerie tiendra-t-elle les prochains mois ?',
    ],
    points: [
      ['Les bons indicateurs', 'Marge, trésorerie, carnet de commandes : quelques chiffres choisis pour votre activité, pas une liste sans fin.'],
      ['Le rythme', 'Mensuel ou trimestriel, selon ce que vos décisions demandent.'],
      ['La lecture', 'Un tableau de bord qui se comprend sans son auteur, par vous comme par votre banquier.'],
    ],
  },
};

export const reperes: Record<string, Reperes> = Object.fromEntries(
  Object.entries(brut).map(([id, r]) => [id, {
    temps: r.temps ? Object.fromEntries(Object.entries(r.temps).map(([k, v]) => [k, fr(v)])) : undefined,
    lecture: r.lecture?.map(fr),
    points: r.points.map(([t, v]) => [fr(t), fr(v)] as [string, string]),
  }]),
);
