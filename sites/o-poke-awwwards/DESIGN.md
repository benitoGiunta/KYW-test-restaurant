# DESIGN, O'Poké (variante awwwards)

## Brief
- **Sujet** : O'Poké, poké bowls, bentos et entrées japonaises, Marché Saint-Rémy 4, 5000 Namur. À emporter et en livraison, commande par Takeaway.com. Ouvert du mercredi au dimanche, 11 h 30 à 14 h 15 et 17 h 30 à 21 h 15 ; fermé lundi et mardi.
- **Publics** : midi (employés, étudiants, pressés), soir (familles, couples, livraison), passants du marché, habitués qui connaissent déjà leur bol.
- **Métier du visiteur** : savoir ce qu'on mange et à quel prix, commander tout de suite, appeler, trouver l'adresse. Pas de réservation de table (le site actuel est une page de commande Takeaway.com).
- **Ressources** : dossier.md et donnees.json (carte complète et prix, 11 sauces avec leur goût, horaires, adresse, téléphone, e-mail de restaurants.json). 2 fichiers photo seulement : le logo et un bandeau générique de plateforme (qualité 2, marqué illustratif).
- **Contraintes** : statique, `base` `/o-poke/awwwards/`, français, vouvoiement, pas de backend.
- **Hypothèses** : (1) nom écrit « O'Poké » comme donnees.json (le logo et le site disent « O-Poké ») ; (2) aucune histoire, équipe ni composition de bowl n'est connue : on n'invente aucun récit, la page À propos s'appuie sur l'étymologie du mot poké, les faits de la carte et un espace réservé marqué `placeholder` ; (3) le CTA principal est « Commander » (lien Takeaway.com) : la page `/reservation/` s'appelle « Commander » dans la navigation ; (4) aucune photo de plat propre : la couleur des sauces fait office d'image.

## Trois concepts, trois territoires
Test de l'échange : la phrase doit échouer avec un autre restaurant.

| | A. Tranché | B. Onze sauces | C. Le comptoir de la semaine |
|---|---|---|---|
| Territoire | étymologie : poké veut dire couper en morceaux (hawaïen) | matière du métier : la sauce qui finit le bol, onze à 0,80 € | rythme horaire : 5 jours sur 7, deux services |
| Phrase | La page est coupée en tranches nettes comme le poisson du bol. | Le site se nappe : chaque bande prend la couleur et le piquant d'une sauce. | La semaine est une règle : trois jours de pause, deux services par jour. |
| Règle de mise en page | bandes diagonales, coupes biaises | bandes pleine largeur, une couleur par sauce | grille de 7 colonnes, midi et soir |
| Verbe | trancher | napper | servir |
| Voix typo | grotesque serré | grotesque gras + corps neutre | chiffres tabulaires |
| Palette | blanc de riz, rouge du logo | onze sauces sur noir de soja | bleu de nuit, orange |
| Signature | coupes en clip-path | nappage en clip-path qui coule | frise horaire qui se remplit |
| Frame partageable | bande tranchée avec prix | bande « Chilli, très très piquant, 0,80 € » | semaine avec deux jours barrés |
| Ancre | « poké » = couper (fait de langue, vrai mais pas propre au lieu) | **les onze sauces à 0,80 €, du tériyaki au chilli « très très piquant »** | horaires (communs à beaucoup de restaurants) |
| Originalité / adéquation / faisabilité / portabilité (bas = mieux) | 3 / 4 / 4 / 3 | **4 / 5 / 5 / 1** | 2 / 3 / 4 / 4 |

**Choix : B.** Seule l'ancre B est propre à O'Poké (onze sauces nommées, prix unique, descriptions de goût du site) et elle ne demande aucune photo, ce qui compte avec deux fichiers images. A fournit un détail : l'étymologie en page À propos et la coupe nette du bord de bande. C fournit la grille d'horaires.

