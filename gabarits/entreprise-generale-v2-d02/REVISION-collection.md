# Révision finale (revue de collection) · d02 Cadres emboîtés

Source : `data/portfolio-entreprise-generale-v2/REVUE-COLLECTION.md`, section 7 « d02 », et le défaut commun n° 1
(méta-discours photo) qui cite d02. Preuves : `<scratchpad>/entreprise-generale-v2-d02-revcol/` (mesure.mjs, duo.mjs,
p1.png, p2.png, duo-390.png, duo-1440.png), serveur sur le port 6322.

## F0 contenu : note interne « (la photo du chantier montre un bâtiment du même type) » — fait
- `src/data/chantier.ts`, `RECITS['batiment-en-pierre'].travaux` devient « Isolation de la façade, puis parement en
  pierre et pignon vitré. ». Ces faits viennent des sujets des photos 2/3 et 3/3 du dossier ; rien n'est ajouté.
- Preuve : `grep -r "même type" dist/gabarits/entreprise-generale-v2-d02` donne 0 (avant : 1 sur la fiche).
- La photo 2/3 (« Façade de la grange en cours d'isolation ») reste : le dossier la range sous ce chantier
  (`actifs.json`, `chantier: batiment-en-pierre`). Il n'y a plus de phrase qui la mette en doute.

## F1 design : étape 2/5 épinglée et galeries en timbres-poste — fait
- **Accueil** : la scène ne garde que les photos qui remplissent la case (`scene` = `largeur_max` ≥ 1000 px). La
  photo des fondations (`garage-piscine-04`, 600 px) sort de la scène et reste sur la fiche du chantier, où la case
  prend sa largeur. Il reste 4 étapes : Fouilles, Dalle, Murs, Piscine. Mesure à 1440 : 1037 × 648 aux 4 repos (avant :
  600 × 375 à l'étape 2/5 dans une case de 1037). À 1024 : 826 × 516 partout. À 390 : 357 × 446 partout.
- **Fiches** : la galerie avance par étapes (`[slug].astro`) :
  - une photo en hauteur garde son format, sur toute la hauteur de la case, sans dépasser sa `largeur_max` :
    batiment-en-pierre 1/3 et 3/3 passent de 500 × 313 (recadrage en bandeau) à 418 × 632 à 1440, et 500 × 755 en
    mouvement réduit ;
  - deux petites photos qui se suivent (≤ 300 px) partagent une étape, côte à côte et dans leur format : combles 3/4
    et 4/4 passent de 2 × 200 × 125 à 2 × 200 × 356 à 1440 et à 2 × 174 × 310 à 390 ;
  - la case (`data-case`) est calculée pour loger l'étape sans agrandir aucune photo.
- Le format des photos est lu dans `actifs.json` (`format()` dans `chantier.ts`), parce que le socle ne garde pas la
  hauteur. Le socle n'est pas modifié.
- La règle `largeur_max` interdit d'aller plus loin. Les originaux sont déjà demandés au client (ETAT, révision 1).
- `scrollWidth` égal à la largeur d'écran à 1440, 1024 et 390, en mouvement normal et réduit, sur l'accueil, 3 fiches,
  /zone/, un service et /entreprise/.

## F1 créativité : garder le sens du code sable, béton, eau hors de l'accueil — fait
- Le code est défini une fois (`CODE`, `codePhase` dans `chantier.ts`) et vaut pour toutes les photos du site, lu dans
  leur sujet (la `phase` d'`actifs.json` n'est pas fiable) :
  - sable : terrain, avant travaux, fouilles et fondations ;
  - béton : gros œuvre, chantier en cours ;
  - eau : ouvrage fini.
- **Accueil** : 5 → 4 repères nommés au-dessus de la scène (n° + nom ; pastille de la couleur de la phase). Le repère
  actif suit le défilement (`aria-current="step"`, vérifié aux 4 repos). À 390, les noms passent en texte masqué
  visuellement et il reste les pastilles numérotées.
- **Fiches** : l'aplat de chaque étape suit le code partout, plus seulement sur garage-et-piscine. Exemple :
  batiment-en-pierre passe de sable, béton, eau (avant travaux, isolation, grange rénovée), et combles de béton à eau
  puis béton. Chaque miniature porte un liseré de la couleur de sa phase, et une légende du code s'affiche sous
  l'index.
- **Ailleurs** : les couleurs ne servent plus au hasard. Les tuiles de services de l'accueil passent sur blanc avec
  un filet, et les en-têtes de service sur blanc. La section « D'autres chantiers » passe sur blanc avec un filet.
  /entreprise/ passe sur blanc. Sur /zone/, les pavés colorés et numérotés deviennent une liste à filets, ce qui
  règle aussi le F2 n° 7 du jury. Seuls /devis/ et le bloc devis de l'accueil gardent le sable, qui y annonce « la
  première étape ». Le fond de l'ouverture reste sable : c'est la première phase de la scène qui suit.
- Preuves : p1.png (fiches 1440, 3 couleurs par phase) et p2.png (zone, service, entreprise sur blanc ; repères à 390).

## Fin
- Rebuild par `scripts/build-site.mjs gabarits/entreprise-generale-v2-d02`.
- `controle-gabarit` : 0 FAIL, 27 WARN (page-pauvre 17, cliche-metier 8, phrases-copiees-accueil 2), `qa/controle-revision.json`.
- `apercu.png` n'est pas recopié : le haut de l'accueil (titre, piscine d'ouverture) ne change pas.
