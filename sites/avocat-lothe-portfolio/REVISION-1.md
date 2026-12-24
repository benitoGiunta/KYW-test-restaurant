# Révision 1 · avocat-lothe portfolio

| Finding | Décision | Changement (fichier) | Preuve |
|---|---|---|---|
| F0-1 | corrigé | Lien vers le PDF du code en vigueur au 30/04/2026 sur avocats.be (`src/data/site.ts`, libellé dans `mentions.astro`) | curl : 200 application/pdf ; 15 occurrences dans dist (mentions et pieds) |
| F1-1 | corrigé | Sous 640 px de haut : affiches en flux, ni panneau ni aimantation, remontage au franchissement du seuil (`signature.css`, `base.css`, `motion/panneau.ts`) | 375x548, 320x568, 640x400, 844x390 : vue `static`, aucun chevauchement ni débordement ; 1440x900 et 390x844 : `sticky` ; redimensionnement 900, 500, 900 correct |
| F1-2 | corrigé | Liste des documents reprise de `site-actuel/textes/aide.txt` (« bénéfice » et « social » du texte source corrigés) | « personnes majeures » x2, « CPAS et de l’ONEM » |
| F2-1 | corrigé | En-tête « Pierre Lothe, avocat », surtitre en gras, marque « Mail » sur Contact | captures 320/390/768, sans débordement |
| F2-2 | corrigé | Surtitre et adresse sur la première affiche seulement (`index.astro`) | grep dist et captures |
| F2-3 | corrigé | Description propre à Mentions, Rendez-vous, 404 ; séparateur « · » sur les matières | 14 descriptions distinctes sur 14 pages |
| F2-4 | corrigé | « Situations et juridictions » (`index.astro`) | grep dist |

- Effet de bord traité : le surtitre agrandi et la première affiche chargée passaient sous l'en-tête sur téléphone court ; resserrage dans `base.css`, mesuré de 320x660 à 390x844 sans chevauchement. Sous 341 px de large et 701 px de haut, le chiffre de la première affiche est masqué.
- F3 non traités (hors périmètre). Les deux liens restants vers la racine avocats.be sont le lien d'information de l'aide juridique, pas le renvoi déontologique.
- À trancher avant publication (inchangé) : téléphone en conflit entre le site du cabinet et la BCE.