## Concept Card
- **Idée** : onze sauces à 0,80 €, et le site se compose d'elles.
- **Métaphore** : napper le bol, le dernier geste avant de servir.
- **Signature (et recette)** : le nappage. Au défilement, une bande de couleur coule du haut (clip-path `inset` avec bord en goutte) et recouvre la précédente ; les variables `--c-bg`/`--c-fg` de `<html>` suivent la sauce (motion.md : reveal par clip-path, ScrollTrigger sur variables, une seule horloge GSAP). Phase 1 : les onze bandes statiques existent déjà.
- **Émotion (3 premières secondes)** : appétit et couleur : noir de soja, rond rouge du logo, une phrase, deux actions.
- **Verbe** : napper (couvrir d'un geste continu, du haut vers le bas, sans trou).
- **Capture** : la bande rouge « Chilli, très très piquant, 0,80 € » plein cadre.
- **Ancre** : les 11 sauces de la carte, du tériyaki au chilli « très très piquant », toutes à 0,80 €.
- **Théâtre** : loader non (on commande en trois secondes, le premier cadre est le mot O'Poké) ; WebGL non (le nappage tient en clip-path, un canvas n'ajoute rien à un aplat de couleur).

Le concept tient jusqu'au bout : hero (rond rouge et mot), accueil (11 bandes), carte (lignes de sauce colorées), commande (bande Chilli en appel), pied (barre des onze sauces), 404 (bande Chilli : « Plus une goutte »).

## Système
**Palette** (rôles, références réelles : sauce soja foncée, riz sushi, rouge du logo O'Poké)
- `ground` `#16120F` soja (noir chaud) · `ink` `#F3EEE3` riz · `muted` `#BDB4A5` (8,6:1 sur ground) · `line` riz à 18 % · `accent` `#E0262D` rouge du logo (traits, focus, ronds ; jamais en texte courant sur noir : 3,9:1) · `curtain` `#E0262D`.
- **Les onze sauces** (fond / texte, contrastes ≥ 4,8:1) : Tériyaki `#3B1E11`/`#F7E8D4` · Maison `#DDA51C`/`#1F1505` · Goma `#E9E0CC`/`#231A12` · Guacamole `#6D8A2E`/`#0F1A05` · Wasabi yuzu `#CAD86C`/`#1C2306` · Soja ponzu `#8A4B14`/`#FFF3E0` · Chilli `#B3141B`/`#FFEDE6` · Aïoli `#F3E9C6`/`#2A2208` · Sweet chilli `#E4572E`/`#1F0A04` · Spicy mayo `#F0A06B`/`#2A1206` · Aigre-douce `#E2707A`/`#2B0A0E`.
- Ni crème + terracotta + serif (le blanc de riz n'est qu'un texte sur noir), ni acide sur noir, ni dégradé violet, ni verre dépoli.

**Typo** : Bricolage Grotesque 800 (display : optique expressive, jambages gras) + Switzer 400/500 (corps et UI, neutre net). Échelle fluide `--t-mega` 4,5 à 21 rem, `--t-xl`, `--t-l`, `--t-m`, `--t-body` 16 à 17 px, `--t-s` 14 px, `--t-xs` 13 px. Display : interlettrage de -0,045 em (mega) à -0,02 em (l), interligne 0,86 à 1,02, `text-wrap: balance`. Prix en `tabular-nums`, « 15,90 € » et « 11 h 30 » avec insécables, « » et apostrophes typographiques.

**Grille** : 12 colonnes (4 au téléphone), gouttière fluide. Lignes fortes : la marge gauche (tous les titres s'y alignent) et la colonne de prix à droite (alignée à droite sur toutes les pages). Espacements : serré, normal, aéré, plein cadre. Rayon : 0 partout, sauf le rond (le logo est un rond : `--radius-rond: 50%`, réservé aux pastilles et au rond du hero).

**Mouvement (à réaliser en phase 2)** : easing `ease.out` pour les entrées, `ease.inOut` pour les nappages ; durées : petit 0,25 s, moyen 0,6 s, bande 0,9 s. Verbe napper : ce qui entre descend du haut en recouvrant. Hovers : CTA = un aplat de sauce monte du bas (clip-path), nav = un trait rouge se pose sous le mot, lignes de carte = la bande de leur sauce se déverse en fond ; liens texte = souligné permanent. **Repos** : le rond rouge du hero respire (échelle 1 à 1,03, 6 s, sur l'horloge GSAP, arrêté hors écran et en mouvement réduit).

**Plan de composition**
```
ACCUEIL
[hero poster]  O'POKÉ (mega)  rond rouge à gauche du O    | faits en 3 colonnes: horaires, adresse, prix du bol
[statement]    "Onze sauces à 0,80 €, du tériyaki au chilli très très piquant."
[bandes]       11 bandes pleine largeur : nom (display) | goût | prix à droite
[paire]        Petit 15,90 | Grand 19,90 (grand décalé vers le bas) + bento 20,90
[plein cadre]  bandeau illustratif des bowls (légende : image générique)
[données]      semaine : 7 jours, 2 services, lundi et mardi barrés
[pied]         barre des 11 sauces, commander, adresse, horaires
CARTE   index des catégories | lignes (nom ... prix) | sauces en lignes colorées | boissons en colonnes
À PROPOS  statement étymologie | paire (comptoir / avis du site) | espace réservé | pied
COMMANDER  poster (Commander) | deux actions | adresse + plan | horaires | pied
404       bande Chilli plein écran, h1, retour
```
**Mobile 390** : mega à 22 vw, bandes empilées (nom au-dessus du goût, prix à droite), semaine en liste de 7 lignes, bandeau en bande à `overflow-x` + `scroll-snap`, nav en une ligne (Carte, À propos, Commander) sans menu caché.

**Test de généricité** : « un modèle générique atterrirait-il ici ? » Oui sur trois points, changés : hero centré avec photo de bol (remplacé par un mot géant et un rond) ; liste de cartes de plats (remplacée par des bandes de sauce) ; section « avis » à étoiles (remplacée par le seul chiffre du site actuel, attribué).

## Sur-utilisation de la skill
1. [x] Trois concepts, trois territoires, notés, ancre, test de l'échange : tableau ci-dessus.
2. [x] Aucun exemple travaillé de concepts.md (ni braise, ni pavage, ni gril, ni cadre, ni solde, ni phrase unique) : le concept est la sauce, pas l'un d'eux.
3. [x] Concept Card au format exact, verbe « napper » défini.
4. [x] Concept au pied (barre des onze sauces, `Footer.astro`), carte (`carte.astro`, lignes colorées), commande (`reservation.astro`, bande Chilli), 404 (`404.astro`, bande Chilli).
5. [x] Moment signature : le nappage, recette motion.md clip-path + variables de `<html>` (réalisation phase 2).
6. [x] Palette 4 à 6 rôles + onze sauces, références réelles (soja, riz, logo).
7. [x] Défauts évités : pas de crème + terracotta, pas d'acide sur noir, pas de dégradé violet, pas de verre dépoli, pas d'eyebrow systématique, pas de 01/02/03 décoratifs, ni Inter, Fraunces, Instrument Serif, Playfair.
8. [x] Test de généricité : voir ci-dessus.
9. [~] 7 vers 8 : sélection (`::selection` rouge du logo), focus dans l'accent, favicon du rond du logo, 404 dans le concept faits ; OG composée et pied final en phase 2/3.
10. [x] Polices : `public/fonts/` (3 fichiers, 2 préchargés : Bricolage 800 et Switzer 400).
11. [x] Échelle fluide unique `tokens.css`, grand saut mega / body.
12. [x] Display réglé : interlettrage par taille, interligne, balance (`site.css`, `.display`).
13. [x] Corps 16 à 17 px, interligne 1,55, mesure 62 car. max ; UI 13 à 14 px.
14. [x] Typographie française : insécables dans `site.ts` et pages, apostrophes ’, guillemets « ».
15. [x] Grille 12 colonnes, deux lignes fortes (marge gauche, colonne des prix) ; pas de cadre quatre coins : justifié, la bande pleine largeur est la structure.
16. [x] Une famille de section au plus une fois par page (plan ci-dessus).
17. [x] Hero en 3 s : nom, cuisine, Commander et Appeler visibles au premier cadre.
18. [x] Mobile 390 recomposé : mega 22 vw, bandes empilées, semaine en liste, bandeau en strip scroll-snap.
