# Revue raw-skills · Champs Elysées · passe 1

Verdict : **A_CORRIGER** (0 F0, 4 F1, 9 F2, 5 F3)

Lecture en une ligne de l'idée du site (sans DESIGN.md) : les boiseries à médaillons de la salle deviennent le système graphique (photos en ovales, frise de médaillons) d'une brasserie de quartier ouverte en 1984.

Scores /10
- design 7 : médaillons, frise et palette tirés des photos, identifiable ; hero trop haut pour un portable et plusieurs pages pauvres en hiérarchie (vedettes vides, plan factice).
- usabilité 6 : carte complète avec recherche qui marche (chimay 4, croquette 5) ; index desktop qui désigne la mauvaise rubrique et nav mobile cassée à 360 px.
- créativité 6 : un motif propre au lieu ; le reste (chiffres en bande, trois cartes, CTA centré) est convenu.
- contenu 6 : 94/94 noms et prix conformes à donnees.json, faits conformes au dossier ; une faute de syntaxe, du jargon « lignes », des répétitions.
- technique 8 : build OK, 0 erreur console, 236 liens et ressources internes sans mort, 0 débordement (5 pages x 1440/1024/768/390/360), LCP mobile ~1 s, CLS 0, JSON-LD avec horaires ; 2 violations axe sérieuses.

Vérifié conforme : adresse, téléphone, e-mail, horaires, Zenchef, Facebook, histoire, presse (La DH), noindex et mention + pied KYW sur les 5 pages, menu des fêtes passé non repris.

Preuves : `.shots-champs-elysees-raw-skills-revue1/` (planches QA) et son sous-dossier `revue/` (captures de cette revue ; `pl-d.png` = maison, infos, 404 à 1440 ; `pl-m.png` = maison, infos, 404, accueil à 390). Chemins source relatifs à `sites/champs-elysees-raw-skills/src/`.

## Findings

### F1 majeurs
1. **F1-1 Hero hors écran sur portable** (`styles/site.css:73-83`). À 1366x768, h1 de 371 à 770 px et « Réserver une table » de 842 à 890 px ; à 1280x720, h1 jusqu'à 769 px et CTA à 849 px. « à Namur, depuis 1984 » est coupé ou absent, le CTA invisible (`revue/fold-1366.png`, `fold-1280.png`). Correction : borner médaillons et corps du h1 en `svh` pour que titre, sous-titre et CTA tiennent à 720 px de haut.
2. **F1-2 Nav mobile cassée de 320 à 375 px** (`styles/site.css:37-40`, en-tête). « LA CARTE » et « LA MAISON » passent sur deux lignes (liens de 46 px au lieu de 31) et l'en-tête collant monte à 121 px (`revue/fold-360.png`). Sur la carte, avec l'index collant (52 px), 173 px sur 640 restent occupés (27 %). Correction : `white-space: nowrap`, écart et interlettrage réduits, en-tête d'au plus ~100 px (idéalement, rangée de nav non collante).
3. **F1-3 Index de la carte : mauvaise rubrique allumée au bureau** (`scripts/vivant.ts:39-46`). Clic sur « Plats brasserie » : l'onglet actif est « Pâtes (spaghetti ou penne) » (`revue/tab-brasserie.png`). La boucle garde la dernière famille dont `top <= ligne` ; en deux colonnes, la voisine de droite gagne toujours, donc toute rubrique de gauche est mal désignée. Correction : à `top` égal, garder la première (ou la rubrique cliquée), ou passer la liste en une colonne.
4. **F1-4 Contrastes axe « serious »** : `.annee` sur maison, #8db1a3 sur #f4f0e6 = 2,06:1 (attendu 3:1, `site.css:154`) ; « Dimanche » sur infos, #1e4b35 sur #8db1a3 = 4,23:1 à 15 px (attendu 4,5:1, `site.css:170`). Toutes largeurs. Correction : assombrir le 1984 (ou le retirer, voir F2-7) ; encre `--color-encre` ou fond plus clair pour la case du dimanche.

