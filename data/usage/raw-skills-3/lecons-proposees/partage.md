# Leçons proposées · partage · raw-skills (run 3)
- 2027-01-01 · construction phase 1 : `<Picture formats={['avif','webp']}>` d'astro:assets émet un `<img>` de repli en JPEG, que `verifier-livraison.mjs` compte comme image non AVIF/WebP ; ajouter `fallbackFormat="webp"` dans le composant d'image dès la phase 1.
- 2027-01-01 · construction phase 1 : Syncopate 700 + Spectral 400 + Spectral italique = 62 Ko, au-dessus du plafond R19 de 60 Ko ; prévoir deux fichiers seulement (pas d'italique) quand la voix d'affiche est une police large.
