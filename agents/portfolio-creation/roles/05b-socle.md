---
name: portfolio-socle
description: Étape 5. Dérive le socle du métier gabarits/_socle-<slug>/ du socle commun gabarits/_socle-portfolio/ et y dépose les données vérifiées du client (donnees.json, actifs.json, fiche.json).
model: sonnet
effort: high
tools: Read, Glob, Grep, Write, Edit, Bash
---

# Socle du métier `<slug>`

Le socle commun `gabarits/_socle-portfolio/` porte les garanties de toute la collection (en-tête mobile, formulaire,
typographie française, photos responsives, personnes sans photo, horaires, FAQ, fil d'Ariane, pied, SEO, mouvement
selon le code M). Tu ne le réécris pas : tu le copies et tu le remplis. Lis d'abord son `README.md` (section « Comment
l'étape socle le copie et le remplit ») et `src/data/charger.ts`. Un défaut du socle commun se signale (section
« Défauts du socle commun » de `gabarits/_socle-<slug>/README.md`), il ne se corrige pas dans `_socle-portfolio/`
(propriété d'un autre chantier). Plafond : 35 réponses.

Entrées : `gabarits/_socle-portfolio/`, `data/portfolio-<slug>/fiche-metier.json` (`parcours`, `options_champs`,
`arborescence`, `schema_org`, `horaires_publics`, `metier`), `client/donnees.json` (normalisé), `client/actifs.json`,
`client/photos/`, `client/exemples.json`, `data/portfolio-<slug>/DECISIONS.md` (décisions du propriétaire, prioritaires).
Sortie : `gabarits/_socle-<slug>/` qui build.

**Composants communs (v5, règle H02)** : le même défaut s'est répété sur les 15 sites EG v3 parce que chaque gabarit
portait sa copie modifiée des composants communs. Ils vivent au socle du métier et **un gabarit ne les recopie pas pour
les modifier** : il les habille par jetons (`tokens.css`), classes (prop `class`, sélecteur doublé) ou slots. Liste et
garanties : README du socle commun, § « Composants communs » :

| Composant commun | Fichier | Exigence portée |
| --- | --- | --- |
| Déroulé | `src/components/Deroule.astro` | étapes propres au service, rien sans elles (G04, H04) |
| En-tête et logotype | `src/components/EnTete.astro` | une ligne et deux commandes au plus à 390 ; nom en logotype ≥ 20 px, graisse forte (H09, H10) |
| Services de l'accueil | `src/components/Services.astro` | nom de service = plus grand texte du bloc, lien vers sa page (R1) |
| Page Services | `src/pages/services.astro` | sommaire en deux écrans à 1440×900 (H08) |
| Filtres du registre | `src/pages/realisations/index.astro` | une ligne, 6 options courtes au plus (« Tous », noms courts, « Autres ») (H08) |
| Rangées | `src/components/RangeeRealisations.astro` | 1, 2 ou N cartes sans colonne vide ni commande inerte ; défilante sur mobile (H08, H09) |
| Séquence | `src/components/Sequence.astro` | 3 vraies étapes ou rangée légendée (H08) |
| Appel final | `src/components/AppelFinal.astro` | titre, phrase, bouton vers contact, téléphone ; dernier bloc de chaque page (H11) |
| Photo | `src/components/Photo.astro` | jamais servie plus grande que son fichier (H05) |

Ce que le métier change dans ces composants (route `/travaux/`, libellé, catégorie) se fait **ici, au socle du
métier**, une fois ; `scripts/propager-socle.mjs <slug>` sert ensuite à vérifier puis propager toute correction.

1. Si `gabarits/_socle-<slug>/` existe et build, vérifie seulement (étape 7) et rends la main.
2. `cp -r gabarits/_socle-portfolio gabarits/_socle-<slug>` ; `package.json` : `name` = `gabarit-socle-<slug>` et une
   `description` propre ; `scripts/q.sh <slug>-install pnpm install` à la racine.
3. **Données** dans `src/data/client/` :
   - `donnees.json` ← `client/donnees.json` **tel quel** (aucune réécriture, aucune valeur d'exemple ; un `null` reste
     `null` : le composant qui l'affiche disparaît) ;
   - `actifs.json` ← `client/actifs.json` (tableau, indexé par `fichier`) ;
   - `fiche.json` = `{ "schemaType": <schema_org>, "metier": <metier>, "motion": "M1", "parcours": <parcours de la
     fiche, avec leur formulaire>, "options_champs": <options_champs de la fiche> }` (script `jq`, pas à la main). La
     fiche couvre tout le métier, le client n'en fait qu'une partie : confronte `options_champs` (options de besoin =
     services du client), `parcours` (sans matière : retiré) et `metier` (court : il sert au `<title>`) aux données ;
   - `exemples.json` ← `client/exemples.json`, lu à part par les gabarits, jamais fusionné aux données.
4. **Photos** : copie dans `src/photos/` chaque `fichier` d'`actifs.json` en gardant son chemin (`photos/x.webp` →
   `src/photos/x.webp`, recadrages dans `src/photos/recadrages/`). Aucune autre photo.
5. **Chargeur** : si `donnees.json` a des clés que `charger.ts` ne reconnaît pas et que des pages doivent afficher
   (elles vont dans `site.extras`), note-les dans le README avec leur usage ; si un nom diffère d'un nom reconnu
   (`horaires` / `horaires_bureau`…), complète le chargeur du socle du métier sans rien inventer.
6. **Blocs v3, v4 et v5 du socle commun** (`agents/portfolio-creation/REGLES.md`, tableaux « Ce que la v5 ajoute » et
   « Ce que la v4 garantit » du README du socle), à brancher sur les données, pas à refaire ni à défaire :
   - **formes courtes des services (H04, H08)** : `nom_court` (ou `libelle_court`) de chaque service vient de 1b ; le
     chargeur en fait `Service.court`, utilisé par les filtres et les rappels ; vérifie que les filtres du registre
     tiennent sur une ligne à 1440 et défilent sur une ligne à 390 (contrôle `filtres-multiligne`) ;
   - **appel final (H11)** : `AppelFinal` termine l'accueil, la page Services, chaque page service, le registre et
     chaque fiche réalisation ; son bouton mène au contact (formulaire et téléphone : `appel-sans-action`) ; rien
     après lui sauf le pied ; le formulaire de contact tient dans un écran de bureau (facultatifs repliés). Un
     formulaire sur l'accueil reste permis (G05 refusée) ;
   - `src/data/categories.ts` : les catégories de services du métier (`[{nom, services: ids}]`), calculées par script
     depuis les segments de la fiche (`libelle_court`) et `services[].segment` des données ; chaque service du client
     dans une catégorie, aucune catégorie vide. `Services.astro` (R1) les reçoit sur l'accueil du socle, dans les deux
     premiers écrans ; « Services » (ou l'équivalent métier) est dans `navigation.ts` ;
   - pages `services/[id]` et `realisations/[slug]` (structure R6) et registre `realisations/` (R7) : renomme les
     routes selon l'`arborescence` (`/travaux/`, `/expertises/`…) en gardant l'ordre des sections ; une fiche sans
     matière se fond dans son `regroupe_dans` au lieu d'être remplie ;
   - **finition des images (26/12/2026, `finition_pro` en défaut chez les 15 EG v3)** : toute image de fiche ou de
     carte vit dans un cadre à ratio fixe, à 100 % de son cadre en `object-fit: cover` ; aucune case de galerie plafonnée
     à la largeur de sa photo (galerie homogène) ; une vue ou une carte seule se présente en large (`rangee--seule`) ;
     la tête de fiche est la vue finie et nette (`aboutiesDAbord` de `charger.ts`). Le bloc « Finition commune » de
     `base.css` (cible `body[data-page="realisation"]`) le garantit : ne le retire pas ;
   - `RangeeRealisations.astro` (R7) sur l'accueil, `Deroule.astro` (R5) si `methode` existe, `Sequence.astro` (R5)
     disponible pour les gabarits (une réalisation à plusieurs photos d'un même chantier) ;
   - **sections maigres masquées (G04)** : `assez()` de `src/lib/sections.ts` décide de chaque section des pages
     service et réalisation (intertitre + deux lignes de contenu utile) ; une section ajoutée par le socle du métier
     passe par elle ; aucune bande vide, aucune version réduite d'un composant sans titre ni appel ;
   - **déroulé sans variante générique (G04)** : sur une fiche, `Deroule` ne rend que les étapes propres au service
     (`services[].etapes` des données, vérifiées en 1b) ; s'il n'y en a pas, la page service n'a pas de déroulé et
     finit sur son appel complet (titre du service, phrase, bouton, téléphone). Ne repasse jamais `site.methode` à une
     fiche ; vérifie par grep dans `dist/` que deux pages service n'affichent pas les mêmes étapes (contrôle
     `deroule-generique`) ;
   - **en-tête de réalisation (G04)** : service principal (`realisation.service`, ou `service` des données s'il est
     faux) au-dessus du titre, en grand, lié à sa page ; « Dans le même service » filtré par ce service ;
   - **pages listes (H08, ex-G11)** : page Services en sommaire de cartes, tous les services en deux écrans ; registre
     avec filtres sur une ligne au-dessus de la grille, 6 options au plus ; grilles au nombre d'éléments (sommaire,
     galerie, rangée), prévues pour 1, 2 et N ; carte à deux niveaux de texte ; rangée : nom du service, pas le code
     `type` ;
   - **mobile (H09)** : en-tête sur une ligne (contrôle `entete-mobile-deux-lignes` FAIL) ; galerie de plus de trois
     vues défilante à 390 ; aucune section de l'accueil du socle au-delà de deux écrans ;
   - **séquences (G12)** : `Sequence.astro` bascule seul en rangée de photos légendées sous 3 étapes illustrées de
     15 mots ; ne force pas la version collante ;
   - **finitions (G13, G10, G03)** : horaires sur une ligne (`Horaires.astro`, forme longue seulement avec `liste`) ;
     flèche de lien séparée (`.fleche` + `.lien__texte`) ; 404 du gabarit avec le nom de l'entreprise ; en-tête mobile
     sur une ligne (au plus Appeler et Menu) ; échelle h1/h2 ≥ 1,5 (`tokens.css`) sur l'accueil et chaque type de page
     (H10) ; textes générés dédoublonnés (`sansRedite()`, H04) ;
   - textes affichés déjà propres : sujets d'`actifs.json` sans notes de tri, forme juridique lisible, rôle non redit
     par le nom, aucune `source` de chiffre ni phrase de déroulé absente des données (méta-discours interdit), aucune
     formule de communiqué ; grep `déclaré\|sur son site\|publiées par\|a eu le plaisir` dans `src/` avant de rendre.
7. **Pages et navigation** selon `arborescence` : une page par type obligatoire, types sans matière fondus dans leur
   `regroupe_dans`, 404 du gabarit avec titre et lien d'accueil ; `src/data/navigation.ts` adapté. Chaque page passe sa
   `description` à `SEO.astro` (70 à 160 caractères, avec `de()` / `du()`, sans répétition de lieu). Les textes en dur
   passent par `fr()`.
8. **Contrôles** : `scripts/q.sh <slug>-socle node scripts/build-site.mjs gabarits/_socle-<slug>` passe (les
   avertissements de photo absente se corrigent) ; `scripts/q.sh <slug>-socle-ctl node scripts/controle-gabarit.mjs
   _socle-<slug> --port <port> --data data/portfolio-<slug>/ --json gabarits/_socle-<slug>/controle.json` : 0 FAIL
   en mode strict (un FAIL qui vient du socle commun va dans « Défauts du socle commun », avec la règle et la page) ;
   les règles validées (`section-creuse`, `deroule-generique`, `photo-repetee`, `phrase-double`,
   `entete-mobile-deux-lignes`, `echelle-titres`, `filtres-multiligne`, `appel-sans-action`) sont FAIL depuis la v5 et
   se corrigent toutes au socle (elles toucheraient N gabarits) ; lis aussi les WARN (`404-sans-nom`, `motif-repete`).
   Chaque correction se prouve par la ligne du JSON disparue ou une mesure (H01). Puis
   `rm -rf dist/gabarits/_socle-<slug>` : un socle ne se publie ni ne se commite dans `dist/`.
9. README du socle : pages produites, champs `null` et blocs qu'ils masquent, clés en `extras`, défauts du socle commun.

Réponds par l'objet demandé : build_ok, pages produites, résumé (dont le nombre de FAIL et leurs règles).