### F2 mineurs
1. **Syntaxe** (`pages/index.astro:63`) : « Ouverte le 13 juillet 1984 à la place de l'ancien café Le Sportman, Maurice l'a lancée, Teresa l'a rejoint… » : « Ouverte » se rapporte à Maurice. Écrire : « La brasserie a ouvert le 13 juillet 1984 à la place de l'ancien café Le Sportman. Maurice l'a lancée ; Teresa l'a rejoint quelques mois plus tard. »
2. **Énumération bancale** (`pages/maison.astro:32`) : « des produits frais et la tradition, avec une touche de nouveauté, de la viande de Famenne, du fromage de Maredsous… » : la viande semble être la « nouveauté ». Faire deux phrases.
3. **Jargon « lignes »** : « 15 rubriques · 94 lignes », « Toute la carte, 94 lignes », « 11 lignes + », « 4 lignes sur la carte ». Un restaurant écrit « plats et boissons » ; dans les en-têtes, le nombre seul suffit.
4. **Vedettes de la carte** (`pages/carte.astro:28`) : trois cartes égales, surtitrées toutes « Maison », sans prix ni description. La carte client ne dit pas « maison » pour les boulettes (`carte.txt`, « Boulettes … sauce Sambre et Meuse ») : mention non prouvée. Retirer le surtitre (ou le garder au seul vol-au-vent) et afficher le prix.
5. **Photo d'ouverture = casserole de moules** (`index.astro`, photo 08), alors que les moules ne sont pas à la carte (dossier). Ouvrir sur un plat de la carte (07) ou sur la salle.
6. **Prix sans date ni réserve** : le dossier note « PDF d'octobre, millésime 2024 à confirmer » ; la page carte ne le dit pas. Ajouter « Prix relevés sur la carte d'octobre, à confirmer ».
7. **Page maison redondante** (`maison.astro:21-30`) : h1 « Depuis le 13 juillet 1984, avenue Albert Ier », puis « 1984 » géant, puis « La brasserie a ouvert le 13 juillet 1984 avenue Albert Ier ». À 1440 px, « Ier » reste seul à la ligne (`revue/pl-d.png`). Titre sans date (« Un café de quartier devenu brasserie ») et « Albert Ier » insécable.
8. **Plan factice** (`infos.astro:39-41`) : une bande diagonale sur quadrillage qui ne représente pas le quartier, « stylisé » dit seulement dans l'`aria-label` (`revue/pl-d.png`). Mettre un vrai tracé (OSM en SVG), ou la façade avec l'adresse et l'itinéraire, ou une légende visible « plan illustratif ».
9. **og.png** : « Avenue Albert Ier 149, Namur » chevauche le cadre ovale de la photo (le mot « Namur » passe sur la bordure). Réduire le corps ou décaler la photo.

### F3 finitions
1. Recherche de la carte : les en-têtes gardent « 7 lignes − » quand une seule ligne est affichée (`revue/c-search-1440.png`).
2. Carte bureau : une rubrique ouverte laisse la colonne voisine vide sur toute sa hauteur.
3. En-tête à 94 % d'opacité sans flou : le texte transparaît derrière le logo et la nav (planche QA accueil, m-02 et m-05). Fond opaque.
4. Remplissage : « Choisir à table, c'est encore mieux », « la carte vous attend sur la table », légende « La salle : banquette pétrole, sets de cuir, médaillons verts. » (redit l'alt).
5. La 404 reprend la description de l'accueil.

## Ce qui est bien (à ne pas casser)
1. Le motif des boiseries (médaillons, frise, mascotte sur la 404) : propre à ce restaurant et cohérent d'une page à l'autre.
2. La carte : 94 prix exacts, `<details>` natifs, recherche insensible aux accents avec état vide, ancres qui ouvrent la rubrique.
3. L'honnêteté des données : aucun avis, aucune note ni récompense inventés, sources de presse liées, menu des fêtes périmé écarté.
