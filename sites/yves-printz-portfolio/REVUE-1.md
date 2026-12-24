# Revue portfolio · Cabinet d'avocat Yves Printz · passe 1

Verdict : **BLOQUANT** (1 F0, 1 F1, 6 F2, 8 F3)

Lecture en une ligne de l'idée du site (avant lecture du dossier de conception) : le visiteur tourne une roue de 24 situations dites à la première personne et arrive à la matière, à l'avocat et au rendez-vous.

## Scores /10

- **Design 7** : typographie et aplats tenus, portrait et bureaux réels (`home/d-01-hero.png`) ; à l'ouverture, le haut de la roue est vide et la phrase choisie est loin du titre.
- **Usabilité 6** : téléphone et adresse au premier écran, 0 débordement ; une seule situation lisible à la fois sur 24, focus perdu au clavier, 184 px de barres fixes au téléphone.
- **Créativité 7,5** : la roue de situations est une entrée propre au métier, avec repli en liste sans JS et en mouvement réduit.
- **Contenu 5,5** : faits conformes au dossier, mais 24 panneaux pour 6 paragraphes, souvent hors sujet, et un tarif repris incomplètement.
- **Technique 8** : 38 pages x 1440/390/320 : 0 erreur console, 0 requête en échec, 0 lien interne mort, 0 débordement, 0 violation axe sérieuse ou critique ; LCP mobile ≤ 976 ms, CLS ≤ 0,021.

## Périmètre contrôlé

`QA-revue1.md` et ses planches (accueil, matières, 404), plus des contrôles ciblés : 38 pages en 1440/390/320 (mouvement réduit), axe en 1440/390, roue (souris, clavier, tactile, sans JS), formulaire, texte de tout `dist/`. Grep déontologie § 9 : « 21 % » (TVA publiée, admis) et « expert » dans « expertise » au sens des débours (admis). Mention, pied KYW et `noindex` présents sur les 38 pages.

## Findings

### F0 (bloquant)

**F0-1 · `deontologie` (§ 2.7) · Tarif repris sans la majoration d'urgence de 25 %.**
Preuve : `data/avocats/yves-printz/site-actuel/textes/conditions-generales.txt:104-108` : « En cas de demande de prestations urgentes, les tarifs honoraires mentionnés seront majorés de 25% » (urgence = prestation à réaliser dans les 48 heures, hors urgence créée par l'avocat). Aucune occurrence dans `dist/`. La page `/honoraires/` affirme pourtant « Les montants et conditions ci-dessous sont ceux publiés par le cabinet » ; l'accueil affiche aussi les 100 € sans elle.
Correction : ajouter cette condition telle quelle, avec la définition de l'urgence, dans `src/data/site.ts` (autour des lignes 81-85), sur `/honoraires/` et dans le bloc honoraires de l'accueil (ou retirer le montant de l'accueil). Même source, à reprendre aussi : sauf accord exprès, la mission ne débute qu'à réception de la provision (ligne 16). `donnees.json` (`honoraires`) omet ces deux conditions.

### F1 (majeur)

**F1-1 · Pertinence · Le texte sous chaque situation est le paragraphe entier de la matière, souvent sans rapport avec la situation.**
Preuve : « J'ai un litige avec une assurance » affiche l'action pénale devant le tribunal de police, sans un mot sur l'assurance (`/situations/assurances/`) ; « Le fisc discute mes charges professionnelles » commence par le licenciement et les salariés ; « Une succession se règle mal » commence par la séparation ; « J'ai une question sur ma société » est le même texte que le recouvrement et les actionnaires. 6 paragraphes pour 24 panneaux et 24 pages.
Correction : n'afficher par situation que les phrases du cabinet qui la concernent (`src/data/situations.ts`), mot pour mot, sans rien écrire de neuf ; quand aucune ne convient, garder le titre, les prestations voisines et les actions. Le paragraphe complet reste sur la page matière.

### F2 (mineur)

- **F2-1 · Accessibilité · Home et End dans la roue font perdre le focus.** Tab jusqu'à la roue, flèche bas (focus sur le cran), puis End ou Home : `document.activeElement` = `BODY` (le compteur passe à 24). Cause probable : `src/components/Roue.astro:81` met les crans lointains en `visibility:hidden` et le `focus()` de la ligne 123 vise un cran encore caché. Home reste aussi à 24 une fois le focus perdu. Correction : rendre le cran visible avant le focus.
- **F2-2 · Formulaire · La matière est préremplie « Droit civil ».** `/rendez-vous/` sans paramètre : une demande de divorce part avec « matiere : Droit civil » si on n'y touche pas (e-mail généré vérifié). Correction : « Je ne sais pas » en première option (`src/pages/rendez-vous.astro:29`).
- **F2-3 · Usabilité · Aucun accès d'ensemble aux 24 situations avec JS.** Une phrase lisible et 2 ou 3 estompées (`home/d-01-hero.png`), jusqu'à 23 clics sur « Suivante » ; `/matieres/` liste les prestations en texte non cliquable (0 lien vers `/situations/`). Correction : lier les prestations de `/matieres/` à leur situation et proposer « Voir toutes les situations » sous la roue.
- **F2-4 · Mentions · Le renvoi aux conditions générales (vie privée) pointe vers l'accueil du site du cabinet** (`src/data/site.ts:107`), alors que l'URL du PDF est dans `donnees.json` (`mentions.source[1]`). Correction : lier le PDF.
- **F2-5 · Mentions (§ 7) · « Code de déontologie de l'avocat » pointe vers la racine d'avocats.be** (`src/data/site.ts:106`). Correction : lier la page du code, après vérification de son URL.
- **F2-6 · Mobile · Barres fixes trop hautes.** En-tête collant 117 px et barre « Appeler / Rendez-vous » 67 px : 184 px sur 844 (22 %), `home/m-02-scroll.png`. Correction : réduire ou replier l'en-tête au défilement.

### F3 (finition)

- F3-1 · Le LinkedIn publié (`donnees.json`, `reseaux.linkedin`) n'est pas repris.
- F3-2 · L'e-mail préparé porte les noms de champs bruts « matiere » et « telephone », sans accents.
- F3-3 · `/avocats/` : intertitres « Parcours » et « Mandats et engagements » collés aux listes ; « inscrit depuis 1987 » dit deux fois à quelques lignes.
- F3-4 · « Dévoués à notre vocation… la passion qui nous habite » : texte du cabinet, mais remplissage ; la carte peut disparaître.
- F3-5 · Liste de repli (mouvement réduit, bureau) : liens de 22 px de haut (espacés de 43 px) ; « Le cabinet et le parcours de Me Printz » 31 à 33 px ; viser 44 px (§ 8).
- F3-6 · axe `region` (modéré) sur les 38 pages : `.footer` et `.barre` hors repère.
- F3-7 · La 404 reprend la meta description de l'accueil.
- F3-8 · Sur `/rendez-vous/`, l'étape 1 renvoie au « formulaire de la page rendez-vous » alors qu'on y est.

## Ce qui est bien (à ne pas casser)

1. Aucun fait inventé repéré : identité, parcours, adresse, téléphone, BCE, ETHIAS concordent avec le dossier ; « garantir », « expertise » promotionnelle et la citation « meilleur » ont été écartés ; la consultation en ligne n'est pas reproduite.
2. Formulaire : mise en garde au-dessus du bouton, envoi par messagerie seulement, champs requis, préremplissage `?situation=` fonctionnel.
3. La roue reste utilisable sans JS (24 liens) et en mouvement réduit (liste), et la molette fait défiler la page sans être détournée.
