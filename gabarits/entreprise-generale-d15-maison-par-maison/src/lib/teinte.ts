// __TEINTES__ est injecté par astro.config.mjs (une couleur par photo de public/photos/).
declare const __TEINTES__: Record<string, string>;
export const teinte = (src: string) => __TEINTES__[src] ?? '#5A5148';
