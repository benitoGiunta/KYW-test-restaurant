# Revue portfolio · Le Méchoui · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (inchangée depuis la passe 1) : une maison marocaine de Namur sans photo, racontée par des objets dessinés au trait sur fond lin, majorelle et terre cuite, avec une table de 12 cartes-plats à glisser, une carte de 59 plats et un seul appel à l'action, commander.

Scores /10
- Design 7 : hero net (`mr2-1440-home`), palette tenue ; histoire et commander restent nues (pas de photo disponible), grand vide sous le h1 d'histoire à 320 et 390 px.
- Usabilité 8 : barre basse complète à 320 px (liens 24-296 sur 320), 0 cible < 24 px sur 5 pages x 4 largeurs, 0 lien mort (102 liens internes contrôlés sur dist).
- Créativité 8 : la table à glisser et les objets au trait, non touchés par la révision.
- Contenu 7 : notes d'agence disparues (grep dist : « Fermé », « à fournir », « nous communiquer », « site actuel » = 0) ; reste de la redite (voir F2-8).
- Technique 8 : axe complet (toutes règles) 0 violation sur 5 pages x 1440/768/390/320 après défilement ; 0 erreur console, 0 requête en échec, scrollWidth = fenêtre partout.

Méthode et fraîcheur : dist (21:00:45) postérieur à src (`find -newer` vide), captures QA-revue2 (21:06) postérieures, réutilisées ; la « 404 » de la planche QA est la réponse brute de serve.mjs : mesuré sur `404.html` réel (0 violation, le « 1 serious » du QA n'existe pas sur la vraie 404). Mesures propres : serveur sur 4957, scripts maison (axe-core de node_modules, débordement, cibles, console, requêtes, balises, mots de titres coupés, `%€:;!?` en début de ligne), captures `mr2-planche-320.png` / `mr2-planche-390.png` / `mr2-1440-home.png`.

## Vérification des corrections annoncées (REVISION-1)
| id | verdict | preuve |
|---|---|---|
| F1-1 barre basse 320 px | confirmé | liens 24-88, 88-141, 141-225, 225-296 sur 320, 5 pages ; planche 320 : « Pratique » entier |
| F2-1 contentinfo doublon | confirmé | axe : 0 violation ; 1 seul contentinfo (`ctn=1`) sur 5 pages x 4 largeurs |
| F2-2 région du bandeau | confirmé | axe `region` : 0 |
| F2-3 contraste slogan 320 | confirmé | axe `color-contrast` : 0 à 320, 390, 768, 1440 |
| F2-4 espaces insécables | partiel | `site.ts`, pages et bandeau corrigés (U+00A0 : « 100 % halal » 6x sur l'accueil) ; mais `src/data/carte.json` garde une espace simple avant « € » sur les 59 prix (carte 59, accueil 35 occurrences). Aucun « € » ni « % » seul en début de ligne mesuré (6 largeurs x 5 pages, pastilles en `flex: 0 0 auto`) : défaut potentiel, F3 |
| F2-5 notes d'agence | confirmé | 0 occurrence dans les 5 pages |
| F2-6 répétition « Horaires à confirmer » | confirmé | 1 à 3 « à confirmer » par page (accueil 3 dont l'étiquette « illustratif », commander 3 : fixe, horaires, bouton) ; bandeau remplacé par « Couscous, tajines, grillades » ; le WARN d'audit de répétition ne se reproduit plus sur la phrase d'horaires |
| F2-7 « du Le Méchoui » | confirmé | `<title>`/description carte : « Carte de Le Méchoui à Namur… » ; 0 « du Le » dans dist (reformulation correcte mais « Carte de Le » reste lourd : « Carte du restaurant Le Méchoui » serait mieux, F3) |
| F2-8 page La maison | non traité, déclaré | voir F2-8 ci-dessous |
| F3-3 libellé de bouton | confirmé | « Commander en ligne » sur commander ; 0 « Commander sur Takeaway.com » |

## Findings restants (aucun F0, aucun F1)
### F2 (mineur)
- **F2-8 · La page « La maison » redit l'accueil et la carte** (755 caractères : adresse, composition de la carte, avis 5/5 sur 752 déjà vus ailleurs ; « 100 % halal » 5 fois sur la page, 6 sur l'accueil ; bandeau en deux copies). Aucun fait nouveau n'existe au dossier (`histoire: null`, `equipe: []`), donc rien à inventer : fusionner avec Pratique, ou garder un seul bloc court. Choix de contenu, non bloquant pour la publication.

### F3 (finition)
- **F3-1 · JSON-LD** : `"openingHoursSpecification":[]` et `"sameAs":[]` toujours présents (`layouts/Base.astro:60,63`) ; omettre les clés vides.
- **F3-2 · Citation modifiée** : l'avis Vanmarsenille est affiché « très bonnes brochettes… que des très bonnes choses » ; `donnees.json` : « très bonne brochettes… que des très bonne choses » (faute d'origine corrigée). Garder littéral ou couper avec « … ».
- **F3-4 · Espace simple avant « € »** dans `src/data/carte.json` (59 prix) : remplacer par U+00A0 (voir F2-4).
- **F3-5 · Apostrophes droites** dans le texte du site (6 sur l'accueil, 7 sur carte, 2 sur histoire) contre courbes dans les avis ; uniformiser en U+2019.
- **F3-6 · Légende voix d'agence** « Le tajine, au trait : le restaurant n'a pas encore fourni de photos » toujours sur l'accueil ; préférer « Illustration ».
- **F3-7 · Points de la passe 1 non repris et non revérifiés** : « Bon appétit ! » rogné par le bandeau KYW à 390 px (visible sur la planche accueil 390), guillemet décoratif des avis, 4 cartes jaunes égales, eyebrows sur chaque section, bouton « Remettre la table » en partie recouvert.

## Ce qui est bien (à ne pas casser)
1. Barre basse à 4 liens qui tient à 320 px sans perdre l'état actif (« Accueil » / « Carte » / « La maison » / « Pratique »).
2. Textes sans note d'agence : horaires jamais inventés, « à confirmer » sobre, avis cités avec leur source.
3. Hero typographique et table de cartes-plats : inchangés, 0 débordement, 0 erreur console, 0 violation axe.
