// Signature de l'accueil (révision 2) : la ligne = les cinq temps de la méthode du cabinet (donnees.json `methode`),
// suivis sur un cas réel au choix (je cède / je reprends / je lève des fonds). Textes des temps : matière générique
// d'exemples.json (methode-*) ; déroulés et cas : donnees.json. Durée et livrable par temps : null au dossier.
import exemples from './client/exemples.json';
import { site } from './site';
import { expertise, references } from './metier';
import { fr } from '../lib/fr';

const methode = (site.methode ?? []) as { titre: string; texte?: string | null }[];
const matiere = (id: string) => fr((exemples as { id: string; matiere: string }[]).find((x) => x.id === id)?.matiere ?? '');
/** Première phrase d'un texte (au moins 40 caractères avant un point suivi d'une majuscule). */
export const premiere = (t: string | null | undefined) => { if (!t) return null; const m = t.match(/^(.{40,}?[.!?])\s+(?=[A-ZÀ-Ý])/); return m ? m[1] : t; };

const MATIERE = ['faq-premier-echange', 'methode-reflexion', 'methode-preparation', 'methode-mise-en-oeuvre', 'methode-bouclage'];
export const temps = methode.slice(0, 5).map((m, i) => ({
  titre: fr(m.titre.replace(/\s*\(.*\)$/, '')),
  texte: MATIERE[i] ? matiere(MATIERE[i]!) : fr(m.texte ?? ''),
}));

// Jury final 3 (F1 contenu) : le texte de chaque temps suit le projet choisi. Base : la matière de la méthode
// (exemples.json methode-*), reformulée pour l'acquéreur et pour la levée de fonds ; aucun délai ni livrable (null au dossier).
const T = temps.map((t) => t.texte);
const TEXTES: Record<string, string[]> = {
  cession: [T[0]!, T[1]!, fr('La préparation rassemble ce dont un acquéreur aura besoin pour se forger une opinion : une analyse de l’entreprise, une valorisation et des documents de présentation. Un dossier préparé limite les surprises en cours de négociation.'), T[3]!, T[4]!],
  acquisition: [T[0]!,
    fr('Avant toute démarche, il s’agit de clarifier ce que vous cherchez : quel type d’entreprise, dans quel secteur et quelle région, à quel moment, et ce que la reprise doit apporter à votre projet. Cette réflexion fixe le cap du reste du projet.'),
    fr('La préparation rassemble ce dont vous aurez besoin pour décider : l’analyse de l’entreprise visée, sa valorisation et le montage financier de la reprise. Un dossier préparé limite les surprises en cours de négociation.'),
    fr('La mise en œuvre est la phase des contacts avec le cédant, des échanges et des négociations, jusqu’à la signature des conventions. Le conseil coordonne les intervenants, avocats, comptables et banques, pour que chacun avance au même rythme.'),
    fr('Au bouclage, les conditions convenues sont vérifiées, les documents définitifs sont signés, le prix est réglé et vous prenez la tête de l’entreprise reprise.')],
  'levee-de-fonds': [T[0]!,
    fr('Avant toute démarche, il s’agit de clarifier ce que vous attendez : quel montant, pour financer quoi, quelle part du capital ouvrir et à quels partenaires. Cette réflexion fixe le cap du reste du projet.'),
    fr('La préparation rassemble ce dont un investisseur aura besoin pour se forger une opinion : une analyse de l’entreprise, une valorisation et des documents de présentation. Un dossier préparé limite les surprises en cours de discussion.'),
    fr('La mise en œuvre est la phase des contacts avec les investisseurs, des échanges et des négociations, jusqu’à la signature des conventions. Le conseil coordonne les intervenants, avocats, comptables et banques, pour que chacun avance au même rythme.'),
    fr('Au bouclage, les conditions convenues sont vérifiées, les documents définitifs sont signés, les fonds sont versés et les nouveaux actionnaires entrent au capital.')],
};

// Jury final 3 (F1 créativité, F3 contenu) : une pièce du dossier par temps, chacune tirée du seul cas suivi
// (donnees.json references et transactions) ; l'intitulé dit ce qu'est la pièce, pas ce qui s'est passé à ce temps.
const PIECES: Record<string, [string, string][]> = {
  yvelec: [
    ['Le cas', 'Yvelec, installations électriques tertiaires et industrielles, 2026.'],
    ['Le projet', 'Transmettre l’entreprise fondée en 1994 par Yves Dauginet.'],
    ['L’entreprise présentée', 'Un acteur reconnu pour son expertise technique, la qualité de ses réalisations et la confiance de ses clients.'],
    ['Les repreneurs', 'Benoît Fabry et Jan Van der Beke.'],
    ['L’issue', 'Yvelec poursuit son développement ; Yves Dauginet reste impliqué pour transmettre son expérience.'],
  ],
  'si-hbel-stassart': [
    ['Le cas', 'Groupe SI-HBEL, travaux routiers, 2026.'],
    ['Le projet', 'Acquérir Travaux Publics JM Stassart SA, nouvelle étape de son développement.'],
    ['L’entreprise visée', 'Plus de 30 ans dans la fourniture et la pose de glissières de sécurité sur routes et autoroutes.'],
    ['Rôle du cabinet', 'Conseil de l’acquéreur.'],
    ['L’issue', 'Deux spécialistes liégeois des travaux routiers réunis ; le groupe élargit son offre de services.'],
  ],
  houppe: [
    ['Le cas', 'Brasserie Houppe, brasserie, 2026.'],
    ['Le projet', 'Ouvrir son capital pour soutenir son développement.'],
    ['L’opération', 'Une augmentation de capital, soutenue par Namur Invest.'],
    ['Les investisseurs', 'Une dizaine d’investisseurs namurois entrent au capital.'],
    ['L’issue', 'Augmentation de capital bouclée ; au-delà des fonds, la brasserie mise sur l’expertise de chacun.'],
  ],
};

const CHOIX = [
  { id: 'cession', verbe: 'Je cède', cas: 'yvelec' },
  { id: 'acquisition', verbe: 'Je reprends', cas: 'si-hbel-stassart' },
  { id: 'levee-de-fonds', verbe: 'Je lève des fonds', cas: 'houppe' },
];

export const choix = CHOIX.map((c) => {
  const x = expertise(c.id);
  const r = references.find((ref) => ref.id === c.cas) ?? null;
  const pieces = r ? (PIECES[c.cas] ?? []) : [];
  return {
    id: c.id, verbe: c.verbe, nom: x?.nom ?? c.id,
    cas: r ? { id: r.id, client: r.client, secteur: r.secteur } : null,
    textes: TEXTES[c.id] ?? T,
    parTemps: temps.map((_, i) => (pieces[i] ? fr(pieces[i]![1]) : null)),
    libelles: temps.map((_, i) => (pieces[i] ? fr(pieces[i]![0]) : '')),
  };
});

/** Textes des cinq temps pour une expertise de la famille Transactions (transmission familiale : ceux de la cession). */
export const textesPour = (id: string) => TEXTES[id] ?? TEXTES.cession ?? T;
