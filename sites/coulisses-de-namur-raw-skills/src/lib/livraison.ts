// R19 : liste de livraison bloquante. Le build échoue si un élément manque.
import { existsSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

let fait = false;
export function verifierLivraison() {
  if (fait) return;
  fait = true;
  const racine = fileURLToPath(new URL('../../', import.meta.url));
  const requis = ['public/og.jpg', 'public/favicon.svg', 'public/favicon-32.png', 'public/apple-touch-icon.png',
    'public/fonts/playwrite.woff2', 'public/fonts/figtree.woff2', 'src/pages/404.astro'];
  const manque = requis.filter((f) => !existsSync(racine + f));
  if (manque.length) throw new Error(`Livraison raw-skills incomplète, il manque : ${manque.join(', ')}`);
  const poids = ['playwrite', 'figtree'].reduce((s, f) => s + statSync(`${racine}public/fonts/${f}.woff2`).size, 0);
  if (poids > 60 * 1024) throw new Error(`Polices trop lourdes : ${poids} octets (> 60 Ko)`);
}
