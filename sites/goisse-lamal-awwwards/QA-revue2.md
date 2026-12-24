# QA revue 2 — goisse-lamal / awwwards (avocat-v2)

Faits uniquement (pas d'analyse de design). Build : `dist/goisse-lamal/awwwards/`, serveur de test sur le port 5701 (arrêté). Journaux : `/home/user/KYW-test-restaurant/.logs/goisse-lamal-awwwards-revue2-*.log`.

## Build
- `scripts/build-site.mjs sites/goisse-lamal-awwwards` : exit 0, 7 pages construites.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/goisse-lamal/awwwards/` | `/home/user/KYW-test-restaurant/.shots-goisse-lamal-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-goisse-lamal-awwwards-revue2/home/planche.png` |
| Matières `/goisse-lamal/awwwards/matieres/` | `/home/user/KYW-test-restaurant/.shots-goisse-lamal-awwwards-revue2/goisse-lamal-item/` | `/home/user/KYW-test-restaurant/.shots-goisse-lamal-awwwards-revue2/goisse-lamal-item/planche.png` |
| 404 du site `/goisse-lamal/awwwards/404.html` | `/home/user/KYW-test-restaurant/.shots-goisse-lamal-awwwards-revue2/404-site/` | `/home/user/KYW-test-restaurant/.shots-goisse-lamal-awwwards-revue2/404-site/planche.png` |

La 404 racine (`.shots-goisse-lamal-awwwards-revue2/404/`) appartient à `dist/` (restaurants) et n'est pas utilisée.

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | Axe (violations / graves) | LCP bureau | LCP mobile | CLS bureau / mobile | Débordement X bureau / mobile | Cibles petites bureau / mobile | Éléments cachés (lecteur) | Clavier (arrêts de tabulation) |
|---|---|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 / 0 | 128 ms (`h1.display`) | 972 ms (`p.chapo`) | 0 / 0 | non / non | 0 / 0 | 0 | présent (liste complète dans report.json) |
| Matières | 0 | 0 | 0 / 0 | 48 ms (`h1.display`) | 940 ms (`p.chapo`) | 0 / 0 | non / non | 0 / 0 | 0 | présent |
| 404 site | 0 | 0 | 0 / 0 | 48 ms (`h1.display`) | 948 ms (`p.chapo`) | 0 / 0 | non / non | 0 / 0 | 0 | présent |

Survol (hover) : accueil, aucun changement de couleur seul (`colorOnly` vide) ; Matières, aucun changement de couleur seul ; 404 site, aucun changement de couleur seul, un élément « Revenir à l'accueil » change boxShadow, opacity, scale.
Mouvement réduit : `moving: false` sur les trois pages.

## Audit (`audit.mjs`, 6 pages crawlées)
- Résultat : 0 FAIL, 8 WARN.
- WARN « sentence repeated 2x » : « +32 81 22 85 05 Rue Pépin 26, Namur » sur les 6 pages (accueil, matières, cabinet, honoraires, rendez-vous, mentions).
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`.
- Poids : page la plus lourde `/cabinet/` ~298 KB (HTML 4, JS 61 gz, CSS 5 gz, polices 73, images 154).

## Pages du site non capturées par le crawl (à capturer par l'agent suivant)
- `/goisse-lamal/awwwards/cabinet/`
- `/goisse-lamal/awwwards/honoraires/`
- `/goisse-lamal/awwwards/rendez-vous/`
- `/goisse-lamal/awwwards/mentions/`

## Contrôle métier (`agents/avocat/v2/controle-metier.sh goisse-lamal awwwards`)
- Aucune ligne ALERTE.
- Aucune ligne « à juger ».
- Aucune ligne « montant sur ».
- Lignes informatives : 6 pages ; liens 200 `https://avocats.be/aide-juridique` et `https://avocats.be/deontologie` ; code de déontologie lié sur 1 page ; polices tierces : 0 ; 404 du site : `dist/goisse-lamal/awwwards/404.html`.
- Trois lignes préfixées « §9 : » (extraits de texte, sans étiquette ALERTE, « à juger » ni « montant sur ») : « entretiens téléphoniques, réunions, expertises… », « …insi que les frais de procédure et d'expertise, dans les limites du plafond du cont… », « …ix coûtant : huissiers, remplacements, experts. <section class=" ». Le journal est tronqué par le script ; le contexte complet n'est pas vérifié ici.
