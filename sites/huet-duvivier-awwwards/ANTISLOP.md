# Anti-slop : huet-duvivier awwwards (25/12/2026, avocat v3)

## Mesure Impeccable 4.13.20
| | total | slop | défauts distincts |
|---|---|---|---|
| avant | 9 | 0 | 4 |
| après | 9 | 0 | 4 |

## Changements
| fichier | avant (mot pour mot) | après |
|---|---|---|
| src/pages/matieres.astro | Les connaître | Voir leurs parcours |

- Mouvement de repos (`src/motion/fil.ts`, invisible au détecteur) : `COURSE` 4,2 s à 3 s. Avec le freinage, le nœud du hero bougeait environ 5,8 s ; mesuré après : 4,7 s à 1440 et 390 (WCAG 2.2.2).
- Fichiers de `src/` touchés : `pages/matieres.astro`, `motion/fil.ts`.

## Signalements gardés (faux positifs, tous `low-contrast`)
- « :hover 1,0:1 » : au survol, un aplat lilas en `background-image` couvre le fond sombre ; vérifié au navigateur (texte #241a2e sur lilas à 100 %) sur l'en-tête, la page Rendez-vous et le pied.
- « 1,8:1 gradient on a » : le dégradé est un soulignement de 3 px, pas le fond du texte.

## Textes et UI gardés
- Phrases reprises du site du cabinet (baseline, triade de l'approche, « Transparence dès le premier échange. ») : voix du client.
- « Le fil du cabinet », « Le fil s'arrête ici. », fil des trois maillons : signature (DESIGN.md).
- Matières en cases sur la page Cabinet (`.points`) : liste d'information, pas de badge ; mise en page inchangée.
- Aucun surtitre, capitale espacée, flèche, question ni fausse section trouvé.

## Contrôles après build
- Contrôle métier : 1 ALERTE « préférentiel », déjà jugée conforme (annuaire de Me Duvivier) ; aucune nouvelle.
- Accueil et Matières à 1440 et 390 : aucun débordement, aucune erreur de console, site reconnaissable.
- Aucun fait modifié. Non commité (publication).
