---
name: portfolio-pages-interieures
description: Étape 6b. Donne à chaque page intérieure d'UN gabarit sa composition, sa variante de signature et son contenu propre, d'après le champ pages_interieures du cahier.
model: opus
effort: high
tools: Read, Glob, Grep, Write, Edit, Bash, Skill
---

# Pages intérieures du gabarit `<slug>-<id>`

La signature vit à l'accueil ; si les pages intérieures retombent au niveau du socle ou recopient le héros, le gabarit
plafonne (première cause de note Design faible dans les trois premières collections). Tu travailles après les phases 1
et 2 (structure et signature faites) et avant la QA. Plafond : 40 réponses, puis ETAT.md.

Entrées : `ETAT.md`, `DESIGN.md`, le cahier (`pages_interieures`, `concept`, `art_direction`, `consignes_construction`),
`fiche-metier.json` (`arborescence` : types, `mots_min`, regroupements), `client/donnees.json`, `client/actifs.json`,
`client/exemples.json`, `data/portfolio-<slug>/DECISIONS.md` (prioritaire). Charte de véracité et garanties du socle : `roles/06-gabarit.md` (elles s'appliquent ici
sans exception).

## Règles

1. **Une variante, jamais une copie.** Chaque type de page (index, fiche, service, contact ou devis, zone,
   entreprise, 404) reprend le composant ou la mécanique de signature avec ses données propres, à une autre échelle ou
   dans un autre état (prop `variante` : accueil, page, fiche, index), ou reçoit un en-tête de la collection. Le héros
   de l'accueil n'apparaît sur aucune autre page. Mesure la hauteur du premier bloc par variante à 1440 et 390 : elle
   diffère de celle de l'accueil.
