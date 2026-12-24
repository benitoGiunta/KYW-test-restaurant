# Révision 1 · CITALEX portfolio (REVUE-1.md)

Vérification : build OK (21 pages) ; mesure Playwright ciblée des 21 pages à 1440, 390 et 360 px (0 erreur console, 0 débordement) ; grep sur `dist/`.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrige | `matieres/[id].astro` : « Comment se calculent les honoraires », trois modes, couverture, tableau des frais, plus de cercle ; accueil : « par heure de travail presté, hors frais », cercle remplacé par un soulignement, phrase de couverture ajoutée au § des frais | « Ce que cela » : 0 dans dist ; capture droit civil 390 |
| F1-1 | corrige | phrase retirée de `Rdv.astro` | diff |
| F1-2 | corrige | `base.css` : ordre du DOM sous 900 px, sauf l'accueil (folio = sommaire, gardé après le texte) | repère au-dessus du h1 sur les pages intérieures à 390 et 360 |
| F1-3 | corrige | `tokens.css`, `base.css` : corps et textes de lecture à 17 px | seul reste sous 17 px : `.curtain__ref` (repère court de l'écran de transition) |
| F1-4 | corrige | `avocats/index.astro` : « établi Avenue Baron Louis Huart 29 » | « siège est au » : 0 |
| F2-1 | corrige | phrase de l'accueil réécrite | diff |
| F2-2 | corrige | « Sept matières », « Les mandats judiciaires » | grep |
| F2-3 | corrige | « Préparer votre appel » ; mise en garde inchangée, suite : « appelez le cabinet avec votre fiche » (sans le mot « maquette », réservé à la mention du pied) | « Demande de rendez-vous » : 0 |
| F2-4 | corrige, en partie refusé | onglets § retirés ; frais en § 3.1, mandats en § 4, honoraires des matières en § 3. L'ouverture sur le § 3 est gardée : c'est le concept (DESIGN.md) | grep |
| F2-5 | corrige | accueil et pages matière : 2 gestes au plus (les autres pages en avaient déjà 2 au plus) | grep `<Annot` |
| F2-6 | corrige | « Matière préférentielle de » | grep |
| F2-7 | corrige | lien vers le PDF du code en vigueur au 30/04/2026 sur avocats.be | HTTP 200 (curl -I) |
| F2-8 | corrige | liens de `main` à 44 px sous 900 px | 0 lien sous 44 px à 390 et 360 |
| F2-9 | corrige | `motion/feuille.ts` : environ 0,8 s d'animation au total (contre 1,9 s) | durées du code ; clic à voile levé 1,44 s, chargement compris |
| F2-10 | corrige | une description par page de rubrique | descriptions distinctes dans dist |

F3 non traités.
