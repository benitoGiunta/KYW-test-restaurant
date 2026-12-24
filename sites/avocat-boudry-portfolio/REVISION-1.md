# Révision 1 · avocat-boudry portfolio

11 findings F0, F1, F2 corrigés, 0 refusé, 0 impossible. F3 non traités (hors liste). Build OK (12 pages).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrigé | « Jean BOUDRY Avocats » dans la marque, le rideau, le fil d'Ariane ; nom sur sa ligne en mobile (`Header.astro`, `Base.astro`, `matieres/[id].astro`, `base.css`) | captures 320/390/1101/1440 ; grep « Dossier Boudry » : 0 dans dist |
| F0-2 | corrigé | phrase des tranches cumulées (`Bareme.astro`), « du bon résultat obtenu » (`site.ts`), totaux non publiés, écart noté dans `RAPPORT.md` | grep dist/honoraires |
| F0-3 | corrigé | `method="dialog"`, bouton `disabled` activé par le script, `<noscript>` avec téléphone et e-mail (`Fiche.astro`) | sans JS : clic et Entrée ne changent pas l'URL, noscript affiché ; avec JS : bouton actif |
| F1-1 | corrigé | en-tête à la ligne sous 640 px (`base.css`) | débordement 0 à 320, 360, 390, 768, 1101, 1280, 1440 px sur 8 pages |
| F1-2 | corrigé | `--t-s` et `--t-body` à 17 px mini, `--t-xs` 14 px, situations et familles à 17 px (`tokens.css`, `base.css`) | à 390 px, sous 17 px : onglets (masqués) et légende du logo (14 px) ; kyw-footer non mesuré |
| F2-1 | corrigé | plus de `stroke-dasharray` sur les annotations, révélation par `clip-path` ; rideau sans `non-scaling-stroke` (`base.css`, `annot.ts`) | capture § 1 et § 3 à 1440 : traits complets |
| F2-2 | corrigé | premier écran sans numéro, § 3 sur la section honoraires ; § 6.1 sur `/ouvrir-un-dossier/` | folio masqué en haut, puis § 1, § 3, § 5 au défilement |
| F2-3 | corrigé | onglets en 44 × 44 px (`base.css`) | mesure 44x44 |
| F2-4 | corrigé | table de libellés accentués (`Fiche.astro`) | corps du mailto relevé |
| F2-5 | corrigé | durées réduites (`feuille.ts`) | clic à page visible : 1,05 s en local, 1440 px |
| F2-6 | corrigé | trois notes de marge retirées (`index.astro`, `ouvrir-un-dossier.astro`) | accueil : « y compris le samedi » 2 fois (hero, pied) |

Non revérifié ici (revue suivante) : audit axe, performance, console sur toutes les pages.
