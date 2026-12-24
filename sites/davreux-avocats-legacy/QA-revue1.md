# QA revue1 — davreux-avocats / legacy (faits uniquement)

Build : `dist/davreux-avocats/legacy/`, 12 pages (journal `.logs/davreux-avocats-legacy-revue1-build.log`). Serveur 127.0.0.1:4522, arrêté après capture.

## Captures et planches
| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/davreux-avocats/legacy/` | `.shots-davreux-avocats-legacy-revue1/home/` | `.shots-davreux-avocats-legacy-revue1/home/planche.png` |
| `/avocats-namur/` | `.shots-davreux-avocats-legacy-revue1/davreux-avocats-item/` | `.shots-davreux-avocats-legacy-revue1/davreux-avocats-item/planche.png` |
| 404 du site (`404.html`) | `.shots-davreux-avocats-legacy-revue1/404-site/` | `.shots-davreux-avocats-legacy-revue1/404-site/planche.png` |
| 404 générique (`__shoot-missing-page`) | `.shots-davreux-avocats-legacy-revue1/404/` | `.shots-davreux-avocats-legacy-revue1/404/planche.png` |

La 404 racine de `dist/` (restaurants) est ignorée, conformément à la consigne.
Les planches ont été produites sans les options `--colonnes`/`--largeur` : `planche.py` a pris « 4 » et « 480 » pour des fichiers (avertissements « ignoré »), mais les planches existent (1920 px de large, 14 à 19 images).

## Chiffres par page (report.json)
| Page | Erreurs console | Requêtes en échec | Axe | Débordement X (bureau / mobile) | Titre |
|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 violation | non / non | « THALES Namur, avocats rue du Lombard » |
| /avocats-namur/ | 0 | 0 | 0 violation | non / non | « Les avocats, THALES Namur » |
| 404 du site | 0 | 0 | 0 violation | non / non | « Page introuvable, THALES Namur » |
| 404 générique | 0 | 0 | 1 serious : color-contrast (x2) | non / non | « Page introuvable · KYW » |

- Accueil : hauteur bureau 4346 px ; mobile (ralenti) hauteur 5774 px, chargement 1400 ms, réglé à 3406 ms. Clavier : `stuck: true`, lien d'évitement non premier. Hover : 1 élément sans changement ; 2 éléments « couleur seule » (dont « Retour à l'accueil »). Éléments de texte cachés : 0. Mouvement inactif : non.
- /avocats-namur/ : hauteur bureau 2788 px, mobile chargement 1400 ms (throttled). Clavier : non bloqué, lien d'évitement non premier. Hover : 2 sans changement, 0 couleur seule. Notes : 4.
- Vitals (sortie du journal shoot, sans mapping page vérifié) : LCP mobile 1420 ms, 896 ms et 208 ms ; CLS mobile 0 sur les trois. FPS bureau 61, mobile 61 (page du journal shoot).
- Audit reduced motion : pas de mouvement, texte caché 0.

## Audit (audit.mjs)
- 0 FAIL, 26 WARN. Crawl : 11 pages, page la plus lourde `/davreux-avocats/legacy/` ~271 KB.
- WARN par page : absence de `twitter:card` sur contact, avocat/jean-francois-davreux, avocat/frederic-loute, avocat/francois-davreux, avocat/sylvianne-leprince, avocat/lionel-albert-baum, informations-juridiques ; absence de lien canonique sur les mêmes pages avocat et informations-juridiques.
- WARN informations-juridiques : phrase répétée 2 fois « Rue du Lombard 67, 5000 Namur. »
- WARN site : pas de robots.txt ; pas de sitemap (le build a pourtant créé `sitemap-index.xml` dans dist, à vérifier).

## Contrôle métier (controle-metier.sh)
- Pages : 11. Lien 200 : https://avocats.be/deontologie. Code de déontologie lié sur 1 page.
- Polices tierces : 0. 404 du site : `dist/davreux-avocats/legacy/404.html`.
- Ligne sans marqueur : « §9 : Droit du bail de tous types » + « Expertise immobilière <p ». Pas de ligne ALERTE, « à juger » ni « montant sur ».

## Anomalies factuelles relevées
- Le titre de toutes les pages contient « THALES Namur », alors que le slug est `davreux-avocats` : à vérifier avant publication.
- Le clavier reste bloqué (`stuck: true`) sur l'accueil.

## Pages du site non capturées par le crawl (à capturer par l'agent suivant)
Le crawl a visité 11 pages mais seules 2 pages du site ont des captures (accueil, /avocats-namur/) plus la 404. Non capturées : /contact/, /informations-juridiques/, /matieres/, /vision/, /avocat/jean-francois-davreux/, /avocat/frederic-loute/, /avocat/francois-davreux/, /avocat/sylvianne-leprince/, /avocat/lionel-albert-baum/.

Ne modifie aucun fichier source. Aucune publication, aucun commit.
