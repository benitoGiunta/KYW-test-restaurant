# ETAT · pizza-mania-florennes-raw-skills · fin de phase 3 sur 3 (01/01/2027)

## Fait
- Direction : `DIRECTION.md` (audit observations / hypothèses, 3 directions, la 3e éliminée, choix sur critères écrits). Retenue : **« La toque au pinceau »**, objet directeur = toque du logo réel `photos/01-logo.png`, vectorisée (potrace, hors dépôt) dans `src/assets/traces.js` (`toque`, `signature`).
- Système : `DESIGN.md` (front matter design.md, lint 0 erreur / 1 avertissement `neutral` orphelin), export `css-vars` → `src/styles/tokens.css`. Palette du lieu, deux voix (Kaushan Script 34 Ko + Figtree 20 Ko = 53 Ko), R1 à R22 en Do's and Don'ts, 5 composants de l'objet (Calotte, Coup de calotte, Plis, Repère-toque, Signature), table photo, « Outils raw-skills » (O1, O5, O7, O9, O12 retenus ; les autres écartés avec raison).
- Plan : `PLAN-SECTIONS.md` (forme exclusive par page, R11 / R13 / R15 / R16 logés).
- Contenu : `src/data.js` importe `donnees.json` et normalise seulement (œ, coquilles, noms de boissons, fr-BE, base commune « sauce tomate et mozzarella » dite une fois).
- Pages statiques : accueil (scène pleine page toque + h1, affiche de 5 pizzas dans les plis, rangée des 10 familles, avis, appel tomate), carte (75 lignes, 75 prix, sélection vedette + 2 signatures, index collant, 10 `<details>` dont 2 ouverts), la maison (ouverture toque tomate, texte + notes, mur d'extraits réels, note 4,5/5 sur 92), infos (numéro en très grand, seule fois du site ; 3 façons de commander ; horaires en phrase ; plan stylisé avec repère-toque ; BCE / TVA), 404 de marque (toque renversée).
- Livraison : og 1200 × 630 × 4, favicon.svg / .ico, apple-touch-icon, canonical, JSON-LD Restaurant (sans horaires), noindex, mention KYW (via `@kyw/footer`), CTA collant mobile.
- Build OK : `scripts/q.sh pizza-mania-florennes-raw-skills-build node scripts/build-site.mjs sites/pizza-mania-florennes-raw-skills` ; `verifier-livraison.mjs` : OK R19 (5 pages, 2 polices, 53,1 Ko).

## Fait en phase 2 (mouvement, interactions, états, mobile)
- Skills Emil Kowalski téléchargées (`emilkowalski/skills` @ 3ee2f06 → `~/.claude/skills/`) : courbes `--ease-out` / `--ease-in-out`, jamais `scale(0)`, une entrée par conteneur (choreograph), UI < 300 ms.
- `src/styles/mouvement.css` (importé par `Base.astro`) + `src/scripts/mouvement.js` (module, amélioration progressive) ; script de tête inline : `html.motion` seulement sans reduced motion, `html.vt` quand on arrive par transition (`pagereveal`).
- Entrée (accueil) : coup de pinceau `clip-path` sur la toque de scène, panneau du titre qui monte, coup de pinceau tomate sur « place Baurain », en-tête qui descend. Pages intérieures et 404 : coup de pinceau sur la toque d'ouverture. Coupée si arrivée par transition.
- Révélation au défilement : plis (`.affiche__pli`, `.selection__pli`, `.mur__pli`) qui se dressent, nom de l'affiche qui glisse, calotte de la vedette qui se pose ; `animation-timeline: view()` sous `@supports` ; le texte n'est jamais masqué (captures pleine page lisibles).
- Interaction signature : `.affiche__suiveur`, une toque tomate qui se pose sur le plat visé (souris fine) ; le pli du plat visé passe en `visibility: hidden`. Mesuré : centre de la toque = centre du pli (464 / 464 px).
- Transition de page : View Transitions entre documents (`@view-transition { navigation: auto }`, sans JS), noms `toque-tete` (scene__toque, ouverture__plis, ouverture__toque, perdu__toque ; la page infos n'a pas de toque d'ouverture, seul le h1 y est partagé), `titre-tete` (h1), `entete` ; 560 ms ; ancienne racine effacée en 200 ms avant la nouvelle (240 ms de décalage). Vérifié en Chromium (classe `vt` posée, images intermédiaires sans double texte).
- Survols : contrôle Playwright à 1440 sur accueil, carte, maison, infos : 0 lien avec moins de 2 propriétés modifiées (pied du restaurant compris ; pied KYW exclu et intact). Pression des boutons `scale(.97)`.
- États : signe plus dessiné en CSS sur les rubriques (tourne en croix à l'ouverture), filtre de carte (R11) par nom ou ingrédient, masqué sans JS, compteur `aria-live`, état vide avec phrase client (« scampis » → 3 plats).
- R16 : sur l'accueil, le bouton d'en-tête et la barre mobile se retirent tant que les boutons de la scène sont visibles (IntersectionObserver ; sans JS, ils restent).
- R17 mesuré à 390 × 844 : marque 13-45 px, toque 66-346, h1 314-555, CTA 649-705 ; aucun débordement (scrollWidth = largeur) à 390, 768, 1280 sur les 5 pages ; carte mobile 4 980 px (< 6 000).
- Correctif : le jambage du « p » de « place » touchait le chapeau (padding-bottom .24em sur le h1).
- Build OK + `verifier-livraison.mjs` OK R19 ; 0 ressource en 404 sur les 5 pages.

## Fait en phase 3 (QA, terminé)
- Corrections : hero d'accueil recomposé (toque entière, sans panneau), icône de lien externe, guillemets, 404, doublon de CTA (`ctaScene` observe tous les boutons tomate de la page), chapeau d'accueil.
- `CONTROLE.md` et `RAPPORT.md` écrits ; build final OK, `verifier-livraison.mjs` OK.
- Reste éventuel : photos et jours d'ouverture (client) ; mesures de performance à refaire par l'agent captures si voulu.

## Décisions et hypothèses
- Aucune photo de plat ni de lieu (seul le logo) : stratégie R7 = système typographique + trait d'auteur unique (la toque réelle), aucune photo libre ni de stock (commun.md : « photos du dossier, et seulement celles-là »).
- Accent tomate justifié par la donnée (39 pizzas sur 40 sur base sauce tomate), pas par une photo : écart assumé à R9 (le logo est noir et blanc).
- Horaires : la plage 17 h 30 – 22 h est sûre ; les jours divergent (site 7 j/7, Facebook lundi-samedi) → aucun jour affiché, renvoi à la page de commande (R14). Pas d'horaires dans le JSON-LD.
- Action principale = « Commander en ligne » (Takeaway, lien réel) ; pas de réservation de table.
- Téléphone affiché au format national `071 71 28 92`, lien `tel:+3271712892`.
- Extraits d'avis : seulement les positifs, coquilles corrigées (casse, accords), prénom seul.
- Pas de commit : le dossier de travail n'est pas un dépôt git dans cette session.
- Phase 2 : transition de page en CSS natif (pas de ClientRouter, pas de dépendance) ; navigateurs sans View Transitions : navigation normale. Interaction signature désactivée au tactile (les plis statiques restent).

## Publication (phase test, agent publication)
- Build de contrôle OK (`sites/pizza-mania-florennes-raw-skills` → `dist/pizza-mania-florennes/raw-skills/`), index régénéré (135 restaurants), footer KYW présent.
- Commit poussé sur `claude/laughing-wozniak-vxc1fo`. Vérification locale (port 4620) : footer présent, lien dans l'index présent. Serveur arrêté.
- Reste : corrections F2 de REVUE-2 (annonce partielle : F1-2, F1-3 à 901-947 px et dès 1700 px), non bloquantes selon la gate (0 F0 / 0 F1).
- Piège : rebase sur la branche distante en conflit sur les fichiers générés (data/suivi.html, dist/index.html, dist/suivi/index.html) ; rebase bloqué « must edit all merge conflicts ». Résolu par `git reset --mixed origin/<branche>`, régénération de l'index, re-staging des seuls chemins du site.
