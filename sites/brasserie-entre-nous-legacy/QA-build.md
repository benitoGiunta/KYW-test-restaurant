# QA build : brasserie-entre-nous-legacy

Faits extraits des captures et rapports du build (`dist/brasserie-entre-nous/legacy/`, serveur local 127.0.0.1:4503, arrêté après contrôle).

## Captures

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/brasserie-entre-nous/legacy/` | /home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-legacy-build/home/ | /home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-legacy-build/home/planche.png |
| 404 `/__shoot-missing-page-*` | /home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-legacy-build/404/ | /home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-legacy-build/404/planche.png |

Résumé de capture : `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-legacy-build/summary.json`.

## Chiffres par page (report.json)

| Indicateur | Accueil | 404 |
|---|---|---|
| Erreurs console | 1 (`[desktop] 404 Not Found`) | 0 |
| Requêtes en échec | 0 | 0 |
| Violations axe (sérieuses) | 0 | 1 : `color-contrast` (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| CLS desktop / mobile | 0,049 / 0,064 | 0 / 0 |
| LCP desktop / mobile | 452 ms (img) / 816 ms (img) | 28 ms / 208 ms (p) |
| Débordement horizontal desktop / mobile | non / non | non / non |
| Éléments cachés (texte masqué, mouvement réduit) | 0 / non | 0 / non |
| Cibles tactiles < 24 px desktop / mobile | 8 / 0 | 1 / 1 |
| Clavier : focus sans visibilité / invisible / bloqué | 0 / 0 / non | 0 / 0 / non |
| Lien d'évitement en premier | non (1er arrêt : « Aller au contenu ») | non |

Cibles desktop sous 24 px (accueil) : lien d'itinéraire (241x19), téléphone (105x19), courriel (221x19), et cinq autres dans `report.json`. Sur la 404 : « la page d'accueil » (128x20).

## Audit

- 0 FAIL, 12 WARN (`.logs/brasserie-entre-nous-legacy-build-audit.log`).
- Exemples de WARN : `missing twitter:card` ; `no favicon link` ; `sentence repeated 3x: "9 h 00 à 15 h 30"`.

## Notes

- `scripts/planche.py` : les valeurs `--colonnes 4` et `--largeur 480` sont lues comme des images (messages « ignoré 4 » et « ignoré 480 » dans le journal). La planche a été produite malgré tout, en 4 colonnes de 480 px (1920 px de large).
- Le premier lancement du serveur a échoué parce que la commande, refusée par le hook de sobriété, n'a pas été exécutée. La capture suivante a été refaite sur un serveur démarré correctement.
