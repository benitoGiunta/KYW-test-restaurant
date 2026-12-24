// Un repère par expertise, rédigé à partir d'exemples.json (matière générique du métier, sans fait sur le cabinet),
// dans la voix du gabarit. Aucun chiffre, aucun délai, aucune promesse.
import { fr } from '../lib/fr';

const r = (titre: string, questions: string[], ...texte: string[]) => ({ titre: fr(titre), texte: texte.map((t) => fr(t)), questions: questions.map((t) => fr(t)) });

export const reperes: Record<string, { titre: string; texte: string[]; questions: string[] }> = {
  cession: r('Commencer tôt',
    ['Qu’est-ce qui doit survivre à votre départ : le nom, les emplois, le site ?', 'Voulez-vous partir à la signature ou accompagner celui qui reprend ?', 'Qui, parmi vos proches et vos associés, doit être dans la confidence ?'],
    'On ne vend pas une entreprise le jour où l’on décide de vendre. L’organisation, la place du dirigeant et la clarté des comptes comptent pour un repreneur.',
    'Plus la réflexion démarre en amont, plus il reste de place pour corriger ce qui peut l’être.'),
  acquisition: r('Savoir ce que l’on cherche',
    ['Cherchez-vous un métier que vous connaissez ou un complément au vôtre ?', 'Comptez-vous diriger vous-même ou confier les clés à quelqu’un ?', 'Quelle part du prix pouvez-vous porter sans étouffer l’activité ?'],
    'Reprendre, c’est d’abord choisir : un métier, une taille, une région, un rôle à tenir.',
    'Les cibles viennent ensuite, et l’analyse de celles qui correspondent précède toute offre.',
    'Une cible qui ne coche pas tout peut rester la bonne si l’écart est connu et chiffrable avant de signer. L’important est de savoir d’avance ce sur quoi vous ne transigerez pas, et de le garder sous les yeux quand la négociation s’échauffe.'),
  'transmission-familiale': r('Trois affaires à la fois',
    ['Qui reprend, et qui dans la famille ne reprend pas ?', 'Que doit garder celui qui cède pour vivre ensuite ?', 'Comment les autres enfants sont-ils traités ?'],
    'Passer la main à un enfant touche à l’entreprise, au patrimoine et à la famille. Aucune de ces trois affaires ne se règle sans les deux autres.',
    'Il faut préparer celui qui reprend, organiser le retrait de celui qui part et choisir la forme : vente, donation ou les deux.'),
  'levee-de-fonds': r('Un dossier qui tient',
    ['À quoi servira chaque euro levé ?', 'Quelle part du capital et des décisions acceptez-vous de partager ?', 'Que se passe-t-il si les fonds arrivent plus tard que prévu ?'],
    'Un investisseur lit un projet avant d’écouter un dirigeant. Le plan, les besoins et l’usage des fonds doivent se répondre.',
    'Le choix du partenaire engage autant que le montant : il entre au capital et dans les décisions.',
    'Dette, capital ou mélange des deux : chaque source a son prix, ses garanties et son mot à dire. Lever trop peu oblige à recommencer au mauvais moment ; lever trop dilue sans nécessité. Le besoin se calcule avant la première rencontre, puis se défend.'),
  'conseil-financier-strategique': r('Décider avec des chiffres',
    ['Quelle décision vous occupe en ce moment ?', 'Quels chiffres avez-vous sous la main pour la prendre ?', 'Qui doit l’approuver : associés, conseil, banquier ?'],
    'Une scission, un partenariat, un refinancement changent la forme de l’entreprise pour longtemps.',
    'Avant de trancher, il faut voir ce que chaque voie demande en trésorerie, en dette et en capital.'),
  evaluation: r('Une fourchette, pas un chiffre magique',
    ['Pourquoi chercher la valeur maintenant : vente, entrée d’un associé, succession ?', 'Quels éléments du bilan ne servent pas à l’activité ?', 'Le résultat dépend-il d’une personne, d’un client, d’un contrat ?'],
    'Aucune formule ne donne seule la valeur d’une entreprise : elle tient à sa rentabilité, à ses perspectives, à ses actifs et à ce qu’un acquéreur accepte de payer.',
    'Plusieurs approches se croisent jusqu’à une fourchette argumentée, qui ouvre la négociation.'),
  'montage-financier': r('Éprouver le projet sur papier',
    ['Quel investissement ou quel rachat voulez-vous éprouver ?', 'Quelle hypothèse, si elle cède, met le projet en danger ?', 'À qui le modèle sera-t-il présenté ?'],
    'Un modèle met à plat les hypothèses : ce qu’il faut investir, ce que cela rapporte, ce qui casse si les ventes tardent.',
    'Un banquier ou un investisseur y cherchera d’abord la cohérence.'),
  reporting: r('Voir venir',
    ['Quels chiffres regardez-vous chaque mois, et lesquels vous manquent ?', 'Combien de temps passe entre la clôture et la lecture ?', 'Qui doit agir quand un indicateur décroche ?'],
    'Un tableau de bord utile tient sur peu de lignes : la marge, la trésorerie, les engagements.',
    'Des chiffres lus à rythme régulier laissent le temps de corriger avant que l’écart ne pèse.'),
};

// Les temps de la méthode : titres du dossier ; phrases tirées d'exemples.json (usage methode), sans durée ni livrable.
export const gloses: Record<string, string> = {
  'Bouclage (le « closing »)': fr('Les conditions convenues sont vérifiées, les documents définitifs signés, le prix réglé : la propriété change de mains.'),
  'Réflexion': fr('Céder tout ou partie, à qui, à quel moment, et ce que vous en attendez pour vous comme pour l’entreprise : le cap se fixe ici.'),
  'Préparation': fr('Analyse, valorisation, documents de présentation : ce qu’un acquéreur ou un investisseur devra lire pour se décider.'),
  'Mise en œuvre': fr('Contacts, échanges, négociations jusqu’aux conventions. Nous faisons avancer au même pas avocats, comptables et banques.'),
};
export const glose = (titre: string): string | null => gloses[titre.replace(/\u00A0/g, ' ')] ?? null;
