# Révision 1 · Proesmans Avocats · legacy

F1 et F2 : 7 corrigés, 0 refusé, 0 impossible (aucun F0). F3 : hors du périmètre de cette révision ciblée.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrige | rangée « Matières de Me Jean Proesmans » (8 intitulés, lien vers la fiche), 8 options au formulaire, meta description ; rien rattaché à la famille ni à l'entreprise (`index.astro`, `site.ts`, `page.css`) | capture de la rangée à 390 et 1440 ; 15 options dans le `select` ; lien 44 px |
| F2-1 | corrige | carte « Réorganisation judiciaire » : information générale sur la PRJ ; le sigle est développé à sa première occurrence (liste entreprise) (`site.ts`) | ancienne phrase absente de `dist/`, nouvelle présente |
| F2-2 | corrige | texte « Médiation » remplacé, sans « médiateur agréé » (`site.ts`) | « insatisfaction » : 0 sur l'accueil |
| F2-3 | corrige | phrase d'aide juridique reformulée (`index.astro`) | ancienne tournure : 0 |
| F2-4 | corrige | titre « Honoraires et aide juridique », mandat écrit en chapô, entrée « Honoraires » dans la barre et le menu (`index.astro`, `site.ts`) ; `og.jpg` refaite | barre sur une ligne à 961, 1024, 1100, 1200 et 1440 sans débordement ; menu à 390 : titre à y = 104 |
| F2-5 | corrige | numéros d'entreprise retirés du pied (`Pied.astro`), question de l'éditeur consignée dans `RAPPORT.md` § 5 | « 0831 » et « 0835 » : 0 sur l'accueil ; restent dans les Mentions (source inchangée) |
| F2-6 | corrige | JSON-LD `LegalService` : nom, URL, téléphone, e-mail, adresse ; aucun horaire (`Base.astro`) | un bloc par page, lu et analysé au navigateur |

Contrôles après le build : contrôle métier sans ALERTE ; sloplint sur l'accueil 0 FAIL, 1 WARN (10 sections, structure inchangée) ; `scrollWidth` égal à la fenêtre à 320 et 390.
