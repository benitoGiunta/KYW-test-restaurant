# Révision 1 · Wallaw awwwards (24/12/2026)

| Finding | Décision | Changement (fichier) | Preuve |
|---|---|---|---|
| F0-1 libellés de matières | corrigé | libellé par personne, limité à la partie citée (`src/data/site.ts`) ; précision entre parenthèses sur Matières | textes `.qui` : « (droit pénal) », « (successions) », « (faillites et entreprises en difficulté) », « (droit de la famille) » |
| F0-2 « préférentielles » | corrigé | `src/pages/matieres.astro` | grep `dist/` : 0 |
| F0-3 crédit « Photos : Wallaw. » | corrigé | ligne supprimée (`src/layouts/Base.astro`) | grep `dist/` : 0 |
| F1-1 ancre après navigation | corrigé | `lenis.resize()` avant le saut (`src/engine/scroll.ts`) | clics réels à 1440 et 390 : 4 cartes, 2 liens matières, « Venir au cabinet », fiche vers matière : cible à 0 à 16 px |
| F2-1 jeunesse | corrigé | Mes Steinier et Leblanc ajoutés « (au sein du droit de la famille) » ; fiches inchangées | texte de `#jeunesse` : 3 avocats |
| F2-2 aide juridique | corrigé | `src/pages/rendez-vous.astro` | grep ancienne phrase : 0 |
| F2-3 « de Alix » | corrigé | élision dans l'`alt` (`cabinet.astro`, `index.astro`) | grep : 0 |
| F3-1 « Rue » | corrigé | `cabinet.rue` en majuscule | capture à 320 px |
| F3-2 404 à 768 | corrigé | `overflow-x: clip` sur `.perdu` | `scrollWidth` 768 |
| F3-3 pied KYW 12 px | corrigé | surcharge depuis `site.css`, paquet non modifié | 17 px calculés |
| F3-4 `jobTitle` | corrigé | « Avocate » pour les trois avocates | JSON-LD de `dist/` |
| F3-5 `noscript` | corrigé | lien `tel:` | source |
| F3-6 en-tête à 320 et 360 | corrigé | écarts et corps réduits sous 22,5 rem, une seule ligne | hauteur 76 px, `scrollWidth` égal à la fenêtre à 320, 360, 390 |

Build réussi ; contrôle métier sans ligne ALERTE (seule ligne « §9 à juger » : nom d'un diplôme publié).
`og.jpg` non régénérée : elle ne porte ni l'adresse ni aucun texte modifié.
Restent hors site (`a_verifier`) : « devant toutes les juridictions » ; lien actuel de Mes Bothy et Embrechts avec le cabinet.
