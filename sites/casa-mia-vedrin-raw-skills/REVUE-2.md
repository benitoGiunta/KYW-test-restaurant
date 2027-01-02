# Revue raw-skills · Casa Mia (Vedrin) · passe 2
Verdict : A_CORRIGER (F0 : 0 · F1 : 2 · F2 : 4 · F3 : 5)

Lecture en une ligne de l'idée du site : la coupole carrelée du four (arches vert, blanc, rouge) sert de fenêtre sur la salle, le feu et les plats d'une pizzeria de village, avec la carte complète au centre.

Scores /10
- Design : 6,5. Système d'arches tenu, mais le héros se chevauche de 780 à 1280 px et l'arche extérieure s'étire en tube à 820 px.
- Usabilité : 7. Ancres et recherche réparées ; liens du héros masqués sur tablette paysage et petits portables.
- Créativité : 7. Coupole et carreaux viennent de la salle réelle.
- Contenu : 7. Carte et horaires conformes ; une fourchette de prix fausse sur l'accueil.
- Technique : 8. Build OK, 0 erreur console, 0 violation axe et 0 débordement horizontal (5 pages, 1440/1024/820/768/390/320), 21 liens internes sans 404, CLS 0, LCP mobile 1,04 s (QA).

## Corrections annoncées par REVISION-1
| id | état | mesure |
|----|------|--------|
| 1 ancres | OK | 12 puces à 1440/820/390/320 : titre 20-21 px sous les barres ; idem depuis l'accueil |
| 2 recherche | OK | boeuf = bœuf = 2, pates = 18, margherita = 1, message vide |
| 3 La maison 820 | OK | 0 débordement |
| 4 barres mobile | OK | en-tête 107 → 58 px ; en-tête + puces = 102 px à 390 et 320 |
| 5 arche mobile | OK | `.scene__voute` masquée sous 48rem |
| 6 fausse carte | OK, effet de bord (finding 5) | plus de rues |
| 7 pizzas ouvertes | OK | 43 pizzas visibles |
| 8 Venir 320 | OK | 0 débordement |
| 9 barre ordinateur | PARTIEL (finding 3) | toutes les puces visibles, mais recherche toujours collante |
| 10 surtitres | OK | |
| 11 JSON-LD | OK | 6 créneaux, image |
| 12 trois arches | OK, effet de bord (finding 6) | |
| 13 four | partiel, comme annoncé | 247 px de large |
| 14 titre signatures | OK | |

## Findings

### F1 majeur
1. **La photo de la pizza recouvre l'adresse, le bouton d'appel et « Voir la carte » sur l'accueil** (antérieur à la révision, non vu en passe 1). `src/styles/site.css:112` (`margin-right: -5rem; z-index: 3`). Part masquée (`elementFromPoint`), adresse / bouton / lien : 900×700 : 45 / 35 / 100 % ; 1024×768 : 30 / 10 / 100 % ; 1180×820 : 5 / 0 / 80 % ; 1280×800 : 0 / 0 / 35 % ; 780×1000 : bouton 55 %. Capture : « Appeler pour rése », « 5020 Ve ». Attendu : la photo ne passe jamais sur la colonne de texte (retirer la marge négative ou réduire la photo sous 82rem) ; mesurer à 780, 900, 1024, 1180, 1280.
2. **Fait faux : « Antipasti · 7 plats, de 17 à 24 € »** (accueil). Les 7 plats réunissent 4 entrées chaudes (16 à 18,50 €) et 3 froides (17 à 24 €) : la fourchette est **16 à 24 €**. `src/pages/index.astro:17,21` : `n` additionne les deux familles, `bornes` n'en lit qu'une. Attendu : bornes calculées sur les deux familles.

### F2 mineur
3. **Carte : recherche et puces restent collées dès 48rem.** En-tête + barre = 222 px à 900 px de haut (25 %), encore là sur le bar, l'appel final et le pied de page ; même mesure à 820×1180. `site.css:159`. REVISION-1 annonce « la recherche n'est plus collante, sur ordinateur comme sur mobile » : faux sur ordinateur. Attendu : décaler la barre comme sur mobile ou sortir le champ du bloc collant, puis revérifier les ancres.
4. **Héros à 820×1180 : l'arche extérieure devient un long tube vide** d'environ 1000 px qui domine l'écran. `site.css:107` (`height: calc(100% - 4rem)`). Attendu : plafonner la hauteur (ratio) ou la masquer sous 64rem.
5. **Venir : l'adresse est écrite deux fois côte à côte** (dans l'arche brique puis dans le texte voisin), et une fois encore au pied de page. `src/pages/infos.astro`. Attendu : arche avec un autre contenu, ou colonne de texte sans l'adresse.
6. **La maison : phrase bancale** « trois mots que l'équipe familiale s'est donnés, avec 43 pizzas au four à bois… » (`maison.astro`, chapeau). Attendu : deux phrases (les trois mots ; puis la carte).

### F3 finition
7. `404.html` : canonique toujours vers `/raw-skills/404/`, inexistant.
8. `og.png` toujours composée avec une serif de repli, pas DM Serif.
9. Tableau des heures : « — » pour le midi sans service.
10. Photo du four petite dans son aplat (247 px affichés, source 350 px) : demander un original au client.
11. Premier écran : le bouton d'appel de l'accueil passe sous le pli de 8 px à 1366×768 et de 29 px à 1280×720.

## À confirmer avec le client
Réservation par téléphone, four à bois, décor actuel de la salle (tables noires ou nappes à carreaux), orthographe « Margharita ».

## Ce qui est bien
1. La carte : lisible, complète, ancres et recherche fiables à toutes les largeurs testées.
2. La coupole et les carreaux donnent une identité propre, tenue sur les 5 pages.
3. En-tête mobile compact à une ligne, téléphone toujours à portée.

## Méthode et limites
Planches de `QA-revue2.md` (accueil, carte), puis scripts Playwright sur le `dist/` servi localement (toutes les pages, mouvement réduit pour le contrôle axe et débordement ; héros, ancres, recherche avec mouvement). Aucun lien externe ouvert. Serveur arrêté.
