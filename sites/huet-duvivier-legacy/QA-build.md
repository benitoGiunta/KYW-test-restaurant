# QA build : huet-duvivier / legacy (avocat-v3, passe build)

Build : `scripts/build-site.mjs sites/huet-duvivier-legacy` exit 0, sortie `dist/huet-duvivier/legacy/` (4 pages : index, mentions-legales, rgpd, 404).
Serveur : `serve.mjs dist --port 5357`, bien démarré (« serving »). Il s'est arrêté après la capture 404 ; aucune capture n'a montré d'erreur de connexion, donc pas de relance. Arrêt par kill effectué.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/huet-duvivier/legacy/` | `.shots-huet-duvivier-legacy-build/home/` | `.shots-huet-duvivier-legacy-build/home/planche.png` |
| RGPD `/huet-duvivier/legacy/rgpd/` | `.shots-huet-duvivier-legacy-build/huet-duvivier-item/` | `.shots-huet-duvivier-legacy-build/huet-duvivier-item/planche.png` |
| 404 du site `404.html` | `.shots-huet-duvivier-legacy-build/404-site/` | `.shots-huet-duvivier-legacy-build/404-site/planche.png` |

Ignoré : `.shots-huet-duvivier-legacy-build/404/` (404 racine de dist/, hors site).

Non capturées par le crawl : `/huet-duvivier/legacy/mentions-legales/` (présente dans le build, absente du crawl et des captures). À capturer par l'agent suivant.

Note : la planche a été lancée avec `--colonnes 4 --largeur 480`, mais `planche.py` a traité ces valeurs comme des fichiers (« ignoré ») ; les planches ont été produites avec les largeurs par défaut (1920 px).

## Chiffres (report.json)

| Mesure | Accueil | RGPD |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Violations axe | 0 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 72 | 52 |
| LCP mobile (ms) | 804 | 816 |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 |
| Texte caché (mode réduit) | 0 | 0 |
| Focus visible absent / invisible | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non |
| Hover sans changement | 1 | 0 |

Débordement horizontal : non mesuré dans le report (champ absent).

404 du site : 0 erreur console, 0 requête en échec, 0 violation axe.

Remarque : l'axe « color-contrast x2 » (1 sérieux) relevé dans le journal de capture concerne la 404 racine (`__shoot-missing-page-…`), pas le site.

## Audit (`audit.mjs`)

0 FAIL, 9 WARN :
- `/huet-duvivier/legacy/` : no canonical link ; missing twitter:card
- `/huet-duvivier/legacy/rgpd/` : no canonical link ; missing twitter:card ; phrase répétée 2x « Les dernières révisions et mises à jour de cette politique de confidentialité… »
- `/huet-duvivier/legacy/mentions-legales/` : no canonical link ; missing twitter:card
- site : no robots.txt ; no sitemap

Poids : page la plus lourde ~223 KB (accueil) ; 1 JS et 4 CSS (gzip) ; 71 polices ; 141 images.

## Contrôle métier

- ALERTE titre en question : « Combien de temps conservons-nous vos renseignements personnels ? »
- ALERTE titre en question : « Comment protégeons-nous vos renseignements personnels ? »
- ALERTE préférentiel (annuaire de la personne ?) : « 007, « Tu Quoque Filia Mea ». Matières préférentielles Responsabilité, ass… »
- à juger (§9) : passages du RGPD sur la sous-traitance et la conservation (« traités et manipulés », « aux tiers concernés par votre dossier (expert, juge, partie adverse, huissier) », « ent de créance », « hangements et mises à jour », « réseaux sociaux et sites en ligne »). Textes tronqués dans la sortie du script ; à relire dans la source.
- Montant sur : aucune ligne.
- Mentions : protection des données présente.
- Liens : avocats.be/aide-juridique 200 ; avocats.be/deontologie 200 ; code de déontologie lié sur 1 page.
- Polices tierces : 0.
- Pied KYW : surcharge de taille ≥ 17 px (`font-size:.75rem font-size:1.0625rem`).
- 404 du site présente : `dist/huet-duvivier/legacy/404.html`.

## Pièges

- Les planches ont été vues (Read) : accueil, RGPD et 404 montrent des pages réelles, sans page d'erreur navigateur.
- Le crawl a donné 3 pages, mais seules 2 dossiers de pages et la 404 du site ont été capturés (voir ci-dessus).
