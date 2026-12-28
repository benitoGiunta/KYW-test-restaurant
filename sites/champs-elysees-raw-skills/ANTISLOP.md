# Anti-slop · champs-elysees · raw-skills (28/12/2026)

## Mesures Impeccable 4.13.20 (`--no-config`, dist)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 31 | 11 | 20 | 16 |
| après | 30 | 10 | 20 | 15 |

## Changements
- Texte (7) : h2 des plats (« Les classiques de la maison »), h2 de fin de l'accueil et de la carte, phrase de fin de carte, chapeau de la carte, chapeau de la 404, liens des vedettes (« Voir la rubrique … »).
- UI : surtitres retirés (accueil, carte ; comptes reportés dans le chapeau) ; capitales espacées passées en casse de phrase (nav, liens texte, prix, jours, libellé du filtre ; liens à 17 px) ; flèches décoratives retirées.
- Qualité : survol du lien « L'histoire de la maison » sur fond forêt corrigé (style en ligne qui donnait crème sur vert médaillon, 2,1:1 ; texte encre désormais, vérifié au navigateur).
- Faux contenu : aucun trouvé. Faits corrigés : aucun.
- Contrôle : 5 pages à 1440, 390 et 320 : aucun débordement, nav sur une ligne, 0 erreur console ; captures accueil et carte relues. Palette, polices, mise en page et concept inchangés.

## Signalements gardés
- `cream-palette` (5) : palette protégée (DESIGN.md).
- `repeating-stripes-gradient` (5) : côtes de banquette (signature) et quadrillage du plan illustratif.
- `low-contrast` crème ou médaillon sur « #f5f1e7 » : faux positif, le fond réel est pétrole ou forêt (dégradé des côtes).
- `low-contrast` 4,2:1 sur `a.lien` : faux positif, la barre ne fait que 0,12em au repos et le texte passe en encre au survol.
- `undersized-ui-text` 6,72 px : faux positif, mesuré à 33,9 px (1440) et 22,8 px (390).
- `cramped-padding` section forêt : faux positif, la marge est portée par `.wrap`.
- `tight-leading` 1,05 : citation de presse composée en affiche (56 px).

## Gardé ou hors périmètre
- « produits frais et tradition avec une touche de nouveauté » : voix du site client (R-37).
- Capitales du nom de l'avenue sur le plan : convention cartographique.
- Reste le F2-A de REVUE-2 (recherche « boeuf » / « oeuf » sans résultat, `scripts/vivant.ts`) : bug fonctionnel, pas traité ici.
