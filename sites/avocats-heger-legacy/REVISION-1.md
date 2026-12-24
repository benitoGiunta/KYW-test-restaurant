# Révision 1 · Heger Association · legacy

Périmètre : F0 (aucun), F1, F2 de REVUE-1.md. F3 non traités (hors consigne).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | helper `enPhrase` (src/data/site.ts), utilisé dans le chapô et la description des matières et le registre d'accueil | grep dist : 0 majuscule après virgule ; description immobilier 147 caractères |
| F1-2 | corrigé | passage protection juridique réécrit d'après l'original (honoraires.astro) | « restent à supporter » : 0 dans dist |
| F2-1 | corrigé | déduction limitée aux entreprises assujetties (honoraires.astro) | « dans leur comptabilité » : 0 |
| F2-2 | corrigé | droits RGPD, lien APD, lien désigné comme politique de l'ancien site (mentions.astro) | « vie privée complète » : 0 |
| F2-3 | corrigé | « Ce que recouvre la matière » : une phrase générale sans chiffre par sous-matière ; routes non reprises déclarées dans RAPPORT.md | capture de matieres/penal à 1440, 0 débordement à 1440/390/360 |
| F2-4 | corrigé | un seul cadre, plafonné à 172 px (page.css, Equipe.astro, avocats.astro) | portraits mesurés : 172 px à 1440 (accueil, avocats), 171 à 390, 156 à 360 (accueil) |
| F2-5 | corrigé | canonical, Open Graph, og.jpg tiré du logo, favicon carré (monogramme), JSON-LD LegalService : nom, adresse, téléphone (Base.astro, public/) | JSON-LD parsé sur les pages contrôlées ; images relues |

Vérifications : build passé (14 pages), 0 erreur console sur 6 pages à 1440/390/360, sloplint (matieres/penal) 0 FAIL, 2 WARN déjà écartés au rapport (28a, 49).

À relire : les phrases de sous-matières sont rédigées en information générale belge (déontologie § 1), pas reprises mot pour mot du cabinet.
DESIGN.md inchangé.
