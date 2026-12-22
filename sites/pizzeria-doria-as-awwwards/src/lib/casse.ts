// Ingrédients en casse de phrase (« Tomate San Marzano, fior di latte, basilic ») au lieu de la casse de titre de la
// carte source. Les noms propres et marques en tête d'élément gardent leur majuscule. Aucun mot n'est changé.
const PROPRES = new Set(['Bufala', 'Campari', 'Grana', 'Martini', 'Pouilles', 'Pesca', 'Aperol', 'Philomène', 'Vulpio', 'Eggusto', 'San']);
export const casse = (texte: string) =>
  texte
    .split(/(,\s*)/)
    .map((el, i) => {
      if (i === 0 || /^,/.test(el)) return el;
      const mot = el.split(/[\s'’-]/)[0];
      if (PROPRES.has(mot) || !/^[A-ZÀ-ÖØ-ÞŒ][a-zà-öø-ÿœ]/.test(el)) return el;
      return el.charAt(0).toLocaleLowerCase('fr') + el.slice(1);
    })
    .join('');
