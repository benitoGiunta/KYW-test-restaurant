# DESIGN.md : Phở Bo (variante awwwards)

## Brief
- Sujet : Phở Bo (Phobo), street food vietnamienne et thaïe à emporter, Rue du Président 9, 5000 Namur. Tél. 081 400 628. Commande en ligne : https://www.phobo.be/shop/ (outil Order & Eat). Lundi 11 h à 15 h 30, mardi à jeudi et samedi 11 h à 16 h, vendredi 11 h à 18 h, dimanche fermé. Prix de 3 à 20 €.
- Publics : midi (bureaux et passants, retrait rapide), habitués (qui connaissent leur numéro), curieux de cuisine vietnamienne. Métier : commander et venir chercher. Pas de réservation de table.
- Ressources : 40 références numérotées (S, M, R, N, P, T, E), 11 photos de plats détourées sur transparence, 3 logos. Aucun avis, réseau, e-mail, équipe, histoire (hypothèses : rien d'inventé, champs absents non rendus). Contraintes : statique, `base` /pho-bo/awwwards/.

## Trois concepts
| | A. Dites le numéro | B. Le bouillon | C. Le coup de midi |
|---|---|---|---|
| Territoire | Système de codes de la carte (service au comptoir) | Matière : le phở, couches du bol, vapeur | Rythme horaire 11 h à 16 h, fermé le dimanche |
| Phrase | « Ici, on commande par numéro. » | « La page se lit comme un bol, de la vapeur au fond. » | « Le restaurant n'existe qu'à midi. » |
| Règle de mise en page | La lettre de famille est la colonne forte de chaque page | Sections empilées en couches de bouillon | Une horloge découpe la page en heures |
| Verbe | Annoncer | Plonger | Passer |
| Voix typo | Condensée 800 majuscules + grotesque | Serif doux | Chiffres tabulaires |
| Palette | Laque noire, jaune du logo, rouge cerise | Verts herbes, ambre | Gris bureau, rouge |
| Ancre | Codes réels S1, M1, R1, N1, P1, T1, E1 | Phở spécial petite/grande | Horaires réels |
| Originalité / adéquation / faisabilité / portabilité (bas = mieux) | 4 / 5 / 5 / 2 | 3 / 4 / 3 / 3 | 3 / 3 / 4 / 3 |
Test de l'échange : A ne tient pas avec un autre restaurant (les codes sont ceux de Phở Bo). Choix : A (ancre propre, tient jusqu'à la 404). B ne fournit que le détail du bol rouge de la section phở ; C fournit le tableau d'horaires du pied.

