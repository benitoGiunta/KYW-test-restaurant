# Revue raw-skills · Le Félicien · passe 2

Verdict : **A_CORRIGER** (F0 : 0, F1 : 1, F2 : 0, F3 : 7)

Lecture en une ligne de l'idée du site : la couverture dessinée de la carte d'automne devient le site (papier crème, vert, doubles filets, croquis de la salle), pour une brasserie de grands classiques.

Base : `QA-revue2.md` et ses planches (accueil, carte) ; maison, infos et le vrai `404.html` (non capturés par le QA) capturés à 390 et 1440 ; mesures ciblées sur les 5 pages. La violation `color-contrast` et la petite cible de la « 404 » du QA viennent de la réponse brute de `serve.mjs`, pas du `404.html` du site (axe : aucune des deux).

## Corrections annoncées dans REVISION-1.md
| id | état | preuve (passe 2) |
|---|---|---|
| F1-1 | tenue | 0 débordement au chargement, 5 pages, 9 largeurs de 320 à 1920 |
| F1-2 | tenue, plafond de source | 390 DPR 3 : salle x1,71, panorama x1,24 ; 1440 DPR 1 : rien au-dessus de x1,15 |
| F1-3 | tenue | titre, surtitre et chapeau lisibles sur `m-01-hero`, `d-01-hero` (contrôle visuel, non remesuré) |
| F1-4 | tenue | h1 de maison sans pavés, 390 et 1440 |
| F2-1 | tenue | aucun compteur ; annonce « n rubriques affichées » |
| F2-2 | tenue | 6 rubriques ouvertes sur 13 ; un lien d'index ouvre la rubrique fermée visée ; 68 lignes présentes sans JS |
| F2-3 | tenue | lien vers les plats de la semaine : 200 |
| F2-4 | tenue sur l'accueil | le même défaut reste sur la carte : F1-A |
| F2-5 à F2-8 | tenues | « avec frites », dessin recadré, h1 « Horaires, accès et réservation », faux plan retiré |
| F2-9 | tenue | panorama sur maison seul, croquis absent d'infos, tartare hors carte (voir F3-6) |
| F2-10 | tenue | un surtitre par page, deux sur infos |

## Scores /10
- Design : 8. Système cohérent sur les 5 pages (planches et captures) ; prix longs cassés sur la carte.
- Usabilité : 7. 22 liens internes sans erreur, filtre et index fonctionnels ; croquettes et salade de saumon pénibles à lire.
- Créativité : 7. La couverture de la carte reste un vrai point de départ, décliné jusqu'à la 404.
- Contenu : 8. Horaires, équipe, dates, banquets et lien de presse conformes à `donnees.json` ; jargon de la passe 1 disparu.
- Technique : 8. 0 erreur console, CLS 0, LCP mobile 0,8 à 0,9 s (QA), page la plus lourde environ 513 Ko ; une violation axe modérée.

## Findings

### F1
**F1-A · Prix longs de la carte empilés sur 2 à 4 lignes, à toutes les largeurs** · `src/pages/carte.astro:232` (`max-width: 13ch`) et `:245` (`11ch` sous 640 px)
Preuve : à 390, « 13 € (2 / pièces) / / 21 € en / plat » sur 4 lignes, le « 2 » séparé de « pièces » (même chose pour les croquettes au fromage et à l'effiloché) ; à 1440, 3 lignes ; « 18 € (21 € en plat) » coupé en 2. Visible aussi sur `m-03-scroll` et `d-03-scroll` de la planche carte. Défaut présent en passe 1 mais non relevé ; ce sont les croquettes, mises en avant sur l'accueil.
Correction : comme sur l'accueil, donner au prix long sa propre ligne sous le nom (classe quand le libellé contient une parenthèse, `grid-column: 1 / -1; max-width: none; text-align: left`), et vérifier à 320, 390, 768, 1440.

### F3
**F3-1** Meta descriptions trop longues : accueil 161, maison 173 caractères (passe 1, non traité).
**F3-2** `landmark-no-duplicate-contentinfo` (axe, modéré) sur les 5 pages : passer `.pied` en `div` (passe 1).
**F3-3** « et la même grande salle. La couverture de la carte dessine le lieu tel qu'il est » (`index.astro:81`) : formule non étayée (passe 1).
**F3-4** « Carte d'automne · 2026 » figé au pied de toutes les pages ; nous sommes en janvier 2027 (passe 1).
**F3-5** Carte mobile : la couverture en vignette reste illisible (`m-01-hero`) ; la masquer ou l'agrandir.
**F3-6** Accueil (photo 11) et maison (photo 12) montrent deux tables de Noël aux bougies rouges presque jumelles, avec la légende « pour les fêtes » bientôt périmée.
**F3-7** Ouverture de l'accueil à 390 DPR 3 encore agrandie x1,71 (source haute de 1300 px) : demander un original au client.

## Ce qui est bien (à ne pas casser)
- Identité tirée du matériau du client, tenue sur les 5 pages.
- Infos : tableau des horaires clair (vendredi et samedi mis en évidence), téléphone en grand, contacts par usage.
- Socle propre : noindex, mention et logo KYW sur 5 pages, aucun débordement, aucun lien interne mort, carte complète sans JS.

## Non vérifié
Liens des réseaux et d'itinéraire non ouverts (réservation, recrutement, suggestions et article : 200) ; survols et transitions non remesurés ; prix de la carte non recomparés ligne à ligne (0 écart en passe 1, la révision ne touchait pas les données).
