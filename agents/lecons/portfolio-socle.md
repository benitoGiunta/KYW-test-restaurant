# Leçons : portfolio-socle

- 2026-12-24 (entreprise générale v2) : `charger.ts` du socle commun ignore `actifs.json` → `original` : une photo recadrée que `donnees.json` cite par son original disparaît sans avertissement d'échec (17 sur 39 ici). Remapper original → fichier dans le chargeur du socle du métier et compter les `<figure>` contre les données. Quand la fiche métier n'a ni `formulaire`, ni `options_champs`, ni `arborescence`, les déduire de `donnees.devis.champs`, des noms de services et de `directions.json` → `pages`, et le dire dans le README.
