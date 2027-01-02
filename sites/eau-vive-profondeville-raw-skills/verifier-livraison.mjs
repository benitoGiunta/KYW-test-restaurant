// R19 (socle D5) : liste de livraison bloquante, vérifiée sur la sortie du build.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

function fichiers(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? fichiers(p) : [p];
  });
}

export default function controleLivraison() {
  return {
    name: 'verifier-livraison-raw-skills',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const racine = fileURLToPath(dir);
        const tous = fichiers(racine);
        const pages = tous.filter((f) => f.endsWith('.html'));
        const manques = [];
        if (!existsSync(join(racine, '404.html'))) manques.push('404.html absente');
        for (const f of ['favicon.png', 'apple-touch-icon.png', 'og.jpg']) if (!existsSync(join(racine, f))) manques.push(`${f} absent`);
        for (const p of pages) {
          const h = readFileSync(p, 'utf8');
          const nom = p.slice(racine.length);
          const exige = {
            'og:title': /property="og:title"/, 'og:description': /property="og:description"/, 'og:image': /property="og:image" content="https?:[^"]+og\.jpg"/,
            'og:image:width 1200': /property="og:image:width" content="1200"/, 'og:image:height 630': /property="og:image:height" content="630"/,
            'og:url': /property="og:url"/, 'og:type': /property="og:type"/, canonical: /rel="canonical"/, favicon: /rel="icon"/,
            'apple-touch-icon': /rel="apple-touch-icon"/, noindex: /name="robots" content="noindex/, 'préchargement police': /rel="preload"[^>]+woff2/,
            'pied KYW': /kyw-footer/, 'mention maquette': /Maquette KYW, certaines données sont illustratives/,
          };
          for (const [k, re] of Object.entries(exige)) if (!re.test(h)) manques.push(`${nom} : ${k}`);
          if (/fonts\.googleapis\.com/.test(h)) manques.push(`${nom} : CSS Google Fonts externe`);
          if (/<img[^>]+src="[^"]+\.(jpe?g)"/i.test(h.replace(/og\.jpg/g, ''))) manques.push(`${nom} : image JPEG servie telle quelle`);
          if (nom === 'index.html' && !/"@type":"Restaurant"/.test(h)) manques.push('index.html : JSON-LD Restaurant');
        }
        const polices = tous.filter((f) => f.endsWith('.woff2'));
        const poids = polices.reduce((s, f) => s + statSync(f).size, 0);
        if (!polices.length) manques.push('aucune police woff2');
        if (poids > 60 * 1024) manques.push(`polices ${Math.round(poids / 1024)} Ko > 60 Ko`);
        if (manques.length) throw new Error('Liste de livraison D5 (R19) incomplète :\n- ' + manques.join('\n- '));
        console.log(`[R19] livraison complète : ${pages.length} pages, polices ${Math.round(poids / 1024)} Ko`);
      },
    },
  };
}
