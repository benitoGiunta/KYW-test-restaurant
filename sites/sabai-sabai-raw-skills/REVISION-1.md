# Révision 1 · sabai-sabai · raw-skills (02/01/2027)

Périmètre : F0 (aucun), F1, F2. F3 non traités.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| 1 currys « quatre » | corrigé | notes des signatures supprimées, dont la phrase fausse (`data.js`) | grep dist : 0 « quatre currys de la maison » |
| 2 plan inventé | corrigé | SVG retiré, adresse et deux liens d'itinéraire (`infos.astro`, `global.css`) ; pas d'extrait OSM ajouté | grep dist : 0 `plan__carte` ; capture infos 1440 |
| 3 métaphores | corrigé | libellés directs (accueil, carte, maison, infos, 404, `motion.js`) ; reste le h1 carte « étage par étage » | recherche « pad » : « 21 plats trouvés. », bouton « Tout fermer » |
| 4 « 278 lignes » | corrigé | bandeau de chiffres remplacé par le seul lunch ; chapeau et meta carte réécrits | grep dist : 0 « 278 », 0 « lignes » |
| 5 en-tête mobile | corrigé | un rang, menu `<details>` sans JS, index resserré | 320/390 : en-tête 64 px ; index 64 px (128 px au lieu de 187) ; capture menu ouvert |
| 6 axe carrousel | corrigé | `tabindex="0"` + `aria-label` sur `.selection__grille` | focus effectif ; axe carte : règle absente (reste F3 16 contentinfo) |
| 7 horaire Thaipero | corrigé | regex des deux-points (`data.js`) | texte : « Thaipero (de 15 h à 18 h 30) » |
| 8 redites | corrigé | une seule ligne par plat : la description de la carte (capitale initiale par CSS) | capture accueil 1440 |
| 9 langues | corrigé | retirées (infos, maison) | grep dist : 0 « néerlandais » |
| 10 téléphone | corrigé | « numéro central de l'enseigne » (infos, pied) | capture infos 1440 |
| 11 français | corrigé | « Prix sur place », « fermeture hebdomadaire », « Les plats à goûter d'abord », note Pad Thai retirée | grep dist : 0 ancienne formule |
| 12 redondances | corrigé | chiffres géants retirés ; h1 infos « Infos et accès à Forest » ; horaires non répétés dans les services | grep dist : 0 `couvercle-page__geant` |
| 13 page maison | corrigé | ouverture sur la table de Forest et ses plats, signatures d'abord, groupe et histoire 2003 en fin | capture maison 390 |

Hors liste, au passage : à 320 px, débordement de 14 px sur l'accueil (« Assortiment ») corrigé ; `DESIGN.md` mis à jour.
Vérifié : build OK ; 0 erreur console ; aucun débordement à 360, 390, 768, 1440 px ; carte mobile fermée 5 804 px (< 6 000).
