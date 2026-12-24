# Révision 1 · humblet-avocats legacy (revue REVUE-1.md)

Périmètre : F0, F1, F2 (révision ciblée ; les F3 ne sont pas traités).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrigé | « Droit fiscal » retiré des matières de Me Humblet (`src/data/site.ts`) ; la phrase du Parcours, fidèle à la fiche, reste | grep `fiscal` sur `dist/` : 2 occurrences, toutes deux dans la phrase du Parcours |
| F1-1 | corrigé | Jost et Source Sans 3 en woff2 latin dans `public/fonts/`, préchargées, `swap` + replis ajustés (`Base.astro`, `tokens.css`) ; phrase Google Fonts retirée des mentions | CPU x4 + réseau lent : CLS 0,001 et 0 à 390, 0,023 à 1440, 0,008 à 320 ; 0 référence à fonts.googleapis/gstatic |
| F2-1 | corrigé | JSON-LD `LegalService` sur chaque page : nom, raison sociale, deux adresses, téléphone, e-mail, horaires de `site.ts` sans le mercredi (`Base.astro`) | `ld+json` sur 12 pages, JSON analysé sans erreur |
| F2-2 | corrigé | bouton « Prendre rendez-vous » dans le bloc de tête de l'accueil sous 68 rem (seuil du menu replié), avant la photo (`index.astro`, `page.css`) | bas du bouton : 464 px à 390×844, 556 à 320×700, 354 à 1024×768 ; absent à 1440 ; 0 débordement |
| F2-3 | corrigé | `srcset` 900/1400/2000 (38, 81, 198 Ko ; 314 Ko avant) (`cabinet.astro`, `public/photos/`) | à 390 DPR 2 : version 1400 servie, LCP 1,2 s bridé |

Build : `pnpm build:site` réussi (12 pages). sloplint (src + accueil) : 0 FAIL, 0 WARN. Rien n'est commité.

À signaler aux autres variantes : `data/avocats/humblet-avocats/donnees.json` (`avocats[0].matieres`) contient encore « Droit fiscal » (non modifié ici).
