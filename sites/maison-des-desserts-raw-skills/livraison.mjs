// R19 : liste de livraison bloquante. Le build échoue s'il manque un élément.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const html = (d) => readdirSync(d, { recursive: true }).filter((f) => f.endsWith('.html')).map((f) => join(d, f));
export default function livraison() {
  return {
    name: 'livraison-d5',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const out = fileURLToPath(dir);
        const erreurs = [];
        const pages = html(out);
        if (!existsSync(join(out, '404.html'))) erreurs.push('404.html absente');
        for (const f of pages) {
          const s = readFileSync(f, 'utf8');
          const p = f.replace(out, '');
          for (const m of ['og:title', 'og:description', 'og:image', 'og:url', 'og:type', 'og:image:width" content="1200', 'og:image:height" content="630'])
            if (!s.includes(m)) erreurs.push(`${p} : ${m} manquant`);
          if (!/rel="canonical"/.test(s)) erreurs.push(`${p} : canonical manquant`);
          if (!/rel="icon"/.test(s) || !/rel="apple-touch-icon"/.test(s)) erreurs.push(`${p} : favicon ou apple-touch-icon manquant`);
          if (!/application\/ld\+json[^>]*>[^<]*"Restaurant"/.test(s)) erreurs.push(`${p} : JSON-LD Restaurant manquant`);
          if (!/name="robots" content="noindex"/.test(s)) erreurs.push(`${p} : noindex manquant`);
          if (/fonts\.googleapis|fonts\.gstatic/.test(s)) erreurs.push(`${p} : CSS Google Fonts externe`);
          if (!/rel="preload"[^>]*\.woff2/.test(s)) erreurs.push(`${p} : polices non préchargées`);
          for (const m of s.matchAll(/<img[^>]+src="([^"]+)"/g))
            if (!/\.(webp|avif|svg)(\?|$)/.test(m[1]) && !m[1].includes('/kyw/')) erreurs.push(`${p} : image hors AVIF/WebP ${m[1]}`);
        }
        for (const f of ['og.jpg', 'favicon.svg', 'apple-touch-icon.png']) if (!existsSync(join(out, f))) erreurs.push(`${f} absent`);
        const polices = readdirSync(join(out, 'fonts')).filter((f) => f.endsWith('.woff2'));
        const poids = polices.reduce((n, f) => n + statSync(join(out, 'fonts', f)).size, 0);
        if (!polices.length || poids > 60 * 1024) erreurs.push(`polices woff2 : ${poids} octets (> 60 Ko)`);
        if (erreurs.length) throw new Error('Liste de livraison R19 non tenue :\n- ' + erreurs.join('\n- '));
        console.log(`[livraison-d5] ${pages.length} pages conformes, polices ${Math.round(poids / 1024)} Ko`);
      },
    },
  };
}