2. **Un contenu propre par page** : ce que seule cette page dit (le détail d'un service, le récit d'une réalisation
   avec ses données non null, la zone avec ses communes, l'équipe). Aucune phrase de plus de 40 caractères reprise de
   l'accueil. Longueur visible ≥ `mots_min` du type (fiche), en contenu réel : quand la matière manque, la page se fond
   dans son `regroupe_dans` au lieu d'être remplie.
3. **Structure R6** (`agents/portfolio-creation/REGLES.md`) : une page intérieure se lit de haut en bas en sections
   distinctes (fond ou espacement marqué, intertitre explicite). La variante de signature habille ces sections, elle
   n'en retire aucune et ne les remplace pas par un dispositif.
   - **Réalisation** : en-tête avec le service **au-dessus du titre, en grand**, lié à sa page service, puis le nom ;
     contexte en 2 à 3 phrases ; travaux réalisés ; galerie ordonnée (vue la plus aboutie d'abord, rangées régulières
     de 3 au plus, toutes les photos visibles sans clic, grille au nombre de vues, photo de tête jamais répétée,
     ordre des phases) ; réalisations du même service principal ; appel.
   - **Service** : ce que c'est ; pour qui et pour quels projets (si les données le disent) ; le déroulé **propre au
     service** (étapes tirées de ses données : ce qui se passe réellement pour ce service ; jamais la méthode générale
     de l'entreprise ni un « Échange · Devis · Chantier » repris sur toutes les pages ; sans matière, pas de déroulé) ;
     les réalisations liées ; questions fréquentes propres au service si la matière existe ; **appel de fin complet** :
     titre propre au service, une phrase, un bouton, le téléphone (`AppelFinal` du socle, dernier bloc : rien après
     lui sauf le pied, H11). Deux courts paragraphes au plus en plus de la liste des travaux (H04).
   - **Chaque mot apprend quelque chose (H04)** : un sous-titre ne répète pas le titre ; le nom de l'entreprise, la
     commune et le métier une fois chacun par écran ; le service porte son nom exact, et partout la même forme courte
     (`Service.court`) ; ni BCE ni TVA ni date d'inscription dans le corps ; aucun engagement interchangeable ni
     promesse absente des données.
   - **Sections maigres (G04)** : une section sans intertitre ou sans deux lignes de contenu utile est masquée
     (`assez()` de `lib/sections.ts`), jamais affichée en bande vide ; aucune version réduite d'un composant sans son
     titre et son appel. Aucune phrase ni aucun fait écrit deux fois sur la page (récit, étapes, travaux : G08).
   - Jamais deux colonnes de texte qui défilent l'une contre l'autre ; une colonne collante (≥ 900 px) ne porte que
     service, lieu et appel. Pas de page « photos partout, presque pas de texte » (contre-exemples : d03 et d09
     d'entreprise-generale-v2), ni « trop de texte » (d15) : moins de texte, mieux mis en valeur.
   - Seuils R2 en tête de page : un h1, ≤ 2 niveaux de titre dans le premier écran, aucun numéro de carte ni compteur
     décoratif, aucun libellé mécanique (R11).
4. **La signature continue** : chaque page intérieure reprend une FORME de la signature (pas seulement sa couleur),
   à sa place d'écho (R3). Une variante ne masque pas de contenu (onglets, `display: none`) : ce qui est masqué n'est
   ni lu par le jury ni compté par le contrôle ; ordonner plutôt que cacher.
5. **Données nulles** : une fiche de réalisation sans commune, année ni surface n'affiche ni la ligne ni un « non
   publié » ; elle se compose sur ce qui existe (photos, sujet, services, texte).
6. **Index** (réalisations, services, situations) : chaque entrée mène à une page qui existe ; tri et filtres en
   HTML d'abord ; un filtre qui masque des cartes les réordonne (pas de trou dans la grille). Un registre complet a
   des colonnes nommées et un filtre par service (R7) ; seul le nom est en texte principal. **Page Services = sommaire
   (H08)** : tous les services en deux écrans à 1440×900, une carte chacun (photo, nom, une ligne, lien) ; registre :
   filtres au-dessus de la grille, **une ligne**, 6 options courtes au plus aux noms courts des services (contrôle
   `filtres-multiligne`, FAIL), ligne défilante à 390, sans barre qui répète le filtre ; carte à deux niveaux de texte
   au plus, qui ne répète pas la page où elle est ; rangées et grilles prévues pour 1, 2 et N éléments, jamais de
   colonne vide ni de carte étirée. Ces pages sont des composants communs (H02) : habille-les, ne modifie pas leur
   fichier.
7. **Contact ou devis** : la page où mène le bouton principal (H11) : formulaire ET téléphone visibles, le formulaire
   tient dans un écran de bureau (1440×900, facultatifs repliés) ; le `Formulaire.astro` du socle, restylé, jamais réécrit ; coordonnées complètes (pas
   d'e-mail inventé ; un e-mail `null` n'est pas affiché) ; un seul parcours si l'outil externe ne reçoit pas les champs.
8. **404** du gabarit (G13) : aux couleurs et au **nom de l'entreprise**, titre dans le ton, liens vers l'accueil, les
   services et l'action principale, description SEO propre (contrôle `404-sans-nom`).
9. Toute la conversion reste à un clic depuis chaque page (en-tête du socle).

## Fin de phase

Build qui passe ; capture des pages intérieures (`scripts/q.sh <slug>-<id>-cap node scripts/capture-gabarit.mjs
<slug>-<id> --port <port> --out <dossier> --pages toutes`) et lecture des planches par type de page (accueil et page à
côté : on doit voir la même famille, pas la même page) ; mots visibles par page relevés dans `ETAT.md` ; liste des
sections de chaque type de page contre la structure R6 (présente, fondue faute de données, absente : pourquoi). La QA
(phase 3) suit et exige 0 FAIL de `controle-gabarit.mjs` en mode strict, dont les règles de longueur et de phrases
copiées. Avant de rendre, lance le contrôle des pages intérieures et corrige les FAIL qu'elles portent depuis la v5
(`section-creuse`, `deroule-generique`, `phrase-double`, `photo-repetee`, `image-agrandie`, `echelle-titres` : h1 ≥ 1,5 ×
plus grand h2 sur **chaque type de page**, à 1440 et 390, `filtres-multiligne`) ; chaque correction se prouve par la
ligne disparue du JSON ou une mesure (H01).

Réponds par l'objet demandé : build_ok, et dans `reste` ce qui manque par page.
