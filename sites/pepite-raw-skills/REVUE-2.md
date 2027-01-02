# Revue raw-skills · Pépite, cave à manger · passe 2

Verdict : PUBLIABLE (0 F0, 0 F1, 2 F2, 9 F3)

Lecture en une ligne de l'idée du site : la voûte en brique de la cave devient la forme de toute l'interface (photos cintrées, niches, arcs entre sections), en cuivre, pierre et machine à écrire.

Base : QA-revue2.md et ses planches (accueil, carte ; dist postérieur aux sources), puis mesures maison sur 6 pages à 1440, 1024, 768, 390 et 320 px (axe-core complet, console, HTTP, débordement, liens, cibles, h1, noindex, mention, logo), héros à 17 tailles de fenêtre, captures ciblées (triptyque, maison, cave, infos, 404), reduced-motion, LCP et CLS sous CPU x4 et réseau lent. Serveur arrêté.

## Contrôles
- Axe : 0 violation. Console, requêtes en échec, images cassées : 0. Débordement horizontal : 0. Liens internes morts : 0. Reduced-motion : aucun contenu masqué.
- LCP mobile : 848 à 984 ms ; CLS : 0 sur les 5 pages ; 109 à 163 Ko transférés.
- La violation de contraste du QA sur la 404 (#6b787d, 4,36:1) ne se reproduit pas : `.kyw-footer__note` est en #55646a sur #f3f2ef, 0 violation sur `404.html` et sur une URL inconnue.

## Vérification de REVISION-1
| Finding | État | Preuve |
|---|---|---|
| F0-1 colis | corrigé | « Composition et prix : à demander à la maison. », trois niches égales, sans chiffres |
| F1-1 menu daté | corrigé | « Un menu récent de la maison · samedi 26 décembre 2026 » |
| F1-2 deux menus | corrigé | « Voici deux menus récents », chacun daté |
| F1-3 horaires samedi | corrigé | pied et /infos/ : « dès 10 h 30 le samedi », conforme à donnees.json |
| F1-4 héros | corrigé sauf tablette portrait | bas du bouton 678/720, 729/768, 861/900, 1043/1080, 1403/1440, 252/390 ; voir F2-1 |
| F1-5 triptyque | corrigé | bouteille, dessert et bougie visibles à 390, 768 et 1440 px |
| F2-1 « Venir » | corrigé | quatre liens entiers à 320, 360 et 390 px |
| F2-2 en-tête | corrigé | 92 px sur mobile portrait, non collant en paysage |
| F2-3 téléphone | corrigé | lien `tel:+32476620182` dans le bandeau |
| F2-4 prix du vin | corrigé | un seul titre « Vin au verre de 5,50 € à 12,50 € » |
| F2-5 urgence | corrigé | « Réserver une table » / « Réserver en ligne » |
| F2-6 phrase | corrigé | « envoyez un message avant de venir » |
| F2-7 gabarit | corrigé | numéros et troisième puce retirés ; reste voir F3-8 |

## Findings

### F2 (mineur)
1. **F2-1 · Bouton du héros coupé sur tablette portrait** (`src/styles/global.css`, bloc `@media (max-width: 52rem)` de `.scene__voute`, `aspect-ratio: 3 / 4`). Bas du bouton à 1034 px pour 1024 (768x1024) et 1086 pour 1080 (810x1080). Dans un navigateur avec barres, la fenêtre est plus basse encore. 800x1280, 820x1180 et 834x1112 passent.
   Correction : borner la hauteur de la voûte en `svh` sous 52rem (par exemple `max-height: calc(100svh - 10rem)`).
2. **F2-2 · « Les mots de la patronne » coiffe les photos au lieu de la citation** (`src/pages/maison.astro`, section `titre-mots`). À 1440 px, la citation occupe la colonne gauche sans titre ; le `h2` est à droite, au-dessus de « Une soirée aux bougies, en trois images. » et du triptyque. La citation touche presque cette colonne (environ 25 px).
   Correction : placer le `h2` au-dessus de la citation, titrer le triptyque par sa propre phrase, élargir la gouttière.

### F3 (finition)
1. « Une cave en pierre sous la rue Notre-Dame », « Descendez à la cave. », « des bougies sur les tables » (`maison.astro`) : le dossier n'écrit ni le sous-sol sous la rue ni des bougies permanentes (soirées de 2022).
2. Numéro affiché « 0476 620182 » ; écrire « 0476 62 01 82 ».
3. Apostrophes droites et courbes mêlées (« n'est », « d'excellents » contre « d’auteurs »).
4. Triptyque à défilement horizontal à 390 et 768 px sans indice.
5. JSON-LD : `opens` sans `closes`.
6. Sous 52rem, l'accroche « Assiettes à partager et vins vivants, rue Notre-Dame. » disparaît (`.scene__bas p { display: none }`) ; à 320 px le bouton passe sur deux lignes.
7. Sur /cave/, les trois niches ne portent qu'un nom sous un grand vide : elles paraissent inachevées. Réduire leur marge haute.
8. « Produits de cultivateurs locaux » vient d'avis Mapstr et se lit comme un engagement de la maison ; « Deux passages dans la maison » est obscur.
9. Panneaux du triptyque servis en 420 px de large pour 256 px CSS : un peu mous sur écran Retina (ajouter 630w).

## Scores /10
- Design : 8. Héros tenu de 1280 à 2560 px, triptyque lisible ; niches vides et section citation mal titrée.
- Usabilité : 8. Réservation et téléphone accessibles partout ; bouton coupé de 6 à 10 px sur deux tablettes portrait.
- Créativité : 7. Arcs et voûte propres au lieu, tenus sur toutes les pages.
- Contenu : 8. Menus datés, horaires et prix conformes au dossier ; restent quelques tournures d'ambiance.
- Technique : 9. 0 violation axe, 0 erreur, 0 débordement, CLS 0, LCP sous 1 s.

## Ce qui est bien
1. La voûte, du héros aux transitions, avec la vraie photo de la cave.
2. Les menus datés et le tableau d'horaires, clairs et fidèles à donnees.json.
3. Base technique propre, mention KYW, logo et `noindex` sur les 6 pages.

## Hypothèses et limites
- F3-1 traité comme tournure d'ambiance appuyée sur les photos, non comme invention bloquante (même classement qu'en passe 1).
- Survols, clavier et transitions repris du QA. Liens externes non appelés.
