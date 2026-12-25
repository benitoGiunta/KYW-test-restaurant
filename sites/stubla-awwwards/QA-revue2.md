# QA revue 2 — stubla / awwwards (avocat-v3)

Build : `sites/stubla-awwwards` → `dist/stubla/awwwards/` (exit 0, 7 pages).
Serveur : port 4866, arrêté après les captures.

## Pages capturées

| Page | Dossier captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-stubla-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-stubla-awwwards-revue2/home/planche.png` |
| Matières (`/matieres/`) | `/home/user/KYW-test-restaurant/.shots-stubla-awwwards-revue2/stubla-item/` | `/home/user/KYW-test-restaurant/.shots-stubla-awwwards-revue2/stubla-item/planche.png` |
| 404 du site (`404.html`) | `/home/user/KYW-test-restaurant/.shots-stubla-awwwards-revue2/404-site/` | `/home/user/KYW-test-restaurant/.shots-stubla-awwwards-revue2/404-site/planche.png` |

Le dossier `404/` (racine de dist, restaurants) est ignoré, comme demandé.

Vérification des planches (Read) : accueil et matières affichent les pages attendues, sans page d'erreur navigateur. Le serveur n'est pas mort pendant le shoot.

## Chiffres (summary.json des captures)

| Page | Erreurs console | Requêtes en échec | Violations axe (sérieuses) | Débordement | Petites cibles | LCP mobile | CLS mobile | FPS desktop / mobile | Focus invisible | Hover sans changement |
|---|---|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 | non | 0 | 844 ms | 0 | 60 / 59 | 0 | 0 |
| Matières | 0 | 0 | 0 | non | 0 | 900 ms | 0 | 60 / 60 | 0 | 0 |
| 404 site | 0 | 0 | 1 | non | 1 | 212 ms | 0 | 61 / 61 | 0 | 2 |

Remarques : les FPS desktop sont mesurés en rendu logiciel headless (plancher, pas une mesure matérielle). Le mobile tourne à 4x de ralentissement CPU en 4G lente.
Clavier (accueil) : ordre de tabulation « Aller au contenu » en premier, puis navigation, puis CTA ; pas de focus stuck.

## Audit (`audit.mjs`, 6 pages crawlées)

- Résultat : **0 FAIL, 6 WARN**.
- WARN (pages matières) : phrases répétées 2 fois :
  - « Régularisation fiscale et rapatriement de fonds de l’étranger »
  - « Responsabilité civile professionnelle en matière fiscale »
  - « Fatmir Stubla : restructuration et transmission d’entreprises »
  - « Florence Urbain : restructuration, transmission et création d’entreprises »
- WARN (site) : pas de `robots.txt`, pas de `sitemap` (un `sitemap-index.xml` est pourtant généré dans dist ; à vérifier).

## Contrôle métier (`controle-metier.sh stubla awwwards`)

- 6 pages, liens 200 : `https://avocats.be/aide-juridique`, `https://avocats.be/deontologie`.
- Code de déontologie lié sur 1 page.
- Polices tierces : 0.
- 404 du site : `dist/stubla/awwwards/404.html`.
- Mentions : protection des données présente.
- Pied KYW : surcharge ≥ 17 px (`font-size: 1.0625rem`).
- ALERTE préférentiel (annuaire de la personne ?) : « professionnelle en matière fiscale », « Matières préférentielles », « Droit fiscal ».
- §9 (lignes à juger) : « privé, à destination des comptables, experts-comptables et conseillers fiscaux » ; « s, à la clôture du dossier, en cas de succès complet ou partiel dans un litige, l’ » ; « ts indirects Reconnu comme expert agréé en matière de création et tra » ; « ces d’état civil, traducteur juré, expert-conseil ou avocat extérieur intervenan ».

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- `/stubla/awwwards/cabinet/`
- `/stubla/awwwards/honoraires/`
- `/stubla/awwwards/rendez-vous/`
- `/stubla/awwwards/mentions/`

Capturées : accueil, matières, 404 du site. L'audit a crawlé ces 6 pages sans FAIL.

## Points ouverts (faits, sans analyse de design)

- Phrases répétées 2 fois sur la page matières (4 WARN).
- Absence de `robots.txt` (le site porte `noindex` par page ; le fichier reste à décider).
- Alerte préférentiel : 3 libellés à vérifier par le contrôle métier.
- Pied KYW à 17 px.
