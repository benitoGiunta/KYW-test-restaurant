// Espaces insécables typographiques (français) appliquées aux nœuds de texte du HTML construit.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const NB = ' ';
const fix = (t) => t
  .replace(/ ([:;?!»])/g, NB + '$1')
  .replace(/(«) /g, '$1' + NB)
  .replace(/(\d) (€|h\b)/g, '$1' + NB + '$2')
  .replace(/(\d) \/ (€)/g, '$1' + NB + '/' + NB + '$2');

async function* walk(d) {
  for (const e of await readdir(d, { withFileTypes: true })) {
    const p = join(d, e.name);
    if (e.isDirectory()) yield* walk(p); else if (p.endsWith('.html')) yield p;
  }
}

export default function nbsp() {
  return {
    name: 'nbsp-fr',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        for await (const f of walk(fileURLToPath(dir))) {
          const html = await readFile(f, 'utf8');
          // saute <script>, <style>, <svg> ; ne touche que le texte entre balises
          const out = html.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>)/).map((seg, i) =>
            i % 2 ? seg : seg.replace(/>([^<]+)</g, (m, t) => '>' + fix(t) + '<')).join('');
          if (out !== html) await writeFile(f, out);
        }
      },
    },
  };
}
