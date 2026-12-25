# Révision 1 · Bouvier avocats, legacy (REVUE-1 : F0, F1, F2)

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | Rubrique unique « Droit familial » à deux libellés (Geoffroy, Justine, Claire ; « Droit de la famille » : Lise) ; les fiches visent cette ancre (`site.ts`, `domaines-expertise.astro`, `[avocat].astro`) | capture 390 ; aucune ancre morte ; ancienne ancre absente de `dist/` |
| F1-2 | corrigé | `.rang__avocats a` : `inline-flex`, `min-height: 44px` (`page.css`) | 42 liens, minimum 44 px à 320, 390, 1440 |
| F2-1 | corrigé | Paires circulation et responsabilité civile regroupées, chaque nom sous le libellé de sa fiche (`site.ts`) | 23 entrées sur l'accueil et le sommaire |
| F2-2 | corrigé | Listes `.colonnes` soulignées (`page.css`) | `text-decoration: underline` calculé ; capture fiche 1440 |
| F2-3 | corrigé | Message d'état `role="status"` après « Préparer le message » (`contact.astro`) | soumission réelle à 320, 390, 1440 : texte affiché, URL inchangée |
| F2-4 | corrigé | Section « Vos droits » : liste et réserve de `privacy.txt` (`privacy.astro`) | build ; débordement 0 aux trois largeurs |
| F2-5 | corrigé | « Prestations telles que … ainsi que toutes les démarches » (`frais-et-honoraires.astro`) | grep dans `dist/` |
| F2-6 | corrigé | « La loi prévoit le délai » (`faq.astro`) ; `a_verifier` ajouté dans `donnees.json` | grep dans `dist/` |
| F2-7 | corrigé | JSON-LD `LegalService` : nom, adresse, téléphone, e-mail, horaires (`Base.astro`) | présent sur 15 pages sur 15 |

Contrôles : build OK ; contrôle métier sans ALERTE (lignes § 9 = diplômes sourcés) ; débordement 0 sur 8 pages à 320, 390, 1440 ; sloplint sur 3 pages : 0 FAIL, 2 WARN.
Premier écran inchangé : image OG conservée. F3 non traités (hors périmètre de la passe).
