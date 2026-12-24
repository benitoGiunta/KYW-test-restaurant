// d15 : questions du premier échange (exemples.json, usage « faq » ; rien de la liste interdit_d_ajouter).
import { fr } from '../lib/fr';
import type { QR } from './types';

const qr = (q: string, r: string): QR => ({ q: fr(q), r: fr(r) });

export const questions: QR[] = [
  qr('À quoi sert le premier échange ?', 'À comprendre votre projet, où vous en êtes et ce que vous attendez d’un accompagnement. On parle de l’entreprise, de vos objectifs personnels et du calendrier que vous imaginez. Vous repartez avec une vue plus nette des étapes possibles.'),
  qr('Faut-il un projet déjà arrêté ?', 'Non. Une réflexion à peine entamée suffit : c’est souvent le moment où une conversation aide le plus à trier les pistes.'),
  qr('Que puis-je envoyer avant de nous voir ?', 'Quelques lignes sur l’entreprise et sur ce que vous envisagez. Gardez les chiffres sensibles et les noms pour plus tard.'),
];
