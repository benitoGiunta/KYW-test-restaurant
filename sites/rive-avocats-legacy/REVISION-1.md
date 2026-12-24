# Rive Avocats · legacy · révision 1 (réponse à REVUE-1.md)

Build : `pnpm build:site` OK, 8 pages. sloplint (src + accueil, rendu) : 0 FAIL, 2 WARN, 1 WAIVED (mesuré avant le passage des avocates à 3 colonnes et le libellé court ; non relancé).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrige | RGPD : écrire au cabinet ou à l'avocate qui suit le dossier (politique-de-confidentialite) ; Mentions : les quatre e-mails publiés | grep dist : aucun « dognies » sur la page RGPD ; 4 mailto dans les Mentions |
| F1-2 | corrige | groupe « Famille », 2 liens (site.ts) | parentsandcom et search-fbcfm présents |
| F1-3 | corrige | aide juridique dans l'étape 2, puis « Sinon, … » ; condition rétablie à l'étape 3 (site.ts, index) | 1 occurrence de chaque dans dist |
| F1-4 | corrige | exception « documents demandés » (RGPD) ; « décrivez brièvement l'objet » (Contact) | grep dist |
| F2-5 | corrige | « Droit des étrangers » ajouté à V. Velle | page Velle |
| F2-6 | corrige | page Gribomont supprimée, carte sans lien | 8 pages, aucun lien `helene-gribomont/` |
| F2-7 | corrige | portraits 192×240, image au-dessus du nom, grille 3/2/1 ; recadrage richir-tete.webp | mesure 320 à 1440 : 192×240, sans débordement ; captures 390 et 1440 |
| F2-8 | corrige | lien https://avocats.be/aide-juridique (HTTP 200) | présent sur l'accueil |
| F2-9 | corrige | une entrée par service ; URL officielle cpvs.belgium.be gardée, numéro 0800 30 030 conservé | ecouteviolences 1, cpvs 1, violencessexuelles.be 0 |
| F2-10 | corrige | balises og:* et JSON-LD LegalService (nom, adresse, géo, horaires de donnees.json). Canonical non ajouté : non demandé par la correction, maquette en noindex | grep dist |
| F2-11 | corrige | phrase de Gilloteaux avec verbe | grep dist |

F3 : hors périmètre. F1 : 3 corrigés, F2 : 7 corrigés, F0 : 1 corrigé ; 0 refusé, 0 impossible.
