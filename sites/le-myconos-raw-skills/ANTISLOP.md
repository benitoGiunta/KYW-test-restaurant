# Anti-slop · le-myconos · raw-skills (02/01/2027)

Mesure Impeccable 4.13.20 sur `dist/le-myconos/raw-skills/` :

| | total | slop | distincts |
|---|---|---|---|
| avant | 39 | 16 | 17 |
| après | 26 | 12 | 10 |

## Changements
- UI : 9 kickers retirés (accueil 2, Venir 2, La maison 1, Groupes 1, cartes « Trois plats » 3). Le fait utile (1986, 15 personnes) passe dans le texte voisin.
- Texte (21 réécritures) : « au cœur du », chutes à deux-points, question rhétorique, CTA « vous attend(ent) », titres à effet.
- Qualité : « par personne » des menus à 1,125 rem (4,8 px mesuré), interlignage 1,3 (citation de presse, date), interlettrage ≤ 0,05 em.

## Faits corrigés (source : `data/restaurants/le-myconos/donnees.json`)
- Titre des horaires : « sauf le mercredi et le jeudi midi » (`horaires.jeudi` = 18 h-22 h ; F1-1 de REVUE-3).
- « Généreuse » devient « fraîche » (`positionnement`). « À la main » et « on revient pour… » retirés (sans source).
- « 7 boissons » devient « 7 choix » (la liste compte l'assiette apéro). « (fermé) » redondant retiré du pied.

## Signalements gardés
- `cream-palette` (6) : palette protégée. `repeating-stripes-gradient` (6) : tissage de la nappe, signature.
- `low-contrast` (13) : faux positif, fond `var(--tissage) var(--marine)` non résolu par le détecteur ; axe 0 violation en REVUE-3 (non relancé).
- `cramped-padding` (1) : plan SVG, les rues vont volontairement jusqu'au bord.

## Gardé par doute (identité)
- Capitales Cinzel (la police n'a que des capitales et petites capitales) : lettrage du store. `text-transform` retiré de `.etiquette` seulement.
- « Nappe blanche sur nappe bleue », « Cette table n'est pas dressée » : concept. Phrase des allergènes : voix du client.

## Contrôles
- Build OK. 6 pages à 1440, 800 et 390 px : 0 débordement, 0 erreur console. Captures accueil, carte, groupes, Venir relues : DA inchangée.
- Hors périmètre, non traité : filtres hors écran à 390 px (F2-1 de REVUE-3, mise en page).
