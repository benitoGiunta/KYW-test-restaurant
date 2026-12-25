// Révision final2 : « intervention » dit le rôle du cabinet (côté cédant ou acquéreur, d’après transactions[].role
// quand il existe) ; R-Medic n’a pas d’issue (resultat null). Révision 2 (jury p2) : chaque cas réécrit en trois temps (situation, intervention, issue) et en une ligne de fait
// (qui cède, qui reprend), à partir des seuls champs contexte / intervention / resultat de donnees.json. Rien
// d'ajouté : mêmes noms, mêmes dates, mêmes secteurs ; la prose de communiqué (« a eu le plaisir ») est retirée.
import { fr } from '../lib/fr';

export interface Cas { situation: string; intervention: string; issue: string | null; fait: string }
const brut: Record<string, Cas> = {
  fidusud: {
    situation: 'Société de recouvrement de créances fondée en 1976, détenue depuis deux générations par la famille Legrain et pionnière du rachat de portefeuilles de créances en Belgique dès 1980.',
    intervention: 'Conseil du cédant : la famille Legrain, dans la cession de Fidusud à Thomas Decamps.',
    issue: 'Thomas Decamps, passé par la Banque Van Breda puis par une première expérience d’entrepreneur, prend la direction opérationnelle de Fidusud.',
    fait: 'Cédant : la famille Legrain. Repreneur : Thomas Decamps.',
  },
  yvelec: {
    situation: 'Spécialiste des installations électriques tertiaires et industrielles, fondé en 1994 par Yves Dauginet.',
    intervention: 'Accompagnement de la transmission d’Yvelec à ses deux repreneurs.',
    issue: 'Benoît Fabry et Jan Van der Beke reprennent Yvelec ; Yves Dauginet reste impliqué pour transmettre son expertise et accompagner les équipes.',
    fait: 'Cédant : Yves Dauginet. Repreneurs : Benoît Fabry et Jan Van der Beke.',
  },
  synaco: {
    situation: 'Créateur, producteur et distributeur d’arômes pour l’agroalimentaire, fondé en 1983, spécialisé dans les boissons non alcoolisées, les alcools et les bières.',
    intervention: 'Conseil de la cédante, Pascale Azzam, tout au long de la cession.',
    issue: 'Geoffroy Dieu et Raphaël Mirgaux reprennent l’entreprise.',
    fait: 'Cédante : Pascale Azzam. Repreneurs : Geoffroy Dieu et Raphaël Mirgaux.',
  },
  'omega-group': {
    situation: 'Entreprise de techniques spéciales du bâtiment (chauffage, ventilation, sanitaire), active depuis plus de dix ans pour des clients professionnels et particuliers.',
    intervention: 'Aux côtés des deux parties : conduite de l’ensemble du processus de la transaction.',
    issue: 'Petros Ioannou transmet Omega Group à Jérémy Busiau par un Management Buy-Out et l’accompagne dans les premières étapes.',
    fait: 'Cédant : Petros Ioannou. Repreneur : Jérémy Busiau, par un MBO.',
  },
  'entreprises-denis': {
    situation: 'Référence depuis près de quarante ans dans la transformation et la rénovation de bâtiments, surtout publics, et dans la construction modulaire préfabriquée.',
    intervention: 'Conseil du cédant, Fabrice Nibus, dans la cession à Jérémy Monciaux.',
    issue: 'Après près de vingt ans à la tête de la société, Fabrice Nibus passe la main à Jérémy Monciaux, qui en prend la direction opérationnelle.',
    fait: 'Cédant : Fabrice Nibus. Repreneur : Jérémy Monciaux.',
  },
  'r-medic': {
    situation: 'Groupe de transport médical (médico-sanitaire, aide médicale urgente, personnes à mobilité réduite), soutenu par Sambrinvest, CBC puis Wallonie Entreprendre, qui veut poursuivre sa croissance dans son métier.',
    intervention: 'Accompagnement du groupe dans l’ouverture de son capital à Stéphane Masson.',
    issue: null, // references[].resultat est null : aucune issue (consigne du cahier).
    fait: 'Fondateurs : Stéphane Richter et Éric Romain. Nouvel associé : Stéphane Masson.',
  },
  'si-hbel-stassart': {
    situation: 'JM Stassart SA fournit et pose depuis plus de trente ans des glissières de sécurité sur les routes et autoroutes.',
    intervention: 'Conseil de l’acquéreur : le Groupe SI-HBEL, dans l’acquisition de Travaux Publics JM Stassart SA.',
    issue: 'Deux spécialistes liégeois des travaux routiers se rapprochent : SI-HBEL élargit son offre, JM Stassart garde son savoir-faire.',
    fait: 'Acquéreur : Groupe SI-HBEL. Société reprise : JM Stassart SA.',
  },
  houppe: {
    situation: 'La Brasserie Houppe ouvre son capital pour financer son développement, avec le soutien de Namur Invest.',
    intervention: 'Accompagnement de la brasserie pendant l’augmentation de capital.',
    issue: 'Une dizaine d’investisseurs namurois entrent au capital ; au-delà des fonds, la brasserie compte sur l’expertise de chacun.',
    fait: 'Augmentation de capital : une dizaine d’investisseurs namurois, avec Namur Invest.',
  },
  solidfog: {
    situation: 'Basée à Ciney, Solidfog Technologies conçoit et déploie des solutions de bio-décontamination par voie aérienne au peroxyde d’hydrogène.',
    intervention: 'Aux côtés d’Yves Marée, actionnaire fondateur, dans le rapprochement avec Devea Environnement.',
    issue: 'Solidfog rejoint Devea : les deux sociétés réunissent leurs technologies et leurs clients pour se développer à l’international.',
    fait: 'Fondateur : Yves Marée. Rapprochement avec Devea Environnement.',
  },
};
export const cas: Record<string, Cas> = Object.fromEntries(
  Object.entries(brut).map(([k, c]) => [k, { situation: fr(c.situation), intervention: fr(c.intervention), issue: c.issue ? fr(c.issue) : null, fait: fr(c.fait) }]),
);
