# Révision 1 · avocat-boudry awwwards (revue 1)

9 corrigés (3 F1, 6 F2), 0 refusé, 0 impossible. F3 hors périmètre de la révision ciblée.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-bareme | corrigé | lignes « Total cumulé » des CG art. 2, phrase sur les tranches (`data/site.ts`, `honoraires.astro`) | capture du tableau à 390 |
| F1-aide-juridique | corrigé | deux premières phrases de l'art. 13 avant la clause (`honoraires.astro`) | texte source `conditions-generales-et-tarifs.txt:133` |
| F1-adresse-mobile | corrigé | nom, barreau et adresse sous le titre du hero (`index.astro`) | bas du bloc à 386 px (390 × 844), 484 px à 320 |
| F2-barreau-accueil | corrigé | hero, `<title>` et description (`index.astro`, `Base.astro`) | dist |
| F2-insecables | corrigé | U+00A0 dans les pages et `site.ts` ; `&nbsp;` après une balise ou une expression (Astro supprimait le caractère brut) | 0 espace sécable avant `: ; ? ! % € »` dans le dist |
| F2-doublon | corrigé | accueil : une phrase et un lien vers Le cabinet, tableau retiré (`index.astro`) | dist |
| F2-tarif-rdv | corrigé | « Les autres prestations sont facturées selon les conditions générales » et lien (`rendez-vous.astro`) | dist |
| F2-petits-textes | corrigé | parcelles, en-têtes de tableau, libellés, navigation au corps de texte ; navigation mobile en 2 × 2 (`site.css`) | 0 élément visé sous 17 px à 320, 390, 1440 sur 7 pages |
| F2-cibles | corrigé | `min-height: 44px` sur les liens des registres et du pied (`site.css`) | 0 lien visé sous 44 px ; 0 débordement |

## À confirmer avec le cabinet avant envoi
Dans ses conditions générales (art. 2), la colonne « Total cumulé » des maximums ne s'additionne pas : 600 € à 3.000 €,
puis 15 % de 27.000 € devraient donner 4.650 € à 30.000 € ; le cabinet publie 4.050 € (et 36.450 € au lieu de 37.050 €
à 300.000 €). Les montants sont repris tels quels, sans correction de notre part.
