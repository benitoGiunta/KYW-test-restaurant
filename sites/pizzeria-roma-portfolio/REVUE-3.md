# Revue portfolio · Pizzeria Roma · passe 3
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site : pizzeria de quartier namuroise en affiche crème, orange et vert, hero « Buon appetito ! » avec trois pictogrammes, tirages de photos à attraper, carte de 94 plats et page Livraison par quartiers ; la page Réserver, qui régressait en passe 2, est corrigée.

Méthode : `dist/` (03:13) postérieur à `src/` (`find -newer` vide) ; `QA-revue3.md` (build exit 0, audit 0 FAIL / 12 WARN) et ses 3 planches (accueil, carte, 404 brute) lues. Pages non capturées par l'agent QA (histoire, livraison, réservation, 404 réelle) mesurées par un script maison (serveur propre port 4871, PID 14375, arrêté) : 6 pages x 7 largeurs (1920, 1536, 1440, 1280, 1024, 390, 360) = 42 cas : `scrollWidth`, `Range` du h1 contre le cadre à `overflow`, console, requêtes en échec, cibles < 24 px, nombre de h1 ; axe-core complet à 1440 et 390 (12 cas) ; 3 captures (Réserver 1440 et 390, Livré 1440) ; grep Python sur le dist (apostrophes, `noindex`, mention, lang, landmarks) ; `curl` des 10 liens internes.

## Vérification des corrections annoncées (REVISION-2)
| id | annonce | constat |
|---|---|---|
| F1-2 h1 Réserver | `h1--long`, retour à la ligne | **Confirmé.** `base.css:203` ; `Range` du h1 dans le cadre à 1920 (480-1137 pour 384-1536), 1536, 1440, 1280, 1024, 390, 360 : 0 rogné sur 42 cas ; capture `p3-resa-1440.png` : « Réserver ou / commander » en entier sur 2 lignes. |
| F2-7 lead | phrase non prouvée remplacée | **Confirmé** dans le dist : « Pour commander, appelez le +32 81 73 49 38. La réservation d’une table est à confirmer avec la maison. » ; « Le plus direct est de téléphoner » absent. Voir F2-8. |
| F2-5 répétitions | teaser accueil réécrit, « Plus de 20 ans » retiré | **Confirmé.** Accueil : « Depuis 2003, au four … devenue une adresse de quartier » (plus de reprise « Covid ») ; `/histoire/` n'a plus que « plus de vingt ans » une fois. Réserver : 2 listes d'horaires (Quand venir, pied) au lieu de 3 ; le bandeau de statut reste (annoncé). |
| F2-6 patrons | 3 pictogrammes, Commander vers `tel:` | **Confirmé.** `home-1440` : Colisée, part de pizza, bouteille (3) ; 3 visibles à 390 ; bouton d'en-tête `href="tel:+3281734938"`, distinct de « Réserver » de la nav. |
| F3-3 axe modéré | `.footer` en `section aria-label`, marquee `role="region"` | **Confirmé.** axe-core à 1440 et 390 sur 6 pages : 0 violation (aucune `landmark-no-duplicate-contentinfo` ni `region`). |
| F3-5 apostrophes | U+2019 | **Confirmé.** 0 apostrophe droite dans le texte visible des 6 pages. |
| F3-6 « Livré » mobile | masqué ≤ 767 px | **Confirmé.** `display: none` à 390 (`base.css:277`) ; à 1440 le mot est net, au-dessus des cartes (`p3-livre-1440.png`). |

## Scores /10
- Design 7,5 : identité nette (affiche, tirages, Livré), titre de Réserver à nouveau entier ; composition de Réserver un peu creuse (F3-7).
- Usabilité 8 : 0 cible < 24 px sur 42 cas, 0 débordement, navigation et CTA distincts, `tel:` direct.
- Créativité 7 : schéma guinguette reconnaissable mais cohérent (objets à attraper, mot géant net/flou).
- Contenu 8 : faits conformes au dossier (adresse, téléphone, horaires, quartiers 2 / 3 plats, « plats prêts à l'arrivée »), plus de répétition ni de promesse non prouvée ; une phrase de maquette visible (F2-8).
- Technique 8,5 : 0 erreur console, 0 requête en échec, 10 liens internes en 200, axe 0 violation, CLS 0,019 / 0,006, LCP mobile accueil 2,1 s, noindex, lang fr, 1 h1 par page.

## Findings

### F0 bloquant
Aucun. Build OK, mention « Maquette KYW, certaines données sont illustratives » et 1 logo KYW (pied, planche accueil), `noindex, nofollow`, `lang="fr"`, 1 `h1` sur les 6 pages, aucun fait faux ni invention relevée.

### F1 majeur
Aucun.

### F2 mineur
- **F2-8 Phrase de note interne visible** (`reservation.astro`, lead) : « La réservation d’une table est à confirmer avec la maison » est une réserve de production, pas un texte pour les visiteurs. Le dossier ne prévoit aucun outil de réservation (formulaire de contact + téléphone pour commander). Correction : garder « Pour commander, appelez le +32 81 73 49 38 » et faire valider le canal de réservation avec le restaurant avant mise en ligne réelle ; sur la maquette, acceptable car la mention « données illustratives » couvre la page.

### F3 finition
- **F3-7 Numéro coupé à 390 px** : « +32 81 73 / 49 38 » passe à la ligne au milieu du numéro (`p3-resa-390.png`) ; 0 U+00A0 dans les numéros du dist. Correction : espaces insécables dans `+32 81 73 49 38` (lead, boutons, pied).
- **F3-8 Composition de Réserver à 1440 px** : h1 décalé à 240 px, lead à 414 px, bouton à 144 px, moitié basse du héros vide avec un verre isolé sous le bouton d'en-tête (`p3-resa-1440.png`) ; alignement des trois blocs sur la même gouttière.

## Ce qui est bien (ne pas casser)
1. Hero d'accueil : « Buon appetito ! » avec 3 pictogrammes seulement, CTA clair, finale du pied reprise.
2. Mot « Livré » net et placé au-dessus des cartes en desktop, retiré en mobile ; cartes de quartiers fidèles au dossier.
3. Carte de 94 plats, puces de catégories collantes, 0 erreur console, 0 violation axe, 0 débordement sur 42 cas.
