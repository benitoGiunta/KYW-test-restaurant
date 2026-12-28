# Revue raw-skills · El Greco · passe 2

Verdict : **PUBLIABLE** (F0 : 0, F1 : 0, F2 : 1, F3 : 6)

Lecture en une ligne de l'idée du site : la carte d'une maison grecque peinte au lavis bleu, sans photo, qui fait réserver par téléphone.

Base : `QA-revue2.md` et ses planches (accueil, carte), survols et focus, puis contrôles ciblés sur les 5 pages à 320, 390, 768, 1024, 1440 et 1920 px (`.logs/el-greco-r2-mesure.log`, `.logs/el-greco-r2-b.log`).

Mesures : build OK ; 0 erreur console et 0 réponse 4xx ; 21 liens internes, 0 mort ; 0 débordement de page ; un `h1`, `noindex`, mention et pied KYW sur les 5 pages ; CLS 0, LCP mobile 952 à 960 ms (QA). Axe complet à 390 et 1440 : une seule violation, sérieuse et décorative (La maison).

La « 404 » du QA (contraste, cible 128 × 20) est la 404 racine servie par `serve.mjs` ; le `404.html` du site n'a aucune violation axe.

## Corrections de REVISION-1 (10 sur 10 vérifiées)

| id | résultat | preuve |
|---|---|---|
| 1 boutons | tenu | texte visible 6 px avant la fin de l'aplat au repos, 6 largeurs ; au survol aussi (planche `h-*`) |
| 2 lavis | tenu | `lavis.webp` 2425 × 795 (245 Ko), `lavis-m.webp` 1400 × 459 (114 Ko) ; héros net à 390 et 1440 |
| 3 plan | tenu | plus de plan dessiné ni de flèche ; adresse et lien OSM |
| 4 accompagnements | tenu | 4 lignes sur la carte, conformes à la phrase du site client (`site-actuel/`) |
| 5 heures | tenu | « de 18 h à 23 h » (pied et Venir) |
| 6 source des avis | tenu | « avis relayé par Trustindex » |
| 7 avis recyclés | tenu | 5 auteurs, chacun une seule fois |
| 8 taches sur les plats | tenu | retirées, grille 2 + 3 à filets |
| 9 en-tête mobile | tenu | 98 px en haut, 54 px après défilement (320, 390, 768) ; la rangée des pages redescend au focus (Maj+Tab depuis Réserver) |
| 10 grillades | tenu | 5 familles ouvertes, Grillades et Poissons compris |

## Findings

### F0
Aucun.

### F1
Aucun.

### F2
1. **Guillemets français sans espace insécable.** `src/pages/index.astro:42` et `:50`, `src/pages/maison.astro:18` et `:43` : espace ordinaire après « et avant ». À 390 px, le « » » reste seul sur sa ligne sous la grande citation de l'accueil (`home/m-04-scroll.png`) et sous la phrase de La maison. Correction : U+00A0 des deux côtés, sur les 6 citations.

### F3
2. **« 1986 » en filigrane** (`.annee`, La maison) : `color-contrast` sérieux à 390 et 1440 (texte `aria-hidden`), et le bandeau du `h1` coupe le bas des chiffres. Repris de la passe 1.
3. **Points décimaux** : « verre 6.00 » deux fois dans les vins (`carte/`). Attendu « 6,00 € au verre ».
4. **Formulations et signatures** : « 62 lignes, toutes avec leur prix » (jargon) ; « trouilhet edith », « lf gh » bruts ; « UN AVIS » affiché comme un nom d'auteur sur l'accueil (nouveau avec la correction 7).
5. **Venir, depuis le retrait du plan** : le bloc « À Bouge » ne garde qu'une adresse à gauche et un lien « Ouvrir le plan » isolé au milieu (1440) ; adresse écrite trois fois et phrase d'horaires deux fois (WARN `audit.mjs`).
6. **Petit surtitre blanc sur le lavis** : « Cuisine grecque familiale » a 6 à 14 % de pixels de fond sous 4,5:1 selon la largeur (12 % à 320). Lisible sur les captures, mais axe ne mesure pas ce cas ; assombrir la zone ou grossir le surtitre.
7. **Ordre de tabulation mobile** : marque, puis la rangée des pages affichée au-dessus d'elle, puis Réserver.

## Scores /10
- **Design : 7.** Héros net et palette tenue ; aucune image de cuisine ni de lieu, et Venir paraît vide à droite.
- **Usabilité : 8.** Téléphone partout, en-tête mobile de 54 px au défilement, carte filtrable avec index suivi.
- **Créativité : 6.** Le lavis du logo donne une identité, répétée sur beaucoup d'éléments.
- **Contenu : 8.** Carte, accompagnements et avis alignés sur le dossier ; quelques détails de forme.
- **Technique : 8.** CLS 0, LCP sous 1 s, rien d'invisible sans JavaScript ni en mouvement réduit.

## Ce qui est bien
1. La carte : familles utiles ouvertes, accompagnements lisibles, index collant qui suit la lecture.
2. Les boutons au lavis, entiers au repos comme au survol, et un focus visible.
3. Le repli de l'en-tête mobile, qui garde la marque et Réserver.

Hypothèses : heures « 18 h à 23 h » reprises du site client, sans jours confirmés (Trouve Ton Resto indique 22 h certains soirs) ; JSON-LD sans `openingHours` accepté pour la même raison. Serveur de contrôle sur le port 4993, arrêté.
