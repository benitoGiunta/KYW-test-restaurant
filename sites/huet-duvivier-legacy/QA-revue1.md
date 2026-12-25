# QA revue 1 : huet-duvivier / legacy (avocat-v3)

Build : `dist/huet-duvivier/legacy/` (4 pages, sans erreur). Serveur de test port 5357, arrêté après les captures.

## Captures par page

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/huet-duvivier/legacy/` | `.shots-huet-duvivier-legacy-revue1/home/` | `.shots-huet-duvivier-legacy-revue1/home/planche.png` |
| Politique RGPD `/rgpd/` | `.shots-huet-duvivier-legacy-revue1/huet-duvivier-item/` | `.shots-huet-duvivier-legacy-revue1/huet-duvivier-item/planche.png` |
| Page 404 du site `/404.html` | `.shots-huet-duvivier-legacy-revue1/404-site/` | `.shots-huet-duvivier-legacy-revue1/404-site/planche.png` |

Pages non capturées par le crawl : `/mentions-legales/` (à capturer par l'agent suivant, `shoot.mjs <url> --out …`).
La 404 racine du crawl (restaurants) est ignorée.

Note outil : `scripts/planche.py` ne lit pas `--colonnes` ni `--largeur` (il les prend pour des fichiers, d'où « ignoré » dans le journal). Les planches sont sorties avec les valeurs par défaut (1920 px de large, 19 et 14 vignettes).

## Chiffres (report.json)

| Mesure | Accueil | RGPD | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 (0) | 0 (0) | 0 (0) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 60 / 764 (élément h1 / p.lead) | 68 / 876 | 104 / 912 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Éléments hors champ (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS au défilement desktop (pire image ms) | 61 (17) | 60 (17) | 60 (17) |
| Texte caché en mode réduit | 0 | 0 | 0 |
| Clavier : arrêts de focus | 12 | 12 | 12 |
| Survol : cibles sans changement / couleur seule | 1 / 3 | 0 / 3 | 0 / 0 |

## Audit (audit.mjs)

- Résultat : 0 FAIL, 9 WARN (3 pages crawlées).
- Aucune ligne FAIL.

## Contrôle métier (controle-metier.sh huet-duvivier legacy)

- ALERTE titre en question : « Combien de temps conservons-nous vos renseignements personnels ? » (RGPD)
- ALERTE titre en question : « Comment protégeons-nous vos renseignements personnels ? » (RGPD)
- ALERTE préférentiel (annuaire de la personne ?) : « 007, Tu Quoque Filia Mea. Matières préférentielles Responsabilité, ass… » (à juger)
- « à juger » : extraits §9 (RGPD) sur sécurité, tiers concernés, sociétés de recouvrement, mises à jour, données collectées sur réseaux sociaux (lignes « §9 », à relire).
- Montant sur : pied KYW, surcharge ≥ 17 px (`font-size:.75rem font-size:1.0625rem`).
- Liens 200 : `avocats.be/aide-juridique`, `avocats.be/deontologie`. Code de déontologie lié sur 1 page. Polices tierces : 0. Mention protection des données présente.
- 404 du site présente : `dist/huet-duvivier/legacy/404.html`.
