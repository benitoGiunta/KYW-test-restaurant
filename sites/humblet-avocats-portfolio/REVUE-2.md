# Revue portfolio · Cabinet d'avocats Humblet · passe 2

Verdict : **A_CORRIGER** (0 F0, 0 F1, 2 F2, 5 F3)

Lecture en une ligne : un dossier juridique annoté en paragraphes « § », qui ouvre sur le cabinet, son lieu, ses matières et son équipe.

Preuves : QA-revue2.md et planche accueil ; scripts ciblés sur les 18 pages à 1440, 390 et 320 (320 en reduced motion) avec axe complet, pleines pages, transition, formulaire, menu. `dist/` postérieur à `src/`, pas de rebuild.

## Scores /10
- design : 7. Photo d'équipe au premier écran, typographie tenue ; colonne étroite à 1440 et repères « § » rejetés en fin de section au téléphone (F2-1).
- usabilité : 8. Rendez-vous et téléphone au premier écran, ordre § 1 à § 7, transition à 0,83 s ; portraits relégués en bas de page au téléphone.
- créativité : 6. Annotation au stylo et feuille qui tourne identifiables, inchangées.
- contenu : 8. Faits conformes au dossier sauf un intitulé (F2-2) ; redites et phrases de maquettiste retirées.
- technique : 9. 0 erreur console, 0 lien ou ancre mort sur 286, 0 débordement, 0 texte < 16,9 px, axe sans violation serious.

## Vérification des corrections de REVISION-1
| id | état | preuve |
|---|---|---|
| F0-1 | tenu | H1 « Avocats à Saint-Servais (Namur) » ; « 120 à 150 » absent ; montant seulement au § 3 et sur `honoraires/`, phrase complète |
| F0-2 | tenu | « fiscal » : 0 sur les HTML de `dist/` |
| F1-1 | tenu | `[data-folio]` de l'accueil : 1 à 7 à 1440, 390 et 320 |
| F2-1 | tenu | aucune phrase répétée dans une page (hors adresse corps + pied) |
| F2-2 | tenu | les cinq phrases absentes du texte servi |
| F2-3 | tenu | aucun texte < 16,9 px (pied KYW exclu) sur 18 pages x 3 largeurs |
| F2-4 | tenu | clic vers rideau masqué : 827, 829, 829 ms |
| F2-5 | tenu | `avocats/` à 320 : `scrollWidth` 320 après défilement, « Rendez-vous » finit à 305 |
| F2-6 | tenu | photo d'équipe entière dans le hero (`d-home-hero`, mobile) |

## Findings

### F2
- **F2-1 · Au téléphone, repère « § » et portrait après le contenu** (`src/styles/base.css:111-113`, `src/components/Para.astro`). `.para--premier` passe texte `order: 1`, marge 2, folio 3 : sur les pages intérieures, « § 1 Qui tient le dossier » ou « § 7 Contact et accès » s'affiche seul après la section, et le portrait de Me Humblet (idem Me Gabrielli) arrive sous tout son CV (capture 390 de `avocats/benedicte-humblet/` : portrait puis « § 1 » juste avant le pied). Correction : hors accueil, folio avant le texte et portrait près du H1 ; garder l'ordre actuel pour l'accueil seul (sommaire après le hero).
- **F2-2 · T-faux · « Assurance incendie »** (`src/data/site.ts:82` ; `matieres/`, `matieres/assurances/`). La source (`expertises.txt`, `donnees.json:232`) dit « Assurance RC incendie » (responsabilité), pas l'assurance incendie en général. Correction : « Assurance RC incendie ».

### F3 (restants de la passe 1, hors périmètre de la révision)
- **F3-1** : accueil, `points.slice(0, 3)` (`src/pages/index.astro:49`) coupe les listes sans le signaler.
- **F3-2** : axe `landmark-no-duplicate-contentinfo` (moderate) sur les 18 pages.
- **F3-3** : « code de déontologie publié par AVOCATS.BE » pointe vers l'accueil avocats.be (`src/pages/mentions.astro:18`).
- **F3-4** : « avocats » en or fin illisible dans le logo d'en-tête.
- **F3-5** : mini-sommaire « § 1 à § 7 » sans intitulés, répété à chaque section.

## Contrôles passés
- Grep § 9 : « réussite » (success fee), « expert » (frais d'expert), « 21 % » (TVA) légitimes ; le reste vient des adresses encodées.
- `noindex`, mention KYW, un logo KYW, `lang="fr"`, un seul H1 sur chaque page.
- Formulaire : mise en garde visible, `data-endpoint=""`, envoi vide signalé « à compléter », focus sur le nom.
- Menu « Sommaire » : s'ouvre à 320 et 390, se ferme avec Échap.

## Ce qui est bien
1. Le hero : lieu, matières, rendez-vous, téléphone et photo d'équipe, sans tarif.
2. Le § 3 : méthodes, barème complet, TVA et interdiction du pacte au résultat.
3. Le formulaire honnête et les deux lieux avec stationnement.
