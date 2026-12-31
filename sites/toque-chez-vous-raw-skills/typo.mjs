// Typographie française : U+00A0 avant « ? ! : ; » » et après « « » dans les textes du HTML construit.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const NBSP = '\u00a0';
const corrige = (t) => t.replace(/ (?=[?!:;»])/g, NBSP).replace(/« /g, '«' + NBSP);
export default {
  name: 'typo-fr',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const racine = fileURLToPath(dir);
      for (const f of await readdir(racine, { recursive: true })) {
        if (!f.endsWith('.html')) continue;
        const html = await readFile(racine + f, 'utf8');
        // Les balises, scripts et styles (indices impairs) restent intacts.
        const morceaux = html.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>)/);
        await writeFile(racine + f, morceaux.map((m, i) => (i % 2 ? m : corrige(m))).join(''));
      }
    },
  },
};
