# QA build : bouvier-avocats / legacy (avocat-v3, passe build)

Serveur : `dist/` sur http://127.0.0.1:4657/bouvier-avocats/legacy/ (arrêté après les captures).
Build : `scripts/q.sh bouvier-avocats-legacy-build-build` exit 0, 15 pages (`dist/bouvier-avocats/legacy/`).

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/` | `.shots-bouvier-avocats-legacy-build/home/` | `.shots-bouvier-avocats-legacy-build/home/planche.png` |
| Avocat (détail) `/bouvier-avocats/` | `.shots-bouvier-avocats-legacy-build/bouvier-avocats-item/` | `.shots-bouvier-avocats-legacy-build/bouvier-avocats-item/planche.png` |
| 404 du site | `.shots-bouvier-avocats-legacy-build/404-site/` | `.shots-bouvier-avocats-legacy-build/404-site/planche.png` |

Le dossier `.shots-bouvier-avocats-legacy-build/404/` (404 racine de `dist/`, restaurants) est ignoré, conformément à la consigne.
Les planches ont été lues : pas de page d'erreur navigateur, le serveur était actif pendant les captures.

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | Axe (violations) | CLS desktop / mobile | LCP desktop / mobile | Débordement X | Éléments cachés (GL) |
|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 (0 serious) | 0 / 0 | 96 ms / 1516 ms | non / non | 0 |
| Avocat | 0 | 0 | 0 (0 serious) | 0 / 0 | 64 ms / 832 ms | non / non | 0 |
| 404 site | 0 | 0 | 1 (color-contrast) | 0 / 0 | 64 ms / 276 ms | non / non | 0 |

Clavier (report `keyboard`) : accueil et avocat, ordre de tabulation cohérent (lien d'évitement « Aller au contenu » en premier). 404 : pas de focus invisible ni bloqué.

## Audit (`audit.mjs`)

- 14 pages crawlées, page la plus lourde `/bouvier-avocats/legacy/le-cabinet/` (~906 KB).
- **0 FAIL**, **37 WARN** (journal `.logs/bouvier-avocats-legacy-build-audit.log`).
- Exemples de WARN : pas de lien canonical sur la racine, `twitter:card` absent, répétition « Appeler le 081 25 01 00 Écrire au cabinet ».

## Contrôle métier

Journal : `.logs/bouvier-avocats-legacy-build-metier.log`.

- Liens externes 200 : `https://avocats.be/aide-juridique`, `https://avocats.be/deontologie`, `https://avocats.be/trouver-une-avocate`.
- Code de déontologie lié sur 1 page.
- Polices tierces : 0.
- 404 du site : `dist/bouvier-avocats/legacy/404.html`.
- Mentions : protection des données présente.
- À juger : §9 (formations) : « CLouvain1991-1992 : licence de spécialisation en droit économique, UCLouvain », « CLouvain1992-1993 : licence de spécialisation en droit économique et des assurances… », « …1992-1993 : licence de spécialisation en droit fiscal, ULB » (libellés à vérifier, et présence d'un fragment `i>` / `</d` dans le texte extrait).
- Montant sur : pied KYW, surcharge de taille ≥ 17 px (`font-size:.75rem font-size:1.0625rem`).
- ALERTE : aucune ligne ALERTE émise.

## Pages non capturées par le crawl (à capturer par l'agent suivant)

Présentes dans `dist/bouvier-avocats/legacy/` : `domaines-expertise/`, `faq/`, `frais-et-honoraires/`, `le-cabinet/`, `mentions-legales/`, `privacy/`, `contact/`, ainsi que les autres fiches avocats (`[avocat]`, seule la fiche Bouvier-Avocats a été capturée).

## Lignes FAIL de l'audit

Aucune.
