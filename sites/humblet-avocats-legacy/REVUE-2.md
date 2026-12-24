# Revue legacy · Cabinet d'avocats Humblet (BH avocats) · passe 2

Verdict : **PUBLIABLE** (0 F0, 0 F1, 1 F2, 7 F3)

Lecture de l'idée : le site du cabinet repris et clarifié, avec l'équipe en photo noir et blanc en tête, le doré du logo pour l'action et un contenu entièrement factuel.

## Scores /10

| Critère | Note | Preuve |
|---|---|---|
| Design | 7,5 | accueil 1440 : photo d'équipe et noms alignés sous les personnes ; mentions avec colonne gauche vide |
| Usabilité | 8 | bouton « Prendre rendez-vous » au premier écran mobile (bas à 464 px sur 844) ; menu, Échap, lien d'évitement, erreurs de formulaire en français |
| Créativité | 6 | les trois noms sous les trois chaises ; le reste est sage (attendu en legacy) |
| Contenu | 8,5 | honoraires, frais, horaires, parcours et parking conformes à `site-actuel/textes/` ; matière non prouvée retirée |
| Technique | 8 | 12 pages x 5 largeurs : 0 débordement, 0 erreur console, 0 requête externe, 335 liens et ancres sans un mort ; CLS mobile encore à 0,053 |

## Vérification des corrections de REVISION-1

| id | résultat | preuve |
|---|---|---|
| F0-1 « Droit fiscal » | **tenu** | absent des matières de la fiche ; les 2 « fiscal » de `dist/` sont la phrase du Parcours (« cabinet fiscaliste », « le droit fiscal »), fidèle à la source |
| F1-1 CLS / Google Fonts | **en partie** : voir F2-1 | 0 requête externe, 2 woff2 préchargés, mentions à jour ; CLS passé de 0,088 à 0,053, pas à 0,001 |
| F2-1 JSON-LD | **tenu** | 1 bloc `LegalService` sur chacune des 12 pages, deux adresses, téléphone, e-mail, horaires sans mercredi |
| F2-2 rendez-vous mobile | **tenu** | bas du bouton : 556 px (320), 464 (390), 440 (768), 354 (1024) ; au bureau, bouton d'en-tête |
| F2-3 photo de porte | **tenu** | 900w (38 Ko) à 320, 390, 768 ; 1400w (81 Ko) à 1024 ; 198 Ko à 1440 ; LCP mobile bridé 1,2 s |

## Findings

### F2-1 · performance · le titre d'accueil passe sur trois lignes avec la police de repli
- Où : accueil ; `src/layouts/Base.astro:13` (`Jost repli`, `size-adjust: 92%`).
- Preuve : 390 px, CPU x4 + 1,6 Mbit/s, 150 ms : 4 chargements sur 5 à 0,052 + 0,001 = **0,053** (le 5e à 0,001). Avec les woff2 bloqués, le `h1` mesure 139 px au lieu de 92 à 390 et 412 px (photo à y 534 au lieu de 488) ; à 1440 px, 209 au lieu de 139. Au bureau, le CLS mesuré reste sous le seuil (0,001 à 0,023).
- Cause : « Saint-Servais, Namur » tient de justesse en Jost à 390 px, pas en repli à 92 %.
- Correction : ramener `size-adjust` de `Jost repli` vers 88 % (valeur calculée, non essayée), puis vérifier woff2 bloqués que le `h1` a la même hauteur à 390, 412 et 1440 px. Cible CLS ≤ 0,05.

### F3 (non traités par la révision ciblée, toujours présents)
- F3-1 : pied de page à 1440, « Cabinet secondaire de Me / Bénédicte Humblet » : espace insécable après « Me ».
- F3-2 : e-mail vide, le message dit encore « Cette adresse semble incomplète » (`contact.astro`) ; écrire « Indiquez votre e-mail ».
- F3-3 : axe `landmark-no-duplicate-contentinfo` (moderate, `.pied`) sur les 12 pages ; seule violation axe à 390 et 1440.
- F3-4 : 16 px calculés sur les adresses et liens du pied, `p.pied__legal`, `p.garde` (contact) et `p.source` (honoraires) ; déontologie § 8 : 17 px.
- F3-5 : mentions légales à 1440, tout le texte en colonne droite sous un titre seul.
- F3-6 : photo d'équipe petite à 390 px ; photo de bureau des fiches centrée hors grille à 1440.
- F3-7 : matières, « avec les questions qu'ils couvrent » ; trois libellés reformulent `expertises.txt`.

## Couverture

`QA-revue2.md` et ses planches (accueil, cabinet, 404 brute), postérieurs au build ; aucun fichier de `src/` plus récent que `dist/`. Complément ciblé : 12 pages (dont `404.html` réel) à 320, 390, 768, 1024 et 1440 px, axe complet à 390 et 1440, CLS/LCP bridés, menu, formulaire vide et rempli (0 requête d'envoi), reduced motion (0 texte masqué), grep déontologie § 9, confrontation du texte aux sources. Mention, logo KYW, `noindex`, `lang`, un seul `h1`, titres et descriptions uniques : 12 pages sur 12.

## Constats écartés

- QA : contraste et lien de 20 px sur la 404 : capture de la réponse brute de `serve.mjs` ; le vrai `404.html` n'a ni l'un ni l'autre.
- Grep § 9 : « 21 % » (TVA publiée), « expert » (frais d'expert du barème), « réussite » (« prime de réussite », mots du cabinet, à côté de l'art. 446ter), « 91 % / 92 % » (CSS).
- sloplint sur le HTML de `dist/` : FAIL 20, 26a, 34 dus à la CSS liée sous `base`, non lue par l'outil.

## Hors site

`data/avocats/humblet-avocats/donnees.json` (`avocats[0].matieres`) contient toujours « Droit fiscal » : à retirer avant de le réutiliser pour les autres variantes.

## Ce qui est bien (à ne pas casser)

1. La tête d'accueil : photo du cabinet, noms alignés sous chaque personne, Noémie Mura sans « Me », présentée comme juriste et secrétaire.
2. La page honoraires : trois méthodes, huit frais, TVA et article 446ter repris en entier, lisible au mobile.
3. Le formulaire : mise en garde au-dessus du bouton, `mailto:` annoncé comme tel, erreurs explicites.
