# Revue awwwards · Gecko Thai Kitchen · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (inchangée depuis la passe 1) : un affichage de comptoir orange et noir, très typographique, dont l'horloge géante annonce l'heure de retrait ou, hors horaires, la prochaine ouverture ; chaque plat est un numéro.

Fraîcheur des preuves : `dist/` (20:12) postérieur à tout `src/` et `public/` (`find -newer` vide) ; `QA-revue2.md` (20:16) est partiel (accueil seulement, audit non fait) : je n'ai donc pas relancé le crawl complet, j'ai mesuré moi-même les 5 pages (dont `404.html` réelle) à 1440, 390 et 320 px (axe-core complet après 3 s de repos, console, requêtes, statuts, débordement, `h1`, `noindex`, mention, logo, `lang`), 14 horloges simulées (`page.clock`) sur l'accueil et `/reservation/`, JS désactivé, clavier à 390 px, 24 liens et ressources internes, 43 plats confrontés à `donnees.json`. Serveur PID 14761 (port 4781), arrêté. Build non relancé : `dist/` est la sortie de `REVISION-1` (« Rebuild final OK, 5 pages ») et le QA-revue2 annonce « Build OK ».

Scores /10
- Design 8 : inchangé ; le libellé « Fermé, on rouvre dimanche à 11:00 » tient sur 1 à 3 lignes sans débordement à 1440, 390 et 320 px (planche de captures sous horloge simulée).
- Usabilité 8 : le rail de plats est atteint au clavier (`tabindex="0"`, `aria-label`, focus obtenu en moins de 40 Tab à 390 px) et la promesse d'heure est juste.
- Créativité 8 : l'horloge de retrait reste la signature, désormais honnête avec les horaires des deux adresses.
- Contenu 8 : 5 plats ajoutés, formules inventées retirées, texte aligné sur le dossier ; reste le texte statique sans JS et des titres d'URL à aligner (F3).
- Technique 9 : axe 0 violation sur 15 mesures (5 pages x 3 largeurs), 0 erreur console, 0 requête en échec, 0 statut >= 400, 0 débordement, LCP mobile 1380 ms et CLS 0 (QA-revue2).

## Vérification des corrections annoncées dans REVISION-1
| id | résultat | preuve |
|---|---|---|
| F1-1 heure de retrait | CONFIRMÉ | Horloge simulée, libellé + heure, accueil ET `/reservation/` identiques : sam 22:30 → « Fermé, on rouvre dimanche à 11:00 » ; dim 12:00 → « 12:30 » ; dim 15:00 → « aujourd'hui à 17:00 » ; lun 12:00 → « mardi à 11:30 » ; mar 03:00 → « aujourd'hui à 11:30 » ; mar 11:15 → « 11:30 » ; mar 12:00 → 12:30 ; mer 18:00 → 18:30 ; mer 21:15 → 21:30 (plafonné à la fermeture) ; mer 14:20 → 14:30 (seule Namur ouverte) ; mer 23:50 → « jeudi à 11:00 ». Fuseau New York : mêmes résultats (sam 22:30, lun 12:00, mer 18:00). Les créneaux de `creneauxMin` correspondent aux horaires du dossier (Grez-Doiceau lu dans `donnees.json`, Namur mardi à samedi 11 h 30 à 14 h 30 et 17 h 30 à 21 h 30). |
| F1-2 rail clavier | CONFIRMÉ | `.choix__liste` : `tabindex="0"`, `aria-label="Trois entrées, à faire défiler"`, scrollWidth 902 / clientWidth 390, focus clavier obtenu ; axe 390 et 320 px : 0 violation sur 5 pages. |
| F2-1 contentinfo en double | CONFIRMÉ | axe 0 violation sur les 5 pages à 1440, 390 et 320 px ; un seul logo KYW (`kyw-signature`) par page, mention et `noindex` présents partout. |
| F2-2 procédure inventée | CONFIRMÉ | grep `src/` : plus de « au wok à l'instant », « préparés à la commande », « Cuisiné à la commande » ; le hero porte « Préparation d'environ une demi-heure, d'après la maison. Ingrédients frais, sans précuit ni réchauffé. », conforme au dossier (« pas de précuit, pas de réchauffé », ingrédients frais). Les deux mentions restantes de « à la commande » (piment, allergies) sont des consignes, la première est dans le dossier (« préparés plus ou moins épicés sur demande »). |
| F2-3 pictogrammes | CONFIRMÉ | grep `picto` : 0 occurrence ; `reservation.astro` : « Allergique ou intolérant ? Signalez-le à la commande. » |
| F2-4 5 plats de Namur | CONFIRMÉ | `carte.json` : 43 plats, n° 37 (11,50 €), 220, 222, 224, 225 (15,50 €) présents avec `gd: null` (« Non listé à la carte de Grez-Doiceau »), prix et descriptions identiques à `donnees.json` Namur ; description du 37 sans le « 2.50€ » parasite de la source. `<meta description>` de la carte : « 43 plats numérotés ». |

