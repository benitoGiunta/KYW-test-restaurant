# Revue portfolio · Rive Avocats · passe 2

Verdict : PUBLIABLE (0 F0, 0 F1, 0 F2, 9 F3)

Lecture en une ligne de l'idée du site : le visiteur se reconnaît dans une phrase à la première personne, l'avocate qui répond apparaît dans une arche entre les mots, puis le déroulé du premier contact.

Scores /10 :
- design 7,5 : hero cohérent de 320 à 1920 px et téléphones intégrés sans recouvrement ; la composition tablette (768, 820) reste distendue et le hero turquoise se répète sur toutes les pages.
- usabilité 8 : en-tête mobile sur une ligne, numéros au premier écran sur les tailles testées, destinataire du formulaire annoncé avant le bouton.
- créativité 7 : la phrase découpée autour du portrait reste propre au site.
- contenu 7,5 : parcours des deux associées repris du site du cabinet, matières complètes sur les cartes, aucune invention relevée.
- technique 8,5 : 14 pages à 1440 et 390 px, 0 erreur console ou réponse 4xx, 0 lien interne mort, 0 débordement, axe = seul `landmark-no-duplicate-contentinfo` (moderate).

## Vérification des corrections de REVISION-1

| id | état | preuve (mesure de cette passe) |
|----|------|--------------------------------|
| R1 | corrigé | 320, 360, 375, 390, 412 px (accueil et famille) : 1 ligne, en-tête 109 px, `scrollWidth` = largeur, bas à -16 px une fois masqué |
| R2 | corrigé | cartes : Richir 3 matières, Velle 4 |
| R3 | corrigé | 7 tailles de 768x1024 à 1920x1080 sur 6 pages : téléphone dans le premier écran, aucun chevauchement |
| R4 | corrigé | pénal : Me Velle ; jeunesse : Me Velle ; famille, étrangers, « Je ne sais pas » : Me Richir ; annoncé avant le bouton ; e-mail préparé en pénal pour Velle |
| R5 | corrigé | paragraphes des deux fiches confrontés à `richir.txt` et `velle.txt` : fidèles |
| R6 | corrigé | https://avocats.be/deontologie : HTTP 200, titre « Déontologie \| AVOCATS.BE » |
| R7 | corrigé | 768, 1024, 1440 : le bouton part avec l'en-tête (-61 à -13 px), revient à la remontée ; l'en-tête revient aussi au focus clavier |
| R8 | corrigé | déroulé réduit aux titres sur matières et fiches, `/avocats/` ne redit plus l'accueil ; reste un doublon sur les pages matière (N2) |

Déontologie : grep § 9 sur `dist/` = seules occurrences `%20` / `%2C` de l'URL d'itinéraire. Aucun avis, chiffre commercial, promesse, comparaison, « spécialiste » ni tarif. Mise en garde présente sur le formulaire. Mentions : BCE, adresse, téléphones, e-mails, lien déontologie ; barreau non écrit car non prouvé par le dossier. `noindex` et mention KYW sur les 14 pages. Contenu visible sans JavaScript et en mouvement réduit (mesuré sur accueil, rendez-vous, pénal).

Signalements du QA écartés : `color-contrast` de la 404 (réponse brute de `serve.mjs`, absent sur `/404.html`), `skipLinkFirst: false` (premier Tab = « Aller au contenu »), WARN robots/sitemap (faux positifs connus sous `base`).

## Findings restants (finitions, non bloquants)

- **R9 (F3, non traité)** À 768x1024 et 820x1180, phrase en petit corps au milieu, arche détachée en bas, grands vides (`/`, fiche Richir).
- **R10 (F3, non traité)** Cibles sous les 44 px de `deontologie.md` § 8 à 390 px : e-mails et téléphones de `/mentions/` (36 px), liens de titres de matière sur `/matieres/` (29 px).
- **R11 (F3, non traité)** `landmark-no-duplicate-contentinfo` sur toutes les pages (`.pied` + pied KYW).
- **R12 (F3, non traité)** Meta description identique sur l'accueil, `/mentions/` et la 404.
- **R13 (F3, non traité)** « Une formation continue : … nourris par une formation continue » ; champs obligatoires du formulaire non signalés avant l'envoi.
- **N1 (F3)** À 1280x650, la légende « Me Richir vous répond » est coupée par le bas du premier écran (`base.css:62`).
- **N2 (F3)** Pages matière : la ligne résumé (`Reponse.astro:14`) énumère les mêmes situations que « Ce que recouvre la matière au cabinet » juste en dessous (`matieres/[id].astro:24`).
- **N3 (F3)** `photos/namur.webp` pèse 311 Ko (seuil 300 Ko) pour un affichage dans l'arche (contact, mentions, 404).
- **N4 (F3)** Formulaire : un choix explicite « Me Richir » avec la matière « Droit pénal » (absente de ses matières) prépare l'e-mail pour elle sans le signaler.

## Ce qui est bien

1. Entrée par phrases à la première personne, reliées à la matière et à l'avocate, jusque sur la 404.
2. Formulaire honnête : destinataire annoncé, mise en garde, aucun envoi depuis le site.
3. Sobriété déontologique : initiales à la place des portraits manquants, rien d'inventé.
