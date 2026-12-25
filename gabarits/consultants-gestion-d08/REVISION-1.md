# REVISION-1 — consultants-gestion-d08 (25/12/2026)

Verdict calculé : A_REVISER (note stricte 6.6). Build OK ; `controle-gabarit` : voir fin. Preuves : `qa/revision-1/*.png`,
mesures Playwright (scratchpad `consultants-gestion-r1/verif.mjs`, `repro.mjs`, `bouclage.mjs`).

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 7 | F1 | Bouton collant sur l'e-mail (390/360) | **Fait** : plus de bouton collant sous 640 px (sticky retiré partout) ; ordre retour → jauge → bouton. | montage-financier 390 : `position: static`, e-mail y 770 non couvert (elementFromPoint), bouton y 857 sous la jauge (838). |
| 8 | F1 | Récapitulatif « Taille de l'organisation2 à 9 » | **Fait** : gouttière `column-gap: 1.5rem`, libellés ≥ 12rem ; sur l'accueil et les fiches le tableau cède la place à la lettre signée (#12). | contact : dl à deux colonnes avec gouttière (une colonne < 480). |
| 9 / 3 | F1/F3 | R-Medic et Houppe deux fois | **Fait** : « Ouvertures de capital » exclut les cas déjà racontés. | innerText accueil : R-Medic 1, Houppe 1. |
| 10 | F1 | Validation douteuse, « Atelier » | **Non reproduit** (20 chargements, accueil + acquisition, remplissage du contrôle : 20/20 succès) ; « Atelier Meuse » saisi → lettre « je dirige Atelier Meuse » ; contrôle : 0 WARN formulaire-envoi-rempli. Les champs facultatifs le disent (« … (facultatif) » dans le texte vide, via `Trou.astro`). | `repro.mjs`, `controle-revision.json` (mesures.formulaires : succès sur /, contact, acquisition). |
| 11 / 2 | F1/F2 | Héros et 404 à x=50 | **Fait** : l'ouverture garde la largeur du site (75rem) ; la marge « Selon votre besoin » tient dedans (14-16,5rem). | 1440 : logo x 120, h1 x 120 (accueil et 404). |
| 1 | F2 | Question sans source sur /contact | **Fait** : remplacée par « Quand faut-il commencer à préparer une cession ? » (exemples.json, faq-quand-preparer). | grep : « dossier prêt » absent de dist. |
| 12 | F2 | Envoi sans récompense | **Fait en partie** : après l'envoi, h1 et consigne s'effacent (gardés pour les lecteurs d'écran), la phrase revient complétée en grand avec les mots saisis soulignés, signée « — Nom, Société », puis « Votre demande est arrivée au cabinet Closing, à Namur. Nous vous répondons à <e-mail>. ». **Délai non écrit** : donnée absente du dossier (règle 2), ajoutée à `client/a-demander-au-client.md`. | `qa/revision-1/envoye-1440.png`. |
| 13 | F2 | Aucun mouvement visible | **Fait dans M0** (CSS seul) : au chargement, les soulignés se tirent l'un après l'autre (masque qui se retire, 0,12 s d'écart) ; passage accueil → fiche par transition de vue (`view-transition-name: phrase`), coupée en mouvement réduit. « L'associé concerné » non appliqué : aucune donnée ne relie une expertise à un associé (ajouté aux questions client). Au repos, normal et réduit restent identiques (voulu : aucun état d'animation ne survit). | CSS `@keyframes tirer`, `@view-transition`. |
| 14 | F2 | Retours à la ligne qui bougent | **Fait** : une proposition par ligne (`.prop`), champs texte à largeur fixe (13ch, e-mail 17ch), message sur une ligne fixe qui défile, réponse en marge sans effet sur la hauteur (rangée 1fr). | y des six trous identiques vide/rempli : 1440 « 300,359,359,417,529,632 » ; bouton 625-685 dans les deux états (1280×800 : 600-658). |
| 15 | F2 | Pages intérieures au même gabarit | **Fait en partie** : études de cas (premier dossier déplié, registre filtrable), portraits en grille ; la recomposition de chaque page par la phrase n'est pas faite (hors budget de la passe). | — |
| 16 | F2 | Études de cas | **Fait** : premier dossier ouvert (situation, rôle, suite) ; registre filtrable par opération (radios + `:has`, sans JS). | 390 : 1 `details[open]`, filtre « rapprochement » → 3 lignes sur 28, scrollWidth 390. |
| 17 | F2 | Mots-clés « Préparation : … » ; « notre… » | **Fait** : `DEROULE_PHRASES` (voix.ts) réécrit le déroulé en deux phrases adressées au dirigeant, sans ajout (expertises, fiches, réponse en marge) ; atouts avec majuscule et point. | grep « Préparation : » absent de /expertises/. |
| 18 | F2 | « Ce que contient votre demande » | **Fait** : section retirée (la phrase et ses textes vides la portent). | innerText accueil : absent. |
| 19 / 5 | F2/F3 | Portraits | **Fait** : deux colonnes au téléphone, trois alignés dès 640 px. | cabinet 360 : 152 px × 2 ; accueil 390 : 167 × 2 ; 768 : 3 à la même y (215 px). |
| 20 | F3 | Jauge dans le bouton | **Fait** : filet au-dessus du bouton à 390. | jauge y 838 < bouton 857. |
| 21 | F3 | Menu 390 | **Fait** : filets 45 %, liens t-l 60 px, page courante soulignée lavande et grasse. | `qa/revision-1/menu-390.png`, aria-current « Expertises ». |
| 22 | F3 | Fil d'Ariane, Namur, linkedin | **Fait** : barre en fin de ligne (::after) ; bureau de Namur retiré de la liste quand il répète l'adresse ; « LinkedIn ». | innerText pied : pas de « linkedin ». |
| 4 | F3 | Mentions sous la flottaison | **Fait au repos** : à 1440×900, avertissement et RGPD à 720-825 (consigne masquée ≥ 1200, redite du h1) ; besoin choisi, la réponse dépliée repousse les notes à 857. | verif 1440. |
| 6 | F3 | Avertissement V2 reformulé | **Fait** : texte exact partout. | voix.ts. |

## Contrôle
- Premier passage : 1 FAIL contraste « Bouclage » (/expertises/conseil-financier-strategique/, 1440) : faux positif connu (titre sous l'en-tête
  collant au pas de 900 px du contrôle, haut à 1866 sous la bande 1800-1876) ; corrigé en décalant (temps des fiches courtes un peu plus aérés, +16 px).
- Après rebuild : **0 FAIL, 2 WARN** (`qa/controle-revision.json`) : phrases-copiees-accueil sur /etudes-de-cas/ et /expertises/levee-de-fonds/
  (titres d'opérations des données, aussi listés à l'accueil ; justifié). `apercu.png` recopié (haut de l'accueil changé).
