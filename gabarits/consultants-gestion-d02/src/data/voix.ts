// Toute la voix du gabarit d02 (ton éditorial, C2). Les faits viennent de donnees.json ; ici : accroches, intertitres,
// microcopie et textes génériques réécrits depuis exemples.json (sans chiffre ni promesse). fr() appliqué une fois.
import { frProfond } from '../lib/fr';
import { e } from './site';
import { cabinet, references, transactions, consultants, premierEntretien } from './metier';

// Nombres annoncés dans les textes : constantes, contrôlées au build contre les données.
const DOSSIERS = { n: 9, mot: 'neuf' };
const OPERATIONS = { n: 28, mot: 'Vingt-huit' };
const PERSONNES = { n: 11, mot: 'Onze' };
for (const [attendu, reel, nom] of [[DOSSIERS.n, references.length, 'references'], [OPERATIONS.n, transactions.length, 'transactions'], [PERSONNES.n, consultants.length, 'consultants']] as const) {
  if (attendu !== reel) throw new Error(`voix.ts : ${nom} = ${reel}, les textes annoncent ${attendu}`);
}
const commune = e.adresse?.commune ?? null;

export const voix = frProfond({
  accueil: {
    titre: `Transmission et levée de fonds${commune ? ` à ${commune}` : ''} : ${DOSSIERS.mot} dossiers`,
    sous: `${DOSSIERS.mot.charAt(0).toUpperCase()}${DOSSIERS.mot.slice(1)} dossiers accompagnés par ${e.nom} : soulevez un onglet pour lire son histoire.`,
    aPlat: 'Voir les dossiers à plat',
    sansEngagement: premierEntretien ? `Premier entretien ${premierEntretien}.` : null,
    tiroir: 'Dossiers de transmission',
    ouvert: 'Le dossier',
    famillesTitre: 'Ce que le cabinet prend en charge',
    familles: {
      Transactions: 'Céder, reprendre, passer la main à ses enfants, ouvrir le capital : quatre projets, quatre façons de monter un dossier.',
      'Conseil financier': 'Les chiffres qui portent une transaction, et ceux que l’on suit une fois qu’elle est faite.',
    } as Record<string, string>,
    famillesLien: 'Toutes les expertises',
    registreTitre: `${OPERATIONS.mot} opérations au registre`,
    registreIntro: 'Derrière les neuf dossiers, le registre du cabinet tient une ligne par opération : ce qui s’est fait, et dans quel métier.',
    associesTitre: 'Les trois associés',
    associesIntro: 'Au dos de chaque chemise, une équipe. Voici ceux qui en sont les associés.',
    associesLien: 'Toute l’équipe du cabinet',
    invitation: 'Votre projet n’a pas encore d’onglet. Un premier contact, sans engagement, suffit à en ouvrir un.',
  },
  dossier: {
    contexte: 'Le contexte', intervention: 'L’intervention', resultat: 'Le résultat',
    fin: 'Votre dossier ?', entretien: 'Demander un entretien',
    precedent: 'Dossier précédent', suivant: 'Dossier suivant', fermer: 'Fermer le dossier',
  },
  etudes: {
    titre: `${DOSSIERS.mot.charAt(0).toUpperCase()}${DOSSIERS.mot.slice(1)} dossiers à plat`,
    intro: 'Chaque chemise raconte une opération : ce qu’était l’entreprise, ce que le cabinet a fait et ce qui a suivi. Ouvrez celle qui ressemble à votre situation.',
    lire: 'Déplier',
  },
  expertises: {
    titre: 'Expertises',
    methode: 'Cinq étapes, du premier contact au bouclage',
    lien: 'Ouvrir la fiche',
  },
  fiche: {
    question: 'La question que vous posez',
    deroule: 'Le déroulé',
    cas: 'Les dossiers de ce tiroir',
    registre: 'Ouvrir le registre',
    suite: 'Poser la question au cabinet',
    approche: 'Comment le cabinet s’y prend',
    methode: 'Les cinq temps d’un dossier',
    textes: {
      cession: [
        'Vendre l’entreprise que l’on a construite se prépare longtemps avant la première offre. L’organisation, la place qu’y tient le dirigeant et la lisibilité des comptes pèsent sur ce qu’un repreneur voit. Plus la réflexion démarre tôt, plus il reste de marge pour corriger ce qui peut l’être.',
        'La valeur ne sort pas d’une formule unique. Rentabilité, perspectives, actifs, et ce qu’un acquéreur est prêt à payer : plusieurs méthodes se croisent jusqu’à une fourchette argumentée, sur laquelle la négociation s’appuie.',
      ],
      acquisition: [
        'Une reprise commence par un portrait : quel secteur, quelle taille, quelle région, et quel rôle vous voulez tenir une fois l’entreprise à vous. Viennent ensuite l’identification des cibles, puis l’analyse de celles qui répondent au portrait, avant toute offre.',
        'Une cible qui plaît se regarde à froid : ce qu’elle rapporte, ce qu’elle promet, et ce qu’il faudra financer pour la faire tourner. La négociation ne vient qu’après cette lecture, quand le dossier tient debout.',
        'Une reprise se finance aussi. Avant l’offre, il faut savoir ce que vous apportez, ce qu’une banque peut suivre et ce que l’entreprise pourra rembourser avec ses propres résultats. Le montage se construit avec le prix, pas après lui.',
        'Elle ne s’arrête pas non plus à la signature. La place de l’ancien dirigeant, l’information de l’équipe et des clients, le passage des relations de confiance : ces points se discutent avant les conventions, tant que chacun est encore à la table.',
      ],
      'transmission-familiale': [
        'Passer la main à un enfant mêle trois histoires : celle de l’entreprise, celle du patrimoine et celle de la famille. Il s’agit de préparer le successeur, d’organiser le retrait de celui qui cède, puis de choisir entre vente, donation ou un mélange des deux.',
      ],
      'levee-de-fonds': [
        'Ouvrir son capital, c’est laisser entrer quelqu’un dans l’histoire. Le dossier dit d’abord ce que l’argent doit financer, puis ce que l’entreprise vaut, enfin à qui il est raisonnable de le proposer.',
        'Un investisseur lit un plan d’affaires comme un récit qu’il peut vérifier : hypothèses, chiffres, équipe. C’est ce récit qui se met en forme avant de partir à la recherche de partenaires.',
        'Une levée de fonds n’est pas une vente : vous restez à la tête de votre entreprise et vous partagez la suite avec de nouveaux associés. Leur choix compte autant que le montant réuni.',
        'Avant d’ouvrir la porte, mieux vaut écrire ce que les parts emportent avec elles : un siège, un droit de regard, une sortie à terme. Ces points se règlent mieux tant que tout le monde s’entend, et un dossier clair évite de répondre dix fois à la même question.',
      ],
      evaluation: ['Une valeur d’entreprise se défend plus qu’elle ne se calcule : il faut pouvoir dire d’où elle vient, devant un associé, un banquier ou un repreneur.'],
      'conseil-financier-strategique': ['Certaines décisions reviennent rarement : refinancer, s’associer, scinder une activité, engager un investissement. Elles se préparent avec des chiffres à jour et un avis qui ne soit pas pris dans le quotidien de la maison.'],
      'montage-financier': ['Un projet se lit d’abord en trois lignes : ce qu’il coûte, ce qu’il rapporte et comment il se finance. La modélisation les relie et montre à quelles hypothèses le tout tient, avant qu’un banquier ne pose la question.'],
      reporting: ['Un tableau de bord utile répond vite aux questions du dirigeant : où en est la trésorerie, que deviennent les marges, quel écart avec le plan. Le reste peut attendre la réunion suivante.'],
    } as Record<string, string[]>,
  },
  cabinet: {
    titre: 'Le cabinet',
    signaletique: 'La fiche du cabinet',
    methode: 'La méthode, en cinq temps',
    etapes: [
      'Une conversation, sans engagement, pour poser le projet sur la table.',
      'Dire ce que vous voulez : céder tout ou partie, à qui, à quel moment, et ce que vous en attendez pour vous comme pour l’entreprise.',
      'Rassembler ce qu’un acquéreur ou un investisseur voudra voir : une analyse, une valorisation, des documents de présentation. Un dossier préparé réserve moins de surprises à la table.',
      'Les contacts, les échanges, les négociations, jusqu’aux signatures. Avocats, comptables et banques avancent au même pas, coordonnés.',
      null,
    ] as (string | null)[],
    equipeTitre: `${PERSONNES.mot} chemises, ${PERSONNES.mot.toLowerCase()} personnes`,
    ouvrirPersonne: 'Parcours',
  },
  contact: {
    titre: 'Demander un entretien',
    chemise: 'Entretien',
    envoyer: 'Demander un entretien',
    bureaux: 'Les bureaux',
    alternative: 'Demander plutôt une proposition écrite',
    faqTitre: 'Ce qu’on se demande avant le premier échange',
    faq: [
      { q: 'À quoi sert un premier échange ?', r: 'À comprendre votre projet, l’endroit où vous en êtes et ce que vous attendez d’un accompagnement. On y parle de l’entreprise, de vos objectifs personnels et du calendrier que vous avez en tête.' },
      { q: 'Quand commencer à préparer une cession ?', r: 'Bien avant la mise en vente : l’organisation et les comptes se mettent en ordre plus facilement quand personne n’attend la réponse.' },
      { q: 'Comment se fixe la valeur d’une entreprise ?', r: 'Par plusieurs méthodes qui se recoupent, selon la rentabilité, les perspectives, les actifs et ce qu’un acquéreur est prêt à mettre sur la table.' },
      { q: 'Par où commence une reprise ?', r: 'Par ce que vous cherchez : secteur, taille, région, rôle souhaité. Les cibles viennent après, puis leur analyse, puis seulement une offre.' },
      { q: 'Transmettre à un enfant : de quoi faut-il parler ?', r: 'De l’entreprise, du patrimoine et de la famille à la fois. Le successeur se prépare, le cédant organise son retrait, et le montage suit.' },
    ],
  },
  proposition: {
    titre: 'Demander une proposition',
    avertissement: 'N’envoyez aucune information confidentielle avant notre premier échange.',
    intro: 'Trois onglets à remplir : qui vous êtes, votre société, ce que vous voulez entreprendre. Quelques lignes suffisent pour situer le projet.',
    groupes: [
      { id: 'vous', titre: 'Vous', champs: ['nom', 'email', 'telephone', 'fonction'] },
      { id: 'societe', titre: 'Votre société', champs: ['societe', 'taille'] },
      { id: 'besoin', titre: 'Votre besoin', champs: ['besoin', 'message', 'echeance', 'aide_publique'] },
    ],
    envoyer: 'Demander une proposition',
    alternative: 'Préférer un premier entretien',
    methode: 'La suite du dossier',
    aide: 'Chèques-entreprises',
  },
  introuvable: {
    titre: 'Dossier introuvable',
    texte: 'Cette chemise est vide : l’adresse demandée ne mène à aucune page. Le tiroir de l’accueil garde les neuf dossiers du cabinet, et l’index les présente à plat, un à un. Vous pouvez aussi repartir des expertises ou appeler.',
    accueil: 'Revenir au tiroir',
    index: 'Lire les dossiers à plat',
  },
});

/** Ordre des chemises dans le tiroir (du fond vers le devant) : Yvelec en troisième position. */
export const ordreTiroir = ['fidusud', 'synaco', 'yvelec', 'omega-group', 'entreprises-denis', 'r-medic', 'si-hbel-stassart', 'houppe', 'solidfog']
  .map((id) => references.find((r) => r.id === id)!)
  .filter(Boolean);
export const dossierSouleve = 'yvelec';
export const dossierOuvert = references.find((r) => r.id === 'synaco') ?? references[0];
export const associes = consultants.filter((c) => c.role === 'Associé');
export const fusacq = cabinet.chiffres?.[0] ?? null;
