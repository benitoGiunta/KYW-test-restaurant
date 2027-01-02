# Passe anti-slop · pepite-raw-skills (01/01/2027)

## Impeccable 4.13.20 (`detect --json --no-config dist/pepite/raw-skills/`)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 24 | 13 | 11 | 6 |
| après | 21 | 12 | 9 | 3 |

## Changements
- Texte (15 passages) : chapeaux accueil, assiettes, cave et maison sans triade ni chute à deux-points ; h1 cave « Des vins qui respirent » devenu « Des vins d'auteurs » ; question « Une table sous la voûte ? » devenue « Réserver sous la voûte » ; « Deux passages dans la maison » devenu « Aussi chez Pépite » ; bloc vin au verre, colis, triptyque, note des fêtes, méta-description maison et 404 réécrits.
- UI : capitales espacées retirées (libellés `.meta`, navigation, CTA d'en-tête, en-têtes du tableau, « Cave à manger » du h1) ; kicker « Erreur 404 » retiré (l'information passe sous le titre) ; date du menu et références de presse placées sous leur titre.
- Qualité : interlignage de l'avis et de la citation de la patronne porté à 1,3.
- Faux contenu : aucun trouvé. Faits : aucun changé, ajouté ni retiré.

## Signalements gardés
- `overused-font` (Fraunces, 6) : police de la direction artistique.
- `cream-palette` (6) : fond pierre de la palette protégée.
- `cramped-padding` (9) : faux positif, `.wrap` en `min()` non calculé par le détecteur ; mesuré au navigateur, texte à 20 px du bord au moins à 390 px, 58 px à 1440 px.

## Contrôles
- Rebuild OK, `verifier-livraison.mjs` OK (après `scripts/elaguer-dist.sh`, 19 originaux non référencés retirés).
- Aucun débordement à 390 et 1440 px (6 pages), ni après 390 → 800 → 390 ; captures accueil, assiettes, maison, 404 relues.
- Conservé par doute : « On pose tout au milieu de la table. », « Descendez à la cave. », les termes « vins vivants » (voix de la maison).
- À signaler : les menus affichés sont datés (dernier : 26/12/2026), présentés comme menus récents.