## Concept Card
- Idée : chaque plat a un numéro ; la carte entière est un système de codes, la lettre de famille structure tout le site.
- Métaphore : la planche d'enseigne d'un comptoir de rue, où l'on annonce un numéro plutôt qu'un nom.
- Signature (et recette) : la rangée de lettres S M R N P T E comme index vivant (phase 2 : survol d'une lettre, la photo de la famille glisse dans le bol du hero, `motion.md` hover-reveal ; transition de page : volet rouge).
- Émotion (3 premières secondes) : appétit et évidence : le nom, un bol de phở, « commander en ligne ».
- Verbe : annoncer.
- Capture : la lettre géante jaune + le code en pastille ronde à côté du nom du plat.
- Ancre : les codes réels de la carte (S1, S2, M1, R1 à R6, N1 à N4, P1 à P4, T1 à T8, E1 à E9) et le logo rouge.
- Théâtre : loader non (restaurant à emporter, la vitesse est le service) ; GL non (photos détourées à plat, aucune matière qui l'exige).

## Système
- Palette : ground #150C0B (laque d'enseigne), ink #FFF4E0, muted #CDB9A8, line #5A3029, accent #FFD23A (jaune de la baseline du logo), curtain/rouge #C8102E (rouge cerise du logo), carton #EAD8B6 (boîtes à emporter). Références : logo Phở Bo rouge et jaune, enseignes laquées de rue, carton de la boîte photographiée.
- Typo : Big Shoulders Display 800 (display, majuscules, interlettrage négatif par taille, interligne 0,82 à 0,95) + Be Vietnam Pro 400/600 (corps 16 à 18 px, interligne 1,5 ; sous-ensemble vietnamien pour « ở »). Échelle fluide `--t-mega`…`--t-xs` (tokens.css). Prix `tabular-nums`, insécables pour « 24 € » et « 11 h ».
- Grille 12 colonnes (stack au téléphone), lignes fortes : filet épais 2 px au-dessus de chaque liste, lettre géante à gauche. Humeurs : serré, normal, aéré, entracte. Règle de forme : angles droits ; seuls la pastille de code et le disque du bol sont ronds.
- Mouvement (phase 2) : easing `ease.out`/`inOut` de l'engine ; hover CTA : inversion plein/contour ; nav : soulignement qui grandit ; lignes de famille : fond surface + décalage ; repos : immobile, décidé (service rapide).
- Plans : Accueil = poster (nom + bol) / index (7 familles) / paire asymétrique rouge (phở) / mur carton (3 photos) / données (horaires) / pied rouge. Carte = en-tête + saut de familles (strip scroll-snap) / rayons (tête collante + liste) / carton final. Mobile 390 : titre inline, bol décalé, index 3 colonnes, saut en strip.
- Test de généricité : un modèle générique mettrait crème + terracotta et un hero photo ambiance ; ici code/lettre, noir laqué et rouge logo, photos détourées sur disque : changé.

## Sur-utilisation de la skill
1. Trois concepts, trois territoires, notés, ancre, test de l'échange : § Trois concepts.
2. Aucun exemple travaillé (braise, pavage, glissement sur gril, cadre, solde, phrase unique) : vérifié.
3. Concept Card exacte, verbe « annoncer » : § Concept Card.
4. Concept au pied (« Dites le numéro. », src/components/Footer.astro), à la carte (lettres/codes, src/pages/carte.astro), à la réservation (voies, src/pages/reservation.astro), à la 404 (« Ce numéro n'est pas à la carte », src/pages/404.astro).
5. Moment signature et recette : § Concept Card (phase 2, non codé).
6. Palette en 6 rôles, références réelles : tokens.css:19-40 et § Système.
7. Défauts évités : pas de crème+serif+terracotta, pas d'Inter/Fraunces, pas de dégradé violet, pas d'eyebrow systématique, pas de 01/02/03 décoratifs (les codes sont des données).
8. Test de généricité : § Système.
9. Détails 7 vers 8 : favicon S2 jaune/rouge (public/favicon.svg), OG composée (public/og.png), pied en composition finale, 404 dans le concept ; sélection et focus : engine.css `::selection`, focus accent (à vérifier en phase 3).
10. Polices : tokens.css:4-14, public/fonts (4 fichiers + vietnamien), 2 préchargées dans Base.astro.
11. Échelle fluide unique : tokens.css `--t-*`, grands sauts mega 17rem / body 1,1rem.
12. Display réglé : site.css `.display*`.
13. Corps et UI : `--t-body`, `--t-s` 14 px, contrastes calculés dans tokens.css.
14. Typo française : insécables dans site.ts, « » et ’ dans les textes.
15. Grille 12 col, filets forts : site.css `.grille`, `.familles`, `.planche-liste` ; cadre quatre coins non retenu (planche à filets, justifié par le concept).
16. Une famille de section au plus par page : accueil (poster, index, paire, mur, données, pied), carte (en-tête, rayons répétés = liste de données unique).
17. Hero en 3 s : mesures 1440 CTA bas à 811 px, 1280 à 752 px (cote 720 : sous la flottaison de 32 px), 390 à 416 px (/tmp mini-script, journal .logs/pb-mesure.log).
18. Mobile 390 : titre inline, index à 3 colonnes, strip `overflow-x` + `scroll-snap` (site.css `.carte__saut`), scrollWidth 390.
