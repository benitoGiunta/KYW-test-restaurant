# Revue legacy · Rive Avocats · passe 3

Verdict : PUBLIABLE (0 F0, 0 F1 ; il reste 1 F2 et 9 F3, aucun bloquant)

Lecture en une ligne de l'idée du site : le site d'origine remis en ordre (marine et turquoise, vue de Namur à côté d'un panneau de texte, diagonale du logo), avec des avocates joignables en un geste.

Scores /10
- design 7,5 : hero, matières en lignes et portraits tiennent sur la planche d'accueil ; les pages filles restent dépouillées.
- usabilité 8,5 : téléphones et les deux numéros d'urgence en `tel:`, 0 débordement sur 24 cas (8 pages x 320/390/1440), 18 liens internes et leurs ancres valides.
- créativité 5 : la diagonale reste la seule idée propre, normal en variante legacy.
- contenu 8,5 : faits fidèles au dossier, Mentions désormais avec e-mails et téléphones ; restent des lourdeurs de français.
- technique 8,5 : 0 erreur console, 0 réponse >= 400, CLS 0, LCP mobile ralenti 1288 ms (QA-revue3), polices chargées 82 Ko, sloplint 0 FAIL / 1 WARN.

## Vérification des corrections de REVISION-2
| id | état | preuve |
|---|---|---|
| F0-1 téléphones absents des Mentions | fait | `dist/.../mentions-legales/` : `tel:+32473303112`, `tel:+32472330958`, `tel:+32492021454`, nommés, lisibles à 390 et 1440 (`cible/planche-cible.png`) ; numéros conformes à `donnees.json` |
| F2-2 0800 30 030 ne s'appelle pas | fait | `tel:080030030` et lien distinct vers la page `…/ca-vaut-pas-lcoup-chr-de-namur/` (HTTP 200) ; libellé à préciser (F3-2) |

« 8 pages » confirmé ; aucun fichier de `src/` ou `public/` plus récent que `dist/`.

Déontologie : le grep du § 9 ne sort que « 3% » dans une URL ; ni avis, ni chiffre, ni « spécialiste », ni tarif ; pas de formulaire ; mention KYW, logo et `noindex` sur les 8 pages ; un `h1` par page.

Captures : QA-revue3 ne couvre que l'accueil, Notre vision et la 404 racine de `dist/` (maquettes de restaurants). Les Mentions, Liens utiles et la 404 du site ont été capturées à part (`.shots-rive-avocats-legacy-revue3/cible/`).

## Findings

### F0, F1
Aucun.

### F2
1. **Renvoi aux règles professionnelles vers l'accueil d'avocats.be** (`src/pages/mentions-legales.astro`, bloc « Règles professionnelles »). Le § 7 de la déontologie demande le lien vers le code ; le lien pointe `https://avocats.be`. La page du code est `https://avocats.be/deontologie` (HTTP 200, titre « Déontologie », liée depuis l'accueil).
   Correction : `href="https://avocats.be/deontologie"`, texte « code de déontologie sur avocats.be ».
   Jugement : le renvoi existe et le code est à un clic, je ne le compte pas comme manquement bloquant.

### F3
2. `src/data/site.ts:114` : la fiche liée décrit le service « Ça vaut pas l'coup » du CHR de Namur, pas une antenne de la ligne d'écoute. Libellé proposé : « Ça vaut pas l'coup, CHR de Namur (fiche Écoute violences conjugales) ». Le libellé actuel reprend ma suggestion de la passe 2.
3. `src/data/site.ts:56` : « le séjour, le séjour lié au travail et le regroupement familial » reste lourd.
4. « Portrait de Hélène Gribomont » (alt, accueil) : « d'Hélène ».
5. `notre-philosophie` : « sur le terrain : hotspots » avec espace sécable avant « : » (mettre U+00A0).
6. « Avocate, collaboratrice » (Lisa Signore, 1 fois) contre « Avocate collaboratrice » (2 fois).
7. axe `landmark-no-duplicate-contentinfo` (modéré) sur 8 pages sur 8 : passer `.foot` en `div`.
8. « Notre vision » (menu, h1) et « Notre philosophie » (accueil) désignent la même page.
9. Lien `avocats.be` des Mentions : 23 px de haut à 390 (cible 44 px) ; à régler avec le finding 1.
10. Bloc contact immédiatement suivi du pied de page qui répète adresse et heures.

## À confirmer par le cabinet (rien à afficher)
- Barreau d'inscription (non prouvé, donc absent, y compris l'Ordre de Namur dans les Mentions), numéros BCE des autres avocates, composition de l'équipe, droits sur la vue de Namur.

## Hors site
- Les sources des révisions ne sont pas commitées (`git status` : `sites/rive-avocats-legacy/src/` modifié, `helene-gribomont.astro` supprimé, `public/photos/richir-tete.webp` non suivi), ni `dist/` des Mentions et Liens utiles : à committer par l'étape suivante, `richir-tete.webp` compris.

## Ce qui est bien (à ne pas casser)
1. Hero : bouton et deux numéros nommés dès le premier écran, à 390 comme à 1440.
2. Liens utiles groupés par situation, numéros d'urgence appelables.
3. Sobriété des faits, aide juridique exacte avec renvoi officiel.
