# QA revue2 : huet-duvivier / legacy (avocat-v3)

Build : `scripts/q.sh huet-duvivier-legacy-revue2-build` exit 0, `dist/huet-duvivier/legacy/`.
Serveur local : port 5357, arrêté après les captures.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/huet-duvivier/legacy/` | `/home/user/KYW-test-restaurant/.shots-huet-duvivier-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-huet-duvivier-legacy-revue2/home/planche.png` |
| Politique RGPD `/huet-duvivier/legacy/rgpd/` | `/home/user/KYW-test-restaurant/.shots-huet-duvivier-legacy-revue2/huet-duvivier-item/` | `/home/user/KYW-test-restaurant/.shots-huet-duvivier-legacy-revue2/huet-duvivier-item/planche.png` |
| 404 du site `/huet-duvivier/legacy/404.html` | `/home/user/KYW-test-restaurant/.shots-huet-duvivier-legacy-revue2/404-site/` | `/home/user/KYW-test-restaurant/.shots-huet-duvivier-legacy-revue2/404-site/planche.png` |

La 404 racine (`/__shoot-missing-page-…`, dossier `404/`) appartient à `dist/` (restaurants) et est ignorée.

Pages non capturées par le crawl : `/huet-duvivier/legacy/mentions-legales/` (à capturer par l'agent suivant).

Planches : vérifiées à l'ouverture (accueil, RGPD). Aucune page d'erreur navigateur, serveur vivant pendant les captures.

## Chiffres (report.json)

| Mesure | Accueil | RGPD | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 0 |
| LCP mobile (ms, élément) | 784 (p.lead) | 800 (p) | 804 (address) |
| LCP desktop (ms, élément) | 124 (h1) | 52 (h1) | 60 (h1) |
| CLS mobile / desktop | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal m / d | non / non | non / non | non / non |
| Cibles tactiles trop petites (mobile) | 0 | 0 | 0 |
| FPS scroll desktop (pire frame) | 61 (17 ms) | 61 (17 ms) | 60 (17 ms) |
| Focus clavier invisible | 0 | 0 | 0 |
| Arrêts clavier / lien d'évitement | 12 / lien non premier | 12 / lien non premier | 12 / lien non premier |
| Survol sans changement | 1 | 0 | 0 |
| Texte masqué en mouvement réduit | 0 | 0 | 0 |

Note : la capture de l'accueil signale « skipLinkFirst: false » (le lien d'évitement n'est pas le premier focus). Les mesures de l'accueil viennent du rapport `shoot` (`home`).

## Audit (`audit.mjs`)

0 FAIL, 8 WARN :
- accueil, RGPD, mentions : pas de lien canonical (3 WARN) ;
- accueil, RGPD, mentions : `twitter:card` absent (3 WARN) ;
- site : pas de `robots.txt` ;
- site : pas de `sitemap` (ce WARN est antérieur au `sitemap-index.xml` généré par Astro, à vérifier).

## Contrôle métier (`controle-metier.sh`)

- ALERTE titre en question : « Combien de temps conservons-nous vos renseignements personnels ? »
- ALERTE titre en question : « Comment protégeons-nous vos renseignements personnels ? »
- ALERTE préférentiel (annuaire de la personne ?) : « 007, « Tu Quoque Filia Mea ». Matières préférentielles Responsabilité, ass… »
- à juger : §9 : passages « , traités et manipulés. Afin de garantir la sécurité… », « aux tiers concernés par votre dossier (expert, juge, partie adverse, huissier). », « ent de créance. De ce fait, nous garantissons… », « hangements et mises à jour. Nous garantissons… », « ous pourrions éventuellement collecter à partir des réseaux sociaux… »
- montant sur : pied KYW, surcharge ≥ 17 px (font-size: 1.0625rem)
- Mentions : protection des données présente ; 404 du site : `dist/huet-duvivier/legacy/404.html` ; polices tierces : 0 ; liens 200 vers avocats.be (aide juridique, déontologie) ; code de déontologie lié sur 1 page.

## Pages du site non capturées

- `/huet-duvivier/legacy/mentions-legales/`
