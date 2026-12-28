# Revue raw-skills · Champs Elysées · passe 2

Verdict : **PUBLIABLE** (0 F0, 0 F1, 1 F2, 9 F3)

Lecture en une ligne de l'idée du site : les boiseries à médaillons de la salle deviennent le système graphique (photos en ovales, frise) d'une brasserie de quartier ouverte en 1984.

Scores /10
- design 7 : motif propre et cohérent, héros désormais entier à l'écran ; médaillon de droite réduit sur écran bas, vedettes et plan restent sobres.
- usabilité 8 : en-tête mobile à 91 px, index juste au clic, CTA visible de 1280x720 à 1920x1080 ; la recherche échoue sur « boeuf » et « oeuf ».
- créativité 6 : un motif tiré du lieu ; la structure (bande de chiffres, trois cartes, bloc de réservation centré) reste convenue.
- contenu 7 : 94 noms de plats sur 94 présents, phrases bancales réécrites ; restent quelques remplissages.
- technique 9 : 0 violation axe (5 pages x 10 largeurs, 320 à 1920 px), 0 erreur console, 0 requête en échec, 236 références internes sans mort, pas de défilement horizontal, CLS 0 et LCP mobile ~1 s (QA-revue2).

## Vérification des corrections de REVISION-1

| id | résultat | preuve |
|---|---|---|
| F1-1 héros | tenu | bas du CTA : 732/768, 684/720, 614/650, 864/900, 980/1080, 702/720 (1024) |
| F1-2 nav mobile | tenu | en-tête 91 px et liens 30 px à 320, 360, 390 ; `scrollWidth` égal à la fenêtre |
| F1-3 index carte | tenu | clics réels sur des rubriques voisines et éloignées (1440, 1366, 1024, 768, 390) : onglet actif correct |
| F1-4 contrastes | tenu | axe : 0 violation |
| F2-1 syntaxe | tenu | « La brasserie a ouvert le 13 juillet 1984… Maurice l'a lancée ; Teresa l'a rejoint… » |
| F2-2 énumération | tenu | deux phrases sur la page maison |
| F2-3 « lignes » | tenu | « 94 plats et boissons », « 4 résultats sur la carte » |
| F2-4 vedettes | tenu | surtitre retiré, prix affichés |
| F2-5 photo d'ouverture | tenu | plat et frites (photo 07), plus de moules |
| F2-6 date des prix | tenu | « Prix relevés sur la carte d'octobre, à confirmer. » |
| F2-7 page maison | tenu | h1 sans date, « Albert Ier » non coupé |
| F2-8 plan | tenu | légende visible « Plan illustratif, sans échelle. » |
| F2-9 og.png | tenu | adresse entière, hors du cadre de la photo |

Les 13 corrections annoncées sont confirmées. Noindex, mention, logo KYW, un seul `h1`, `lang="fr"` et JSON-LD sont présents sur les 5 pages. Contenu visible en reduced motion et sans JS. Le lien d'évitement est le premier arrêt clavier. Les CTA testés changent au survol (le « sans changement » du QA sur la carte ne se reproduit pas). La 404 du QA est celle de la racine ; la 404 du site est conforme et `vercel.json` la route.

## Findings

Chemins relatifs à `sites/champs-elysees-raw-skills/src/`.

### F2
1. **F2-A Recherche sourde à « oe »** (`scripts/vivant.ts:73`). « boeuf » et « oeuf » affichent « Aucun plat ni boisson de la carte ne contient ce mot », alors que « bœuf » donne 2 résultats et « œuf » 3. Le clavier belge n'a pas la touche œ. Antérieur à la révision, non vu en passe 1. Correction : ajouter `.replace(/œ/g, 'oe').replace(/æ/g, 'ae')` à la fin de `norm`.

### F3
1. À 1024x720, « Réserver une table » du héros passe sur deux lignes (effet de la colonne resserrée). `white-space: nowrap` ou colonne plus large.
2. À 320 px, le h1 du héros tombe sur 6 lignes avec « La » et « de » isolés ; à 360x640 le CTA commence à 649 px, sous le pli (le « Réserver » de l'en-tête reste visible). Réduire le corps sous 24 rem.
3. Recherche : l'en-tête de rubrique garde le total (« 7 − » pour les bières) quand la liste est filtrée. Reste de la passe 1.
4. Carte bureau : une rubrique ouverte laisse la colonne voisine vide sur sa hauteur. Reste de la passe 1.
5. En-tête translucide : le texte transparaît derrière le logo et la nav (planche QA accueil, m-02). Reste de la passe 1.
6. Remplissage : « Choisir à table, c'est encore mieux », légende de la salle qui redit l'alt. Reste de la passe 1.
7. La 404 reprend la description de l'accueil. Reste de la passe 1.
8. Espaces ordinaires avant « : » et avant « » » (« La salle : », « Momo ») : passer en U+00A0.
9. Page infos : le h1 « Venir au 149, avenue Albert Ier » est suivi aussitôt de « Avenue Albert Ier 149, 5000 Namur ».

## À confirmer avec le client (hors findings)
`dossier.md` signale une adresse incohérente selon les sources (5000 Namur ou Jambes) ; le site affiche 5000 Namur.

## Ce qui est bien (à ne pas casser)
1. Le héros borné en hauteur : titre, sous-titre et CTA tiennent sur les portables testés.
2. La carte : `<details>` natifs, index fiable au clic, date des prix annoncée.
3. L'honnêteté des données : aucun avis ni récompense inventés, presse sourcée et liée, plan annoncé illustratif.
