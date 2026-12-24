# Revue portfolio · SVS Avocats · passe 2

Verdict : BLOQUANT (un seul F0 : une phrase juridique inexacte, correctif d'une ligne ; un F2 de lisibilité)

Lecture en une ligne de l'idée du site : des affiches typographiques framboise et graphite, une par matière (01 à 07), qui se remplacent par lamelles.

Scores /10
- design 7 : signature nette et signes vides retirés ; intertitres écrasés sur Honoraires, Contact et Mentions.
- usabilité 8 : nom visible, barre « Appeler / Rendez-vous » au téléphone, 0 cible < 44 px, formulaire et menu fonctionnels.
- créativité 7 : lamelles et sommaire numéroté reconnaissables.
- contenu 7 : pages matière étoffées et distinctes ; une phrase inexacte.
- technique 8 : 0 erreur console, 0 requête en échec, 0 lien interne mort, 0 débordement (14 pages x 8 largeurs), axe sans violation sérieuse.

## Corrections annoncées dans REVISION-1
| id | état | preuve |
|---|---|---|
| F0-1 lien déontologie | fait | 15 liens `avocats.be/deontologie` (HTTP 200) ; 1 lien racine « Site d’AVOCATS.BE » |
| F1-1 nom au premier écran | fait | h1 visible : 75 px contre 60 px pour le titre de matière à 1440 ; 45 contre 34 à 390 |
| F1-2 tailles et cibles | fait | aucun texte < 17 px (sauf sommaire 14,4 px à 320, au-dessus de 14) ; aucune cible < 44 px ; téléphone au premier écran mobile des 14 pages |
| F2-1 signes géants | fait | planche 1440 : plus de « Me », « 5000 », « € », « § », « RDV » |
| F2-2 vides mobiles | fait | planche 390 : la suite de la page intérieure est visible sans défiler |
| F2-3 descriptions | fait | 14 distinctes sur 14 |
| F2-4 pages matière | fait, avec une phrase inexacte | voir F0-1 ci-dessous |
| F2-5 avocats de l'accueil | fait | captures en mouvement réduit 1440 et 390 : matières sous chaque nom, trois pastilles égales |

## Contrôles passés
- `noindex`, mention, logo KYW, un seul h1 sur les 14 pages ; JSON-LD `LegalService` avec adresse.
- Grep déontologie : « spécialis » (Me Versailles, sourcé annuaire), « 2032% » et « 205000% » (encodages d'URL) seulement.
- Faits confrontés à `donnees.json` : aucun écart.
- Formulaire : mise en garde avant le bouton, `?matiere=famille` présélectionné, soumission vide bloquée, 0 requête non GET.
- Menu mobile (Échap), lien d'évitement au premier Tab, contenu complet sans JS et en mouvement réduit.
- Les deux « points bloquants » de QA-revue2 (contraste et cible 128 x 20 sur la 404) sont des faux positifs : la capture montre `dist/404.html` racine (restaurants), pas `avocats-svs/portfolio/404.html`, mesuré propre.

## Findings

### F0-1 · deontologie · phrase inexacte sur la page Droit de la jeunesse
- Fichier : `src/data/site.ts:118`.
- Preuve : « Les mesures judiciaires à l’égard d’un mineur relèvent du tribunal de la jeunesse. » C'est trop large : l'hébergement, l'autorité parentale ou les contributions d'un enfant relèvent du tribunal de la famille. La page Droit de la famille du même site le dit (« hébergement des enfants […] tribunal de la famille »). La déontologie § 1 n'admet un texte général que s'il est exact.
- Correction : « Les mesures judiciaires de protection de la jeunesse relèvent du tribunal de la jeunesse. » (ou supprimer la phrase ; la suivante, « Devant cette juridiction… », s'y rattache et reste exacte avec la reformulation).

### F2-1 · design et lisibilité · intertitres au corps du texte, mots collés
- Pages : `/honoraires/`, `/contact/`, `/mentions/`. Cause : `src/styles/engine.css:28` (`h1…h4 { font-size: inherit }`) et `src/styles/base.css:5` (`letter-spacing: -0.04em`). Défaut antérieur à la révision, non relevé en passe 1.
- Preuve : h2 mesurés à 17 px (390) et 19 px (1440), comme les paragraphes, marge basse 0, interlettrage -0,68 à -0,76 px : « Honoraires, frais et débours » se lit presque d'un seul tenant, « Éditeur » colle à son paragraphe.
- Correction : pour les h2 de `.six` et `.bloc` : `font-size: var(--t-m)` (ou `--t-l`), `letter-spacing: -0.01em`, `line-height: 1.15`, `margin-bottom: .75rem`.

### F3-1 · pas de téléphone au premier écran des pages intérieures sur bureau
- `/matieres/*`, `/avocats/`, `/honoraires/`, `/mentions/` à 1440 x 900 : seuls « Rendez-vous » et la navigation. Correction : numéro cliquable dans l'en-tête au-dessus de 700 px.

### F3-2 · axe modéré
- `landmark-no-duplicate-contentinfo` (14 pages, `.footer`) et `region` (`.pastille`, et la nouvelle barre mobile `.appel`).

### F3-3 · typographie (restes de la passe 1, hors périmètre de la révision)
- « BCE et TVA BE0823.480.114 » (`Footer.astro:23`) ; apostrophe droite dans « d'avocats » (`site.ts:9`) ; `/avocats/` à 390 px : « Me / Manon Willems » coupé et une ligne commence par « · Baux ».

## Ce qui est bien (à ne pas casser)
1. Le premier écran de l'accueil : « SVS Avocats, avocats au barreau de Namur-Dinant », puis 01 et l'appel.
2. La barre mobile « Appeler 081 22 33 26 / Rendez-vous », qui ne recouvre pas le pied KYW en fin de page.
3. Aucune invention : titre de spécialiste limité et sourcé, Me Willems laissée sans matière.
