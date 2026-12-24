# Revue legacy · Rive Avocats · passe 2

Verdict : BLOQUANT (un seul point, correction d'une ligne : téléphones absents des Mentions légales)

Lecture en une ligne de l'idée du site : le site d'origine remis en ordre (marine et turquoise, vue de Namur à côté d'un panneau de texte, diagonale du logo), avec des avocates joignables en un geste.

Scores /10
- design 7,5 : portraits passés à 192×240, grille nette de 320 à 1440 ; les pages filles restent dépouillées.
- usabilité 8 : menu mobile fermé après ancre (cibles de 52 px), 0 débordement sur 48 cas (8 pages × 320/390/768/961/1024/1440).
- créativité 5 : la diagonale reste la seule idée propre, normal pour la variante legacy.
- contenu 8 : faits fidèles au dossier, condition « Sinon » et liens « Famille » rétablis ; Mentions incomplètes.
- technique 8,5 : 0 erreur console, 0 réponse >= 400, 0 lien interne mort, LCP mobile 1136 ms et CLS 0 (QA-revue2), sloplint 0 FAIL / 1 WARN.

## Vérification des corrections de REVISION-1
| id | état | preuve (sur `dist/`) |
|---|---|---|
| F0-1 RGPD sans source | fait | page RGPD : « écrivez au cabinet […] ou à l'avocate qui suit votre dossier » ; Mentions : les 4 e-mails |
| F1-2 liens Famille | fait | groupe « Famille », Parents and Co'M et médiateurs agréés, URL du dossier |
| F1-3 « Sinon » | fait | étape 2 : aide juridique puis « Sinon, le tarif… » ; étape 3 : « Si vous décidez de continuer » |
| F1-4 documents par e-mail | fait | exception « documents que le cabinet vous demande » ; « décrivez brièvement l'objet » sur le bloc contact |
| F2-5 matières Velle | fait | « Droit des étrangers » sur sa page |
| F2-6 page Gribomont | fait | page absente de `dist/` et du sitemap, carte sans lien |
| F2-7 portraits | fait | 192×240 à 390 et 1440, visage de J. Richir lisible |
| F2-8 aide juridique | fait | lien https://avocats.be/aide-juridique, HTTP 200 |
| F2-9 doublons | fait, avec un défaut (F2-2) | une entrée par service, 0800 30 030 présent |
| F2-10 métadonnées | fait | 9 balises `og:*`, JSON-LD `LegalService` conforme à `donnees.json` ; canonical non ajouté (accepté, noindex) |
| F2-11 phrase sans verbe | fait (style : F3-3) | « Elle intervient dans les recours… » |

Déontologie : le grep du § 9 ne sort que « 3% » dans une URL ; ni avis, ni chiffre, ni « spécialiste », ni tarif inventé ; pas de formulaire ; mention KYW, logo et `noindex` sur les 8 pages ; un `h1` par page.

## Findings

### F0
1. **Mentions légales sans téléphone** (`deontologie`, § 7 « e-mail, téléphone » ; § 9 : tout manquement est bloquant). `src/pages/mentions-legales.astro:13-14` : le bloc « Contact » ne donne que les quatre e-mails ; 0 lien `tel:` dans la page, et le pied de page n'a pas de numéro (planche des pages non couvertes, 390 et 1440). Présent dès la passe 1, non relevé alors.
   Correction : ajouter les numéros publiés, nommés, en liens `tel:` : 0473/30.31.12 (Juliette Richir), 0472/33.09.58 (Violaine Velle), 0492/02.14.54 (Rosalie Dognies).

### F1
Aucun.

### F2
2. **Le 0800 30 030 ne s'appelle pas.** `src/data/site.ts:114` : « Écoute violences conjugales, 0800 30 030 » ouvre le site web, alors que « SOS Viol, 0800 98 100 » juste en dessous lance l'appel. Une personne en détresse sur mobile touche le numéro et quitte la page.
   Correction : le numéro en `tel:080030030`, le site dans un lien distinct. La liste « Général » du cabinet pointait aussi la page namuroise `…/services/juridique/ca-vaut-pas-lcoup-chr-de-namur/`, à reprendre pour ce second lien.

### F3
3. `src/data/site.ts:56` : « Elle intervient dans les recours […], le séjour, le séjour lié au travail et le regroupement familial » : lourd. Proposer « Elle traite les recours contre les décisions administratives, les dossiers de séjour (y compris lié au travail) et de regroupement familial. »
4. « Portrait de Hélène Gribomont » (`index.astro:59`, alt) : « Portrait d'Hélène Gribomont ».
5. `notre-philosophie` : espace sécable avant « : » dans « sur le terrain : hotspots » (`site.ts:74`) ; mettre U+00A0.
6. « Avocate, collaboratrice » (Lisa Signore) contre « Avocate collaboratrice » ailleurs : harmoniser.
7. axe `landmark-no-duplicate-contentinfo` (modéré) sur 8 pages sur 8 (`.foot` et pied KYW) : passer `.foot` en `div`.
8. « Notre vision » (menu, h1) et « Notre philosophie » (accueil) pour la même page.
9. Bloc contact immédiatement suivi du pied de page qui répète adresse et heures.
10. Lien `avocats.be` des Mentions : 23 px de haut (cible : 44 px).
11. Portrait Gribomont de 267×360 px affiché en 192×240 : un peu mou en écran 2x (limite de la source).

## À confirmer par le cabinet (rien à afficher)
- Barreau d'inscription (non prouvé, donc absent), numéros BCE des autres avocates, composition de l'équipe, droits sur la vue de Namur.

## Hors site
- REVISION-1 n'était pas commitée (`git status` : `dist/rive-avocats/legacy/` modifié) : à faire par l'étape suivante.
- La « 404 » de QA-revue2 (contraste 4,36:1) est la 404 racine de `dist/`, pas celle du site ; `/404.html` du site ne montre que le finding 7.

## Ce qui est bien (à ne pas casser)
1. Hero : bouton et deux numéros nommés dès le premier écran, à 390 comme à 1440.
2. Matières en lignes reliées aux avocates, portraits désormais lisibles.
3. Sobriété des faits, aide juridique exacte avec renvoi officiel.
