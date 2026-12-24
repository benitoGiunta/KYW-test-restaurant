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
// Le registre : les opérations publiées par le cabinet en 2026 (toutes datées 2026 dans les données). Totaux par type
// calculés, jamais écrits à la main.
const ANNEE_REGISTRE = [...new Set(transactions.map((t) => t.annee).filter(Boolean))].length === 1 ? transactions[0]?.annee ?? null : null;
const PLURIEL: Record<string, string> = { cession: 'cessions', acquisition: 'acquisitions', 'levée de fonds': 'levées de fonds', rapprochement: 'rapprochements', 'rachat par la direction': 'rachats par la direction' };
const parType = Object.entries(transactions.reduce((a, t) => ((a[t.operation] = (a[t.operation] ?? 0) + 1), a), {} as Record<string, number>))
  .sort((x, y) => y[1] - x[1]).map(([op, n]) => `${n} ${n > 1 ? PLURIEL[op] ?? op : op}`);
const totaux = parType.length > 1 ? `${parType.slice(0, -1).join(', ')} et ${parType.at(-1)}` : parType.join('');

export const voix = frProfond({
  accueil: {
    titre: `Transmission et levée de fonds${commune ? ` à ${commune}` : ''} : ${DOSSIERS.mot} dossiers`,
    sous: `${DOSSIERS.mot.charAt(0).toUpperCase()}${DOSSIERS.mot.slice(1)} dossiers accompagnés par ${e.nom} : soulevez un onglet pour lire son histoire.`,
    aPlat: 'Voir les dossiers à plat',
    sansEngagement: premierEntretien ? `Premier entretien ${premierEntretien}.` : null,
    tiroir: 'Dossiers de transmission',
    ouvert: 'Le dossier',
    ouvertTitre: 'Un dossier ouvert à plat',
    ouvertIntro: 'Chaque chemise du tiroir s’ouvre ainsi : ce qu’était l’entreprise, ce que le cabinet a fait, ce qui a suivi.',
    famillesTitre: 'Ce que le cabinet prend en charge',
    familles: {
      Transactions: 'Céder, reprendre, passer la main à ses enfants, ouvrir le capital : quatre projets, quatre façons de monter un dossier.',
      'Conseil financier': 'Les chiffres qui portent une transaction, et ceux que l’on suit une fois qu’elle est faite.',
    } as Record<string, string>,
    famillesLien: 'Toutes les expertises',
    registreTitre: ANNEE_REGISTRE ? `Le registre ${ANNEE_REGISTRE} : ${OPERATIONS.mot.toLowerCase()} opérations` : `${OPERATIONS.mot} opérations au registre`,
    registreIntro: `Une ligne par opération bouclée${ANNEE_REGISTRE ? ` en ${ANNEE_REGISTRE}` : ''}, et le métier de l’entreprise : ${totaux}.`,
    registreVoir: `Voir les ${OPERATIONS.n} opérations`,
    registreApercu: 7,
    associesTitre: 'Les trois associés',
    associesIntro: 'Trois associés conduisent les dossiers du cabinet, chacun avec son parcours.',
    associesMetier: {
      'David Franeau': 'Plus de vingt ans en transmission d’entreprise, en finance d’entreprise et à la tête de PME industrielles.',
      'Rémy Templier': 'Juriste d’affaires et gestionnaire de formation, diplômé en finance d’entreprise (HEC Paris), au cabinet depuis 2015.',
      'Maxime Claes': 'Ingénieur de gestion spécialisé en ingénierie financière (HEC Liège), au cabinet depuis 2018.',
    } as Record<string, string>,
    associesLien: 'Toute l’équipe du cabinet',
    invitation: 'Votre projet n’a pas encore d’onglet. Un premier contact, sans engagement, suffit à en ouvrir un.',
  },
  dossier: {
    contexte: 'Le contexte', intervention: 'L’intervention', resultat: 'Le résultat',
    fin: 'Votre dossier ?', entretien: 'Demander un entretien',
    precedent: 'Dossier précédent', suivant: 'Dossier suivant', fermer: 'Fermer le dossier',
    court: { precedent: 'Précédent', suivant: 'Suivant', fermer: 'Fermer' },
  },
  etudes: {
    titre: `${DOSSIERS.mot.charAt(0).toUpperCase()}${DOSSIERS.mot.slice(1)} dossiers à plat`,
    intro: 'Chaque chemise raconte une opération : ce qu’était l’entreprise, ce que le cabinet a fait et ce qui a suivi. Ouvrez celle qui ressemble à votre situation.',
    lire: 'Déplier le dossier',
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
    vedette: 'Un dossier de ce tiroir',
    registreType: `opérations de ce type au registre${ANNEE_REGISTRE ? ` ${ANNEE_REGISTRE}` : ''}`,
    avant: 'Avant d’en parler',
    questions: {
      cession: [
        { q: 'Faut-il prévenir l’équipe dès le départ ?', r: 'Rarement. La confidentialité protège l’entreprise tant que rien n’est signé ; le moment et la manière d’informer se décident avec le repreneur.' },
        { q: 'Vendre tout, ou une partie seulement ?', r: 'Les deux se font. Garder une part pour quelques années rassure souvent l’acquéreur et laisse au cédant un rôle dans la suite.' },
      ],
      acquisition: [
        { q: 'Faut-il déjà avoir une cible en tête ?', r: 'Non. Un portrait précis de l’entreprise recherchée suffit pour commencer ; il évite de passer du temps sur des dossiers qui n’y répondent pas.' },
      ],
      'transmission-familiale': [
        { q: 'Et si plusieurs enfants ne reprennent pas tous ?', r: 'C’est fréquent. Le montage doit alors traiter équitablement ceux qui reprennent l’entreprise et ceux qui n’y travaillent pas.' },
        { q: 'Le cédant peut-il rester dans l’entreprise ?', r: 'Oui, pour un temps et dans un rôle défini à l’avance : transmettre les relations prend souvent plus longtemps que transmettre les parts.' },
      ],
      'levee-de-fonds': [
        { q: 'Combien faut-il lever ?', r: 'Ce que le plan d’affaires justifie : un montant trop faible oblige à revenir vers les investisseurs trop tôt, un montant trop élevé coûte des parts.' },
      ],
      'conseil-financier-strategique': [
        { q: 'À quel moment faire appel à un regard extérieur ?', r: 'Quand une décision engage plusieurs années : un refinancement, une association, la scission d’une activité, un investissement lourd. Ou quand les chiffres du mois ne suffisent plus à trancher.' },
        { q: 'Faut-il un directeur financier à temps plein ?', r: 'Pas toujours. Une PME peut faire préparer un diagnostic, un reporting ou une opération de haut de bilan sans créer le poste, et garder la main sur la décision.' },
        { q: 'Qui doit être autour de la table ?', r: 'Le dirigeant d’abord, puis selon le sujet le conseil d’administration, le comptable ou la banque : chacun lit les mêmes chiffres avec ses propres questions.' },
      ],
      evaluation: [
        { q: 'Pourquoi faire évaluer son entreprise sans vouloir la vendre ?', r: 'Pour préparer une transmission à long terme, accueillir un associé, racheter les parts d’un autre, ou simplement savoir ce que l’on a construit.' },
        { q: 'Une seule méthode suffit-elle ?', r: 'Rarement. Rentabilité, actifs et transactions comparables donnent des valeurs différentes ; c’est leur rapprochement qui donne une fourchette défendable.' },
        { q: 'Que faut-il préparer ?', r: 'Les comptes des derniers exercices, une idée honnête des perspectives et la liste de ce qui appartient vraiment à l’entreprise, et de ce qui appartient au dirigeant.' },
      ],
      'montage-financier': [
        { q: 'Un plan d’affaires, pour qui ?', r: 'Pour le dirigeant d’abord : il oblige à écrire les hypothèses. Pour la banque ou l’investisseur ensuite, qui les vérifiera une à une.' },
        { q: 'Quelle différence entre financement et refinancement ?', r: 'Le premier porte un projet neuf ; le second réorganise des dettes existantes pour donner de l’air à la trésorerie ou préparer une opération.' },
        { q: 'Et si les hypothèses changent ?', r: 'Un bon modèle se met à jour en quelques minutes : on y change un taux, un délai ou un volume et l’on voit tout de suite ce qui tient encore.' },
      ],
      reporting: [
        { q: 'Combien d’indicateurs suivre ?', r: 'Peu : ceux qui changent une décision. Trésorerie, marges et écart au budget suffisent souvent à une réunion de direction mensuelle.' },
        { q: 'Faut-il un nouveau logiciel ?', r: 'Pas forcément. Un bon tableau de bord part souvent des outils déjà en place ; l’effort porte sur la définition des chiffres et le rythme de leur mise à jour.' },
        { q: 'Qui le tient à jour ?', r: 'Quelqu’un de la maison, une fois le système posé : un reporting qui dépend d’un tiers chaque mois finit par ne plus être lu.' },
      ],
    } as Record<string, { q: string; r: string }[]>,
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
      'Les conditions convenues sont vérifiées, les documents définitifs signés, le prix réglé : la propriété change de mains.',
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
    rubrique: 'Nouveau dossier',
    avertissement: 'N’envoyez aucune information confidentielle avant notre premier échange.',
    intro: 'Trois parties à remplir, dans l’ordre : qui vous êtes, votre société, ce que vous voulez entreprendre. Quelques lignes suffisent pour situer le projet.',
    groupes: [
      { id: 'vous', titre: 'Vous', champs: ['nom', 'email', 'telephone', 'fonction'], aide: 'Vos coordonnées et votre fonction dans l’entreprise : à qui répondre, et par quel moyen.' },
      { id: 'societe', titre: 'Votre société', champs: ['societe', 'taille'], aide: 'Son nom et sa taille, pour situer l’entreprise avant d’en parler plus avant.' },
      { id: 'besoin', titre: 'Votre besoin', champs: ['besoin', 'message', 'echeance', 'aide_publique'], aide: 'Ce que vous envisagez, l’horizon que vous vous donnez et l’éventuel recours à une aide publique.' },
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
