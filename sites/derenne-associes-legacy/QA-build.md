# QA build : derenne-associes / legacy

Source : `dist/derenne-associes/legacy/` (build OK, 16 pages Astro dont 404). Serveur local port 5872, arrêté après captures.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/` | `.shots-derenne-associes-legacy-build/home/` | `.shots-derenne-associes-legacy-build/home/planche.png` |
| Domaines d'activité `/domaines-dactivite/` | `.shots-derenne-associes-legacy-build/derenne-associes-item/` | `.shots-derenne-associes-legacy-build/derenne-associes-item/planche.png` |
| 404 du site | `.shots-derenne-associes-legacy-build/404-site/` | `.shots-derenne-associes-legacy-build/404-site/planche.png` |

Le dossier `.shots-derenne-associes-legacy-build/404/` est la 404 de la racine de `dist/` (restaurants) : ignorée.

Planches relues : accueil et domaines d'activité, pas de page d'erreur du navigateur.

## Chiffres (report.json / summary.json)

| Page | Erreurs console | Requêtes en échec | Axe (serious / violations) | CLS desktop / mobile | LCP desktop / mobile (ms) | Débordement X | Petites cibles | Focus invisible / sans focus | Hover sans changement | FPS desktop / mobile |
|---|---|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 / 0 | 0 / 0 | 80 / 652 | non | 0 | 0 / 0 | 0 | 61 / 61 |
| Domaines d'activité | 0 | 0 | 0 / 0 | 0 / 0 | 60 / 752 | non | 0 | 0 / 0 | 0 | 60 / 60 |
| 404 du site | 0 | 0 | 0 / 0 | 0 / 0 | 64 / 600 | non | 0 | 0 / 0 | 0 | 61 / 61 |

Éléments cachés (`hiddenTextReduced`) : 0 sur les trois pages. Mouvement réduit : non modifié sur les trois pages. Aller au contenu en premier lien : non sur les trois pages (`skipLinkFirst` false).

Le champ `colorOnly` vaut 4 sur l'accueil, 1 sur domaines d'activité, 0 sur la 404 (non relu en détail).

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 81

Répartition des WARN : sans `canonical` sur les pages de contenu ; `twitter:card`, `og:title`, `og:image`, `og:description` absents sur les pages de contenu ; `no sitemap` et `no robots.txt` au niveau du site ; tirets cadratins (em/en dash) dans le texte visible de certaines pages (ex. `informations/publications/`). Page la plus lourde : `/equipe/` (~238 KB, 206 images).

## Pages du site non capturées par le crawl (à capturer par l'agent suivant)

1. `/blog/`
2. `/contact/`
3. `/equipe/`
4. `/mentions-legales/`
5. `/informations/honoraires/`
6. `/informations/mission-de-lavocat/`
7. `/informations/publications/`
8. `/informations/votre-assurance-defense-en-justice/`
9. `/domaines-dactivite/assurances/`
10. `/domaines-dactivite/circulation-routiere/`
11. `/domaines-dactivite/contrats-obligations/`
12. `/domaines-dactivite/reparation-du-dommage/`
13. `/domaines-dactivite/responsabilite/`

## Contrôle métier

Sortie de `agents/avocat/v3/controle-metier.sh derenne-associes legacy` (15 pages) :

- ALERTE préférentiel (annuaire de la personne ?) : « at collaborateur, Barreau de Namur-Dinant » avec matières préférentielles Circulation routière ; Réparation du dommage (une ligne), et Responsabilité civile ; Assurances (une ligne).
- Pied KYW : surcharge ≥ 17 px (`font-size:.75rem font-size:1.0625rem`).
- montant sur `informations/honoraires/index.html` : 0 €/h (HTVA) pour les dossiers classiques ; 150 à 250 €/h pour expertise particulière ; taux par défaut 140 €/h (fourchette 120 à 160 €) ; dactylographie 10 € par page ; déplacements 60 €/h (HTVA). À juger.
- §9 (extraits de texte) : listes de diplômes et de biographies des avocats, sans verdict automatique.
- Liens `https://avocats.be/aide-juridique` et `https://avocats.be/deontologie` : 200 ; code de déontologie lié sur 1 page.
- Polices tierces : 0 ; mentions données présentes.
- 404 du site : `dist/derenne-associes/legacy/404.html`.

Faits seulement, sans analyse de design. Aucun fichier source modifié, aucun commit.
