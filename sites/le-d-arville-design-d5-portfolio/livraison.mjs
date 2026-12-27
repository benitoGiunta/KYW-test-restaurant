// R19 : liste de livraison bloquante. Le build échoue s'il manque un élément.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export default function livraison() {
  return {
    name: 'd5-livraison',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const racine = fileURLToPath(dir);
        const erreurs = [];
        const html = [];
        const parcours = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); statSync(p).isDirectory() ? parcours(p) : p.endsWith('.html') && html.push(p); });
        parcours(racine);
        if (!existsSync(join(racine, '404.html'))) erreurs.push('404.html absente');
        for (const f of ['og.jpg', 'favicon.svg', 'favicon-32.png', 'apple-touch-icon.png']) if (!existsSync(join(racine, f))) erreurs.push(`${f} absent`);
        for (const p of html) {
          const t = readFileSync(p, 'utf8');
          const n = p.replace(racine, '');
          for (const m of ['og:title', 'og:description', 'og:image', 'og:url', 'og:type', 'og:image:width', 'rel="canonical"', 'rel="apple-touch-icon"', 'name="robots" content="noindex"', 'application/ld+json', 'Maquette KYW, certaines données sont illustratives', 'rel="preload" href="']) if (!t.includes(m)) erreurs.push(`${n} : ${m} manquant`);
          if (/fonts\.googleapis|fonts\.gstatic/.test(t)) erreurs.push(`${n} : police Google externe`);
          if (/<img[^>]+src="[^"]+\.(jpe?g|png)"/i.test(t.replace(/kyw-signature[^"]*/g, ''))) erreurs.push(`${n} : image non AVIF/WebP`);
          if (!/"@type":"Restaurant"/.test(t)) erreurs.push(`${n} : JSON-LD Restaurant absent`);
        }
        const polices = join(racine, 'fonts');
        const poids = existsSync(polices) ? readdirSync(polices).filter((f) => f.endsWith('.woff2')).reduce((s, f) => s + statSync(join(polices, f)).size, 0) : 0;
        if (!poids) erreurs.push('aucune police woff2');
        if (poids > 60 * 1024) erreurs.push(`polices ${Math.round(poids / 1024)} Ko > 60 Ko`);
        if (erreurs.length) { erreurs.forEach((e) => logger.error(e)); throw new Error(`Livraison D5 incomplète (${erreurs.length})`); }
        logger.info(`livraison D5 : ${html.length} pages conformes, polices ${Math.round(poids / 1024)} Ko`);
      },
    },
  };
}