Aucune régression constatée : 0 erreur console, 0 requête en échec, 24 liens et ressources internes tous en 200, un seul `h1` et `lang="fr"` partout, aucun tiret cadratin, aucun tutoiement, `title` et description uniques, JSON-LD présent, canonical et og:image en `kyw-test-restaurant.vercel.app/gecko-thai/awwwards/`.

## Findings restants (F0 : 0, F1 : 0, F2 : 0, F3 : 8)
La revue 1 ne demandait que F1 et F2 ; les F3 ne sont pas traités, aucun n'empêche la publication.
- **F3-1 · sans JavaScript** : accueil, libellé « Commandé maintenant, à emporter à » + « 30 min » (mesuré JS désactivé) ; `/reservation/` « prête vers 30 min ». Prévoir un texte statique correct (« environ 30 minutes après la commande »). Non corrigé.
- **F3-2 · bandeau « Il est »** : sur les planches sous horloge simulée, les secondes apparaissent coupées en haut ; peut être une bascule de volet capturée en cours de mouvement, non tranché. À vérifier sur une capture au repos de `home/d-01-hero.png` (taille du cadre).
- **F3-3 · cible tactile** : le QA-revue2 mesure toujours `info@geckothai.be` à 153 x 22 px (1440) et 137 x 20 px (390), sous 24 px. `min-height: 24px` sur le lien du pied.
- **F3-4 · H1 et URL** : « Deux adresses, une même cuisine. » sur `/a-propos/` libellé « Histoire » ; « Commander » servi sur `/reservation/`. Non modifié.
- **F3-5 · n° 14 Guay Tiew Nam** : 4 prix par garniture (10,00 à 12,50 €) contre 10,00 € seul dans `donnees.json` ; non revu, hypothèse de l'ETAT toujours en place. Ajouter « selon garniture ».
- **F3-6 · horaires répétés** (bloc adresses et pied) : acceptable, inchangé.
- **F3-7 · `og.png`** : toujours le hero de la phase 1 (horloge figée à 17:34, photo recadrée sur le bol) ; lisible mais pas à jour du design final.
- **F3-8 (nouveau, finition)** : mer 23:50 affiche « on rouvre jeudi à 11:00 » alors que c'est demain ; « demain » serait plus naturel quand l'ouverture a lieu dans moins de 24 h le jour suivant (`retrait.ts`, ligne du libellé « Fermé »).

## Ce qui est bien (à ne pas casser)
1. L'horloge de retrait pilotée par l'heure de Bruxelles : elle bascule en « Fermé, on rouvre … » sans casser la mise en page ni le rythme, à trois largeurs.
2. La carte complète à 43 plats avec prix par adresse et mention « Non listé » : exacte et lisible, 5 plats de Namur désormais présents.
3. Robustesse : 0 violation axe de 320 à 1440 px, 0 débordement, 0 erreur, LCP mobile 1380 ms, CLS 0.

## Contrôle PUBLIABLE
Build OK (dist daté, 5 pages) · 0 erreur console · 0 lien mort · 0 fait faux · 0 invention non marquée · 0 débordement · 0 violation axe · mention + logo + noindex présents sur les 5 pages.
