# Anti-slop : parfums-d-asie, awwwards (23/12/2026)

## Mesures (Impeccable 4.13.20, dist/parfums-d-asie/awwwards/)
| | total | slop | défauts distincts |
|---|---|---|---|
| avant | 3 | 0 | 3 |
| après | 1 | 0 | 1 |

## Changements
- Texte : 14 passages réécrits (triades, chutes à deux-points, « deux plats reviennent partout » non sourcé, titre « tous les jours » contredit par le mardi midi).
- UI : libellés (boutons, navigation, saut de familles, étiquettes, « thaï ») en casse de phrase ; titres Big Shoulders inchangés.
- Mouvement : l'odomètre fait un seul tour (55, 100, 31, moins de 5 s) puis reste fixe ; respiration des roues retirée ; clic et pointeur gardés. Remplace le « toutes les 4 s » de DESIGN.md.
- Qualité : texte mini 13 px, cibles 44 px (nom, liens du pied, saut de familles).
- Faux contenu : aucun.

## Gardés
- `low-contrast` :hover 1,0:1 : faux positif, vérifié au navigateur (texte foncé sur remplissage orange en `::before`).
- Capitales Big Shoulders (titres, noms de familles) et mot « légumes » en accent : DA.
- « Plat n° » et « Téléphone » : libellés du chiffre qu'ils accompagnent.

## Faits corrigés
- La carte précise que les prix sont ceux des plats à emporter (mention « PRIX POUR PLATS À EMPORTER » du site actuel : dossier.md et site-actuel/infos.json).
- « Midi et soir, tous les jours » devient « Midi et soir » ; méta d'accueil : mardi soir seulement (donnees.json, horaires).

## À signaler
- Les prix sur place à la carte ne sont pas connus : à demander au restaurant.
