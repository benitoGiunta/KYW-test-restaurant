# Revue raw-skills · Grains de Folie · passe 2

Verdict : A_CORRIGER (F0 : 0 · F1 : 0 · F2 : 1 · F3 : 9). Une seule phrase à réécrire avant publication.

Lecture en une ligne de l'idée du site : le tablier du traiteur (photos découpées en bavette et surpiquées, formules en poches, cordon orange entre les sections).

## Scores /10

- Design : 7,5. Le titre ne passe plus sur la photo (0 px de recouvrement à 8 largeurs, 320 à 1920) et les sujets des découpes sont entiers.
- Usabilité : 8. Les quatre liens tiennent à 320 (bord droit 300 px) ; à 1280 x 720 le bouton du hero s'arrête à 635 px.
- Créativité : 7. Métaphore du tablier propre à ce client, inchangée.
- Contenu : 7,5. Plats, personnel et matériel du client ajoutés ; une affirmation fausse sur le formulaire de devis.
- Technique : 9. Build OK (QA), 0 erreur console, 17 liens internes en 200, axe complet 0 violation (6 pages à 390 et 1440), 0 débordement, CLS 0, LCP mobile 944 / 1808 ms (QA).

## Méthode

- `QA-revue2.md` et planches accueil et Formules (La maison, Lieux, Contact non capturées par le QA).
- Script ciblé : 6 pages (dont `404.html`) x 320, 360, 390, 768, 1024, 1280 x 720, 1440, 1920 ; axe, console, débordement, titre sur photo, navigation, liens ; puis clics de navigation, clavier, mouvement réduit. Journaux `.logs/gdf-rs-p2-*.log`.
- Texte de `dist/` confronté à `donnees.json`, `dossier.md`, la page Formules du client et le formulaire de https://www.grains-de-folie.be/devis/ (lu le 02/01/2027).

## Vérification de REVISION-1

| id | annoncé | constaté |
|---|---|---|
| R1 | corrigé | OK : 0 px de recouvrement titre / photo |
| R2 | corrigé | OK : quatre liens entiers et cliquables à 320, 360, 390, sans masque |
| R3 | corrigé | OK : « Trois fondateurs, une même tablée » |
| R4 | corrigé | OK : plats garden party et food truck conformes à la page du client, « Personnel et matériel » |
| R5 | corrigé | OK : « Des châteaux de Wallonie… » |
| R6 | corrigé | OK : hero = hauteur d'écran à 1024 x 768, 1280 x 720, 1440 x 900, 1920 x 1080 |
| R7 | corrigé | OK : La maison et Contact sans chevauchement |
| R8 | corrigé | OK : tablée, salle et carte « Échoppe belgo-belge » entières |
| R9 | corrigé | OK : descriptions courtes sur l'accueil, engagements sur Formules seulement |
| R10 | corrigé | OK : « La liste des salles », légendes descriptives (voir N3) |
| R11 | corrigé | OK : 4 photos entières à 1440, 2 x 2 à 390 |
| R12 | impossible | Admis : rien d'inventé, deux points notés au RAPPORT pour le client |
| R18 | à surveiller | Clos : 0 erreur après 6 clics, retour et avance |

## Findings

### F2

**N1 · F2 · T-faux : le formulaire de devis n'a pas de champ « formule ».** `src/pages/contact/index.astro:31`.
Preuve : le site écrit « Date, lieu, nombre d'invités, formule souhaitée : tout se précise dans le formulaire. » Le formulaire du client a : nom, prénom, e-mail, téléphone, date, lieu, trois nombres de personnes (apéritif, repas, soirée), message, consentement. Aucune liste ni case de formule. Défaut présent dès la passe 1, non relevé alors.
Correction : « Date, lieu, nombre d'invités : tout se précise dans le formulaire. La formule souhaitée peut s'ajouter dans le message. »

### F3 (finitions)

**N2 · Titre d'accueil collé au bord à 320 px.** `src/styles/global.css:116`. « d'événements » finit à 318 px sur 320 (gouttière gauche 20 px). Baisser le plancher du `clamp` (2.5rem).

**N3 · Légende « En plein air » non prouvée.** `src/pages/lieux/index.astro:14`. La photo 10 montre une tente ou une verrière ; le sujet indexé est « Fontaines à boissons aux agrumes sur caisses en bois ». Proposer « Aux boissons ».

**N4 · Canonical de la 404 vers une adresse absente.** `src/layouts/Base.astro:13`. `404.html` déclare `…/raw-skills/404/`, qui n'existe pas. Omettre canonical et `og:url` sur la 404.

**N5 · RAPPORT périmé.** `RAPPORT.md:15` dit encore « Garden party et food truck : description neutre ».

**R13 · Tics de gabarit (persiste).** Surtitre sur chaque H1, numéros 01 à 05 et 01 à 04, « La carte du traiteur » sans carte (`formules/index.astro:25`).

**R14 · Typographie (persiste).** 17 apostrophes droites et 7 courbes, 10 espaces sécables avant « : » ou « ? ». Visible à 320 sur La maison : une ligne commence par « : c'est ainsi ».

**R15 · Deux « Demander un devis » empilés (persiste)** en bas des pages (bandeau puis pied).

**R16 · Mobile (persiste).** En-tête collant de 110 px ; téléphone et e-mail du pied hauts de 20 px.

**R17 · Plan de Contact (persiste).** Ligne pointillée non nommée ; à 390 px les libellés font 8 à 11 px.

## Ce qui est bien (à ne pas casser)

1. La photo d'accueil et son titre : tablier brodé, hero à la hauteur exacte de l'écran, plus de collision.
2. La base technique : axe à 0, aucun débordement de 320 à 1920, contenu visible en mouvement réduit, lien d'évitement en premier, focus 3 px, mention KYW, logo et `noindex` sur les 6 pages.
3. Les textes des formules, repris du client sans prix, avis ni chiffre inventé.

## Hypothèses

- R13 à R17 étaient hors périmètre de la révision 1 : ils restent en F3 et ne bloquent pas.
- Liens sociaux externes non testés.
