# Revue awwwards · Rive Avocats · passe 2

Verdict : **PUBLIABLE** (0 F0, 0 F1, 0 F2, 8 F3)

Lecture en une ligne : un cabinet « entre deux rives » : la ligne d'eau sépare la situation du visiteur de la réponse, trois arches forment un pont pour le premier contact.

## Contrôles

- `dist/` postérieur à `src/` et identique à `sites/.../dist` ; QA-revue2 sans erreur de build ; captures postérieures au build, réutilisées (accueil, Matières).
- Mesure complémentaire : 7 pages (dont `404.html` réel) × 360, 390, 768, 1280, 1440, 1920, 3840 px : 0 erreur console, 0 réponse 4xx, 0 débordement, 1 `h1`, `lang="fr"`, noindex, mention et logo KYW partout.
- axe : 0 violation (7 pages à 390 et 1440). La violation de contraste du QA vient de la 404 racine, pas de ce site.
- Liens internes : 0 mort. `avocats.be/deontologie` et `avocats.be/aide-juridique` : 200. Grep déontologique du § 9 : 0 occurrence.
- Mouvement réduit : 0 bloc caché (3 pages, 2 largeurs). Menu mobile : ouverture, Échap, focus rendu au bouton. JSON-LD `LegalService` présent.
- Vitals (QA) : CLS 0, LCP mobile 2,14 s (accueil), 1,89 s (Matières).

## Vérification de REVISION-1

| id passe 1 | résultat | preuve |
|---|---|---|
| F0-1 alt de la photo duo | **corrigé** | alt « Deux femmes debout devant un fond clair », aucun nom ; `og.jpg` sans légende |
| F1-1 vague coupée | **corrigé** | SVG = 200 % du conteneur, bords couvrants, sur 7 pages et 7 largeurs |
| F1-2 arches inachevées | **corrigé** | arches centrées : 3 × `inset(0%)` à toutes les largeurs (Accueil, Rendez-vous), tablier à 100 % au bureau |
| F1-3 crédit photo | **corrigé** | « Photos : Rive Avocats » sur Cabinet seul |
| F2-1 portrait Gribomont | **corrigé** | initiales « HG » |
| F2-2 liens officiels | **corrigé** | liens directs vers le code de déontologie et l'aide juridique |
| F2-3 cibles sous 44 px | **corrigé** | seule reste « Réalisé par » (181 × 24, paquet KYW commun, ≥ 24 px) |
| F2-4 coordonnées en 14 px | **corrigé** | aucun lien `tel:` ou `mailto:` sous 17 px, aucun bouton débordant |
| F2-5 répétitions | **corrigé en partie** | engagements sur Cabinet seul ; reste en F3-4 |

## Scores /10

- Design : 7,5. Vague entière à toutes les largeurs ; restent le trait des arches qui s'efface et les boutons collés des fiches.
- Usabilité : 8. Numéros en 17 px, cibles de 44 px, deux appels dès le premier écran à 390 px.
- Créativité : 7. Concept rive, eau et pont propre au cabinet ; le reste est fait de listes à deux colonnes.
- Contenu : 7,5. Plus d'identification ni de crédit non prouvés ; quelques formules à polir.
- Technique : 8,5. axe, console, débordement et CLS à zéro.

## Findings

### F0, F1, F2
Aucun.

### F3
- **F3-1 · trait des arches** (`src/styles/site.css:71`, `.arches li + li { border-left: 0 }`) : au bureau, la courbe gauche des arches 2 et 3 s'amincit jusqu'à disparaître ; le dôme paraît inachevé (capture ciblée de l'accueil à 1440). Correction : garder `border-left` et superposer les piles par `margin-left: -2px`.
- **F3-2 · boutons collés** (`src/pages/cabinet.astro:25`) : 0 px entre la dernière ligne « Formation » et les boutons des deux fiches, à toutes les largeurs (mesure, captures 390 et 1440). Correction : `margin-top: var(--s-s)` sur `.actions` de la fiche.
- **F3-3 · talon de Cabinet** (effet de F2-3, `site.css:206`) : « Photos : Rive Avocats » est 11 px plus haut que « Mentions légales et confidentialité » à 1440. Correction : `align-items: center` sur `.talon .bas`.
- **F3-4 · répétitions** (reste de F2-5) : la phrase « né de la volonté de deux avocates » est sur l'accueil et sur Cabinet ; la liste « Votre situation » reprend la page Matières. Choix défendable pour l'accueil.
- **F3-5** (ex F3-1) `src/pages/index.astro` : « à Namur, Rue Patenier 52 » : « rue » en minuscule dans la phrase.
- **F3-6** (ex F3-2) accueil : « Deux avocates, l'humain au centre » alors que l'équipe en compte davantage.
- **F3-7** (ex F3-3) `src/pages/matieres.astro` : « Sur l'autre rive, la matière et les avocates qui la pratiquent » reste obscur à 390 px.
- **F3-8** (ex F3-4) mise en page : h1 collé au chapeau à 390 px (Matières, Rendez-vous, Cabinet, 404) ; « Prendre rendez-vous » isolé en haut à droite sur Honoraires à 1440.

## Ce qui est bien (à garder)

1. Premier écran mobile : matières, adresse, deux boutons d'appel nommés.
2. Honoraires, premier rendez-vous et aide juridique sans montant ni promesse ; mise en garde de confidentialité, aucun formulaire.
3. Menu mobile et mouvement réduit propres.

## Hypothèses

- Barreau d'inscription `null` dans `donnees.json` : son absence des Mentions n'est pas comptée comme manque.
- Composition de l'équipe et BCE des autres avocates : à confirmer par le client avant mise en ligne réelle.
