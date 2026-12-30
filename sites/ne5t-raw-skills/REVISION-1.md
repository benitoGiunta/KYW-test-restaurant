# Révision 1 · ne5t raw-skills (revue : REVUE-1.md)

F0 : aucun. F1 : 3 corrigés. F2 : 9 corrigés. Refusé : 0. Impossible : 0. F3 hors périmètre (le 17 est corrigé en passant).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | « ou » entre les plats des services 02, 03, 05 ; « la cuisine compose » retiré (carte.astro) | grep dist : 3 « ou » ; capture carte 1440 |
| F1-2 | corrigé | trois pierres à faits sourcés (dossier.md), révélés par « Démonter le mur » ; chiffres et étiquettes N° du mur retirés ; mobile : aucune pierre masquée (index.astro, site.css, mouvement.css, pose.ts) | 390/768/1440 : faits hidden puis visible, aucune pierre rognée |
| F1-3 | corrigé | « Jours et heures à confirmer au 081 58 88 88 », lundi et mardi « Fermé » (infos.astro) | phrase absente de dist ; capture infos |
| F2-1 | corrigé | pierres 01 et 02 réécrites, titre « Ce qui compte à table » (maison.astro) | capture maison |
| F2-2 | corrigé | lien sobre sans guillemets ; DH retiré de la liste ; « KMO, Déco » (maison.astro, site.ts) | grep dist |
| F2-3 | corrigé | avis chambres à 1,125 rem, lien « les chambres » dans sa légende | capture maison |
| F2-4 | corrigé | schéma SVG retiré, remplacé par la photo de la cour ; « Ouvrir le plan » conservé (infos.astro) | image chargée à 390 et 1440 |
| F2-5 | corrigé | en-tête sur une rangée (site.css) | 63 px à 360 et 390, scrollWidth égal à la largeur |
| F2-6 | corrigé | « Menu de décembre 2026 », plus de « Ce mois-ci » (index, carte) | grep dist |
| F2-7 | corrigé | « Le menu, service par service » et mode de choix « ou » ; rien d'affirmé sur les services comptés dans la formule à 3 ou 4 | capture carte |
| F2-8 | corrigé | allergies à signaler à la réservation (carte, infos) | capture infos |
| F2-9 | corrigé | N° retiré des titres de section et des formules de l'accueil (Marque.astro : `n` optionnel) | grep dist : aucun « N° » sur accueil, maison, infos |

Vérifications : build OK ; 4 pages à 360/390/768/1024/1440 px, 0 erreur JS, aucun débordement sur les éléments mesurés (mouvement réduit). Ni axe ni audit complet : à la revue suivante.
