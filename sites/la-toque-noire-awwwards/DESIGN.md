# DESIGN : La Toque Noire, variante awwwards (phase 1)

## Brief
- Sujet : La Toque Noire Ristorante, table italienne, Chaussée de Nivelles 338, Namur (Temploux). Cuisine « authentique, soignée et généreuse », plats créés à la minute (sources : dossier.md, donnees.json).
- Publics : midi (lun-ven, à confirmer), soir, habitués et clients de la commande en ligne, passants (« trouvé par hasard »).
- Métier : réserver par téléphone, voir la carte (66 lignes, vins italiens), commander en ligne.
- Ressources : aucune photo du restaurant (hero Takeaway = banque d'images, écarté). Logo PNG 465x320 de faible qualité, non utilisé : marque redessinée. Site statique, `base` /la-toque-noire/awwwards/.
- Hypothèses : voir en-tête de `src/data/site.ts` et ETAT.md.

## Trois concepts (notes 1 à 5 : originalité / adéquation / faisabilité / portabilité, bas = mieux)
1. **Sous la toque** (territoire : nom et objet). La toque noire du logo comme dôme : la page s'ouvre sous elle, le liseré tricolore du logo est l'unique filet. Verbe : lever. Ancre : le nom et le liseré du logo. 4 / 5 / 5 / 1. **Retenu.**
2. **La râpe** (territoire : matière, la truffe). Copeaux qui tombent sur la carte. Ancre : 8 plats à la truffe. 3 / 4 / 3 / 2. Écarté : le geste reste un effet de hero ; il fournit la donnée « 8 plats à la truffe » de l'accueil.
3. **Senise** (territoire : lieu et culture, Basilicate). Crusco IGP séché, rouge brun. Ancre : crusco sur 8 lignes. 3 / 3 / 3 / 2. Écarté : lieu non confirmé (agrégateur) ; fournit le rouge et la ligne crusco.
Test de l'échange : « la page s'ouvre sous une toque noire dont le liseré tricolore sert de filet » ne tient avec aucun autre restaurant.

## Concept Card
- Idée : le site est le dessous d'une toque noire, sombre et net, où un seul filet tricolore trace la structure.
- Métaphore : le chef lève sa toque pour saluer, la page se lève sur la table.
- Signature (et recette) : le rideau de transition se lève comme une toque (clip-path du panneau noir, liseré qui se trace) ; recette motion.md « curtain / clip reveal » (phase 2).
- Émotion (3 premières secondes) : sobriété italienne, élégance Bodoni, rouge crusco sur noir ; le nom, le téléphone, la carte.
- Verbe : lever.
- Capture : accueil en haut, nom « La Toque Noire » (La Toque en blanc, Noire en italique rouge) et toque au trait à droite.
- Ancre : liseré tricolore du logo ; « Tout nos plats sont créés à la minute » ; truffe et crusco sur 8 lignes chacun.
- Théâtre : loader non (un restaurant se lit vite, LCP = texte) ; GL non (aucune photo à déformer, le dessin au trait suffit).

Le concept tient jusqu'au pied (liseré au-dessus du pied, nom en Bodoni), à la carte (filet tricolore sous chaque temps), à la réservation (téléphone en italique rouge) et à la 404 (« Plat épuisé, selon disponibilité », formule réelle de la carte, toque penchée).

## Système
- Palette : ground #0e0d0c (feutre de toque), ink #efe9dd (nappe), muted #a8a193, line ink à 20 %, accent #ea5a45 (crusco), curtain #0e0d0c ; sections claires `data-tone="nappe"` : #efe9dd / #0e0d0c / accent #a8281d ; liseré vert #2f9a52, blanc, rouge #d8402e. Défaut n° 1 (crème + serif + terracotta) évité : le fond de base est noir, la nappe n'est qu'une alternance.
- Typo : Bodoni Moda (display, Parme, G. Bodoni) variable 400 à 900 + italique 400 ; Hanken Grotesk (texte, UI) variable. Échelle fluide `--t-mega` à `--t-xs` (tokens.css), display −0,035 em, interligne 0,88 à 1, `text-wrap: balance`, prix `tabular-nums` avec espaces insécables.
- Grille : 12 colonnes (une seule colonne au téléphone), lignes fortes aux colonnes 1 et 7, humeurs d'espacement : poster serré, statement aéré, listes denses. Rayon 0.
- Mouvement (phase 2) : easing `ease.out`/`ease.inOut` de l'engine ; durées : rideau 0,8 s, liseré 0,6 s. Hovers : CTA = remplissage inversé, nav = soulignement qui se trace, lignes d'index et de carte = décalage de 12 px et rouge, liens texte = soulignement épaissi. Repos : le liseré du hero respire en translation lente (phase 2), sinon immobilité décidée.
- Composition : accueil = poster, statement, index (nappe), donnée (8), paire asymétrique (nappe), pied final ; carte = rail collant + index de listes (une seule famille) ; histoire = statement + équipe + citations ; réservation = paire + notes. Mobile 390 : hero titre sur 3 lignes, toque réduite, rail de carte en bande défilante `scroll-snap`.
- Test de généricité : le « 8 » géant en italique rouge remplace un trio de cartes ; le rouge et le noir viennent du logo, pas d'un réflexe ; le pied porte le nom et le liseré.

## Sur-utilisation de la skill
1. [x] Trois concepts, territoires nom / matière / lieu, notés, ancres, test de l'échange (ci-dessus).
2. [x] Aucun exemple travaillé de concepts.md (pas de braise, pavage, mise en place, cadre, solde, phrase unique).
3. [x] Concept Card au format, verbe « lever » compris (rideau).
4. [x] Concept au pied (`Footer.astro` : liseré + nom), carte (`site.css` `.carte__temps-titre`), réservation (`.resa__tel`), 404 (`404.astro`).
5. [x] Moment signature : rideau qui se lève, recette curtain / clip (phase 2 ; rideau et liseré posés dans `Base.astro`, `site.css` fin).
6. [x] Palette en rôles, références réelles : `tokens.css` lignes 1 à 3 et 12 à 25.
7. [x] Huit « defaults to avoid » : pas de héros centré, pas de trio de cartes, pas de dégradé violet, pas de crème + terracotta, pas d'acide sur noir, pas de verre, pas d'eyebrow systématique, 01/02/03 absents (`grep` : aucun).
8. [x] Test de généricité fait (ci-dessus).
9. [~] Détails 7 vers 8 : sélection (`engine.css` ::selection), focus dans l'accent (`engine.css:33`), favicon de l'identité (`public/favicon.svg`), 404 dans le concept faits ; OG composée et pied final : OG phase 3.
10. [x] Polices : 3 fichiers (`public/fonts/`), 2 préchargés (`Base.astro`).
11. [x] Échelle fluide unique (`tokens.css`), sauts : mega, xl, l, m.
12. [x] Display réglé : `.display` dans `site.css`.
13. [x] Corps 16 à 18 px, interligne 1,55, UI 12 à 14 px, mesure ≤ 62 car.
14. [x] Typographie française : insécables dans `site.ts` (prix, heures), guillemets « », apostrophes ’.
15. [x] Grille 12 colonnes, lignes aux colonnes 1 et 7 ; cadre quatre coins : remplacé par le filet tricolore de l'en-tête et du pied (justifié : le liseré du logo).
16. [x] Une famille par section et par page (poster, statement, index, donnée, paire, pied).
17. [x] Hero en 3 s : nom, cuisine, adresse, téléphone, carte (mesure 1440x900 : h1 bas 502, CTA bas 574).
18. [x] Mobile 390 recomposé : `site.css` blocs `max-width: 62rem` et `40rem`, rail en `overflow-x` + `scroll-snap`, mesure `docW` 390 sur 5 pages.
