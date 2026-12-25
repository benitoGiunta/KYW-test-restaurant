# Révision portfolio · STUBLA · passe 1 (25/12/2026)

Périmètre : F0, F1, F2 de REVUE-1.md. 9 corrigés, 0 refusé, 0 impossible. F3 non traités (hors liste demandée).

| Finding | Décision | Changement (fichier) | Preuve |
|---|---|---|---|
| F0-1 | corrigé | assiette complète « en principal et intérêts, majorés des amendes, pénalités ou accroissements » (`honoraires.astro`, `data/avocats/stubla/donnees.json`) | présent dans `honoraires/` (dist) |
| F0-2 | corrigé | phrase de majoration d'urgence, parenthèse déplacée dedans pour éviter le doublon (`honoraires.astro`) | présent dans `honoraires/` |
| F1-1 | corrigé | « Facturés en plus, notamment : » (`honoraires.astro`) | présent |
| F1-2 | corrigé | résumé TVA (`site.ts`) | présent sur `patrimoine/`, `entreprise/`, `matieres/tva/` ; ancienne phrase absente |
| F1-3 | corrigé | libellé de la fiche, deux matières (`site.ts`) | présent sur `avocats/`, `matieres/restructuration/`, `matieres/transmission/` ; ancien fragment absent |
| F2-1 | corrigé | « Choisissez, pour chaque matière, le côté patrimoine ou le côté entreprise. » (`Couture.astro`) | accueil 320, 390, 1024, 1440 : débordement 0, capture 1024 lisible |
| F2-2 | corrigé | nom et titre avant portrait et liens dans le DOM, deux colonnes par grille au bureau (`avocats.astro`, `base.css`) | captures 390 (nom d'abord) et 1440 (colonnes conservées), débordement 0 |
| F2-3 | corrigé | résumé Contrôles et contentieux (`site.ts`) | présent sur les deux portes et la page matière |
| F2-4 | corrigé | U+00A0 avant « : ; % » posé à la fin du build dans le texte et les attributs lus (`astro.config.mjs`, intégration `insecables`) | 70 U+00A0 ; les seules espaces sécables restantes (19) sont dans un commentaire HTML |

Build vert (19 pages). Contrôle métier : seule ALERTE « préférentiel », justifiée (annuaire, confirmé par la revue).
Image OG inchangée (photo sans texte).
