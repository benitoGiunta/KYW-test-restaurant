# DESIGN.md : Grains de Folie, variante awwwards « Le minutage »

## Brief

- **Sujet** : Grains de Folie, traiteur événementiel (SRL « Grains de Folie Traiteur »), siège BCE Rue des Pieds d'Alouette 39, 5100 Namur. Baseline du client : « Créateur d'émotions culinaires ».
- **Alerte activité** : aucun restaurant ouvert au public, aucune carte à prix (dossier.md). Décision prise sans question : le site est celui du traiteur ; la « carte » devient la page des formules (`/carte/`), sans prix (« sur devis ») ; la « réservation » devient la demande de devis (`/reservation/`). À signaler à l'orchestrateur.
- **Publics** : responsables d'événements d'entreprise (B2B, la plus grande partie), particuliers qui organisent une réception, habitués des salles partenaires. Métier : obtenir un devis, comprendre les cinq formules, se rassurer sur le sérieux (équipe, lieux, références).
- **Ressources** : 33 photos du client (service, buffets, bar, food truck, tables ; 2 portraits d'identité à confirmer), logo, 11 salles partenaires, 10 références clients citées sur le site actuel, 2 contacts nommés.
- **Contraintes** : site statique Astro sous `base`, aucun backend, noindex, pied KYW.
- **Hypothèses** (toutes aussi dans RAPPORT.md en phase 3) : adresse Namur et téléphone +32 497 02 13 46 de la fiche (le site actuel affiche Ciney et +32 490 11 25 52, non corrigé) ; pas d'horaires d'ouverture ; moments de soirée illustratifs ; descriptions de la garden party et du food truck illustratives (`placeholder: true`).

## Trois concepts

| | A. Le minutage | B. La pincée | C. La serre |
|---|---|---|---|
| Territoire | Le métier : la feuille de route d'une soirée | La matière : le grain, le dosage, la recette | Le lieu : les restaurants éphémères d'hiver, le verre et la buée |
| Phrase | Le site est la feuille de route d'une soirée, de 16 h à minuit ; chaque section a son horaire. | Chaque page est dosée comme une recette dont la folie est un ingrédient mesuré. | On regarde les événements à travers une vitre embuée qui se dégage. |
| Règle de mise en page | Un rail horaire ouvre chaque section ; le fond passe du lin au noir au fil de la page. | Colonnes en « quantités » (g, cl) | Cadres vitrés, flou qui se lève |
| Verbe | Minuter | Doser | Dégager |
| Palette | Lin de nappe, noir de tablier, orange du logo | Sel, grain, orange | Vert de serre, verre, blanc |
| Ancre | Cinq formules, de la garden party au food truck (site) | « Grains » du nom | Les Serres d'Hiver (Domaine de Béronsart), Le Cocon d'Hiver |
| Originalité / adéquation / faisabilité / portabilité | 4 / 5 / 5 / 2 | 3 / 3 / 4 / 4 | 4 / 3 / 2 / 3 |

**Test de l'échange** : « chaque section a son horaire, le fond tombe de jour à nuit » ne tient qu'avec un traiteur d'événements, dont le produit est une soirée. Avec un restaurant de carte, la phrase est fausse : A passe. B tient avec n'importe quel restaurant (style). C dépend de photos que le client n'a pas.
**Choix : A**, parce que le produit d'un traiteur est le déroulé d'une soirée et que ses cinq formules se rangent naturellement sur une ligne de temps. B fournit un détail (le pied : « Parlons de votre prochaine soirée » en grande échelle). C fournit la 404 (« Hors minutage », écran noir), reprise dans le concept.

## Concept Card

- **Idée** : le site est la feuille de route d'une soirée Grains de Folie, de 16 h à minuit.
- **Métaphore** : le minutage (run of show) que tout organisateur d'événement tient en main : chaque moment a son heure et son responsable.
- **Signature (et recette)** : le rail horaire. Un horaire (« 18:30 ») en orange ouvre chaque section ; en phase 2, un compteur d'heure scrubbé au scroll (`motion.md`, nombre scrubbé par ScrollTrigger) avance de 16:00 à 00:00 pendant que le ton bascule de Nappe à Tablier.
- **Émotion (3 premières secondes)** : « ils ont tout prévu, à la minute ». Le grand nom en display, la serveuse au tablier, la feuille de route des cinq moments sous les yeux.
- **Verbe** : minuter (poser chaque chose à son heure). Traduction mouvement : les blocs arrivent à l'heure dite, jamais en désordre ; easing `ease.out`, pas de rebond.
- **Capture** : la page d'accueil à mi-scroll, rail « 20:00 À table » sur la photo plein cadre, chiffres 5 / 11 / 3 sous le titre.
- **Ancre** : les cinq formules réelles du client et ses onze salles partenaires ; l'ordre horaire (garden party, walking dinner, dîner assis, buffet, food truck) est illustratif.
- **Théâtre** : loader non (un visiteur B2B veut le devis en trois secondes, le rideau de transition suffit) ; GL non (les photos de service sont la matière, un shader ne les améliore pas).

## Système

- **Palette** (références réelles : le logo et les tabliers du client, nappes de lin) :
  - `ground` Nappe `#e8e6e0` ; `ink` Tablier `#111216` ; `muted` `#55534d` (jour) / `#a9a7a1` (nuit) ; `line` ink à 28 % ; `accent` orange du logo, `#b8400c` sur Nappe (contraste 5:1), `#ff6a2b` sur Tablier ; `curtain` Tablier.
  - Défaut n° 1 écarté : fond lin mais sans serif contrasté ni terracotta ; l'orange est celui du logo du client, et le noir est un tablier, pas un « acide sur noir ».
- **Typo** : Clash Display 500/600 (Fontshare, titres, horaires, chiffres) et General Sans 400/500 (texte, UI), 4 fichiers, 2 préchargés. Échelle fluide `--t-mega` (3,6 à 12,5 rem), `--t-xl`, `--t-l`, `--t-m`, `--t-body`, `--t-s`, `--t-xs` ; interlettrage -0,05 em (mega), -0,04 (xl), -0,03 (l) ; interligne 0,84 à 0,98 ; `text-wrap: balance` ; corps 16 à 18 px, 1,55 ; mesure 58 ch ; chiffres `tabular-nums` ; insécables dans les horaires, téléphone, « 5 100 Namur ».
- **Grille** : 12 colonnes (gouttière fluide), lignes fortes : le rail horaire (filet pleine largeur en tête de section) et la colonne 8 (médias). Quatre humeurs d'espacement (`--s-tight`, `--s-med`, `--s-large`, `--s-vast`). Rayon : 0, partout.
- **Mouvement (à réaliser en phase 2)** : easing `ease.out` pour les arrivées, `ease.inOut` pour le rideau ; durées 0,6 à 0,7 s (transition), 0,9 s (révélations). Rôles de hover : CTA = remplissage inversé ; nav et liens texte = soulignement qui se retire ; index des formules = aperçu photo plus grand au survol (phase 2). État de repos : le compteur d'heure du rail avance d'une minute toutes les quelques secondes ; immobile en `prefers-reduced-motion`.
- **Plan de composition (accueil)** : 1. affiche (h1 mega, texte, photo 4/5, feuille des 5 moments) ; 2. paire asymétrique 18:30 ; 3. index des formules avec vignettes ; 4. plein cadre 20:00 avec trois chiffres ; 5. triptyque nuit 22:30 (colonnes décalées) ; 6. mur des salles 23:45 ; 7. pied « Fin de soirée » (numéro de téléphone en grand). Carte : en-tête, index grand format, mur de photos « ce qui circule », cinq atouts. Histoire : paire (photo + récit), équipe, références. Devis : contacts en grand + formulaire mailto, quatre informations à préparer.
- **Mobile 390** : le h1 passe devant, la photo en second, le texte ensuite ; la feuille des moments et « ce qui circule » deviennent des bandes `overflow-x` avec `scroll-snap` ; l'index des formules garde horaire, nom, vignette ; le téléphone du pied passe à `--t-l`.
- **Test de généricité** : « un modèle générique atterrirait-il ici ? » Oui sur trois points, changés : (1) hero en photo plein écran avec titre centré, remplacé par une affiche typographique à photo verticale ; (2) trois cartes « nos services », remplacées par un index horaire ; (3) pied en quatre colonnes de liens, remplacé par le téléphone en très grand.

## Sur-utilisation de la skill (phase 1)

1. [x] Trois concepts, trois territoires, notés, ancre, test de l'échange : tableau ci-dessus.
2. [x] Aucun exemple travaillé de concepts.md (ni braise, ni pavage, ni mise en place sur le gril, ni cadre, ni solde courant, ni phrase unique) : le minutage est propre au traiteur d'événements.
3. [x] Concept Card au format exact, verbe « minuter » compris (arrivées à l'heure dite).
4. [x] Concept au pied (`Footer.astro` : « 00:00 Fin de soirée »), à la carte (`carte.astro`, rail 16:00 à 23:00), à la réservation (rail « Aujourd'hui »), à la 404 (`404.astro`, « --:-- Hors minutage »).
5. [x] Moment signature : rail horaire (`Tc.astro`, `site.css` `.tc`) ; recette : compteur scrubbé, phase 2.
6. [x] Palette de 6 rôles dérivée du logo et des tabliers du client (`tokens.css:9-17`).
7. [x] Défauts évités : pas de crème + serif + terracotta, pas d'acide sur noir, pas de dégradé violet ni de verre dépoli, pas d'eyebrow sur chaque titre (le rail est une information, pas un surtitre), aucun 01/02/03 décoratif, ni Inter, ni Fraunces, ni Instrument Serif, ni Playfair.
8. [x] Test de généricité : voir Système.
9. [ ] « Details that separate 7 from 8 » : favicon de l'identité (cadran noir et orange, `public/favicon.svg`) fait ; OG composée depuis le hero (`public/og.png`) faite ; focus dans l'accent (`engine.css:focus-visible` avec `--c-accent`) fait ; pied en composition finale fait ; 404 dans le concept fait ; sélection : couleur du texte inversée (`::selection`, engine.css) ; reste à vérifier en phase 3.
10. [x] Polices : Clash Display 500/600 et General Sans 400/500, `public/fonts/`, `@font-face` dans `tokens.css`, préchargement des deux plus utilisées (`Base.astro`).
11. [x] Échelle fluide unique `--t-*`, grands sauts (mega 12,5 rem contre body 1,125 rem).
12. [x] Display réglé : interlettrage par taille, interligne 0,84 à 0,98, `text-wrap: balance`, `padding-bottom` des lignes pour les descendantes (engine.css `.split-line`).
13. [x] Corps 16 à 18 px, UI 12 à 14 px, mesure 58 ch.
14. [x] Typographie française : apostrophes ’, « », insécables sur horaires, téléphone, « Pour aller vite, ayez en tête : ».
15. [x] Grille 12 colonnes ; lignes fortes : filet du rail et colonne 8 ; cadre quatre coins non retenu (justifié : le rail horaire tient la structure).
16. [x] Familles de section : affiche, paire, index, plein cadre, triptyque, mur, pied : chacune une seule fois sur l'accueil.
17. [x] Hero en 3 s : nom, métier, devis et téléphone en vue à 1440×900 (CTA à y=673 à 722).
18. [x] Mobile 390 recomposé (voir Système) ; mesures de phase 1 : h1 left 16 px, aucun débordement d'élément à 390.
