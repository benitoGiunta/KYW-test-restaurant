# ETAT · la-chine-namur · raw-skills · après la phase 3 (30/12/2026)

## Fait
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets réels (plateau tournant `09-vitrine-salle.jpg`, enseigne `01-facade.jpg`, pavillon `03-jardin.jpg`), choix sur critères : **le plateau tournant**.
- `DESIGN.md` (lint `@google/design.md` : 0 erreur, 0 avertissement ; export css-vars dans `src/styles/tokens.css`) : principes, palette tirée des photos, deux voix (Playfair Display 900 / Switzer 400-600), composants **Plateau, Couronne, Jeton, Rebord, Nappe**, R1 à R22 en Do's and Don'ts, table photo → emplacement, « Outils raw-skills » (O6, O7, O8, O10, O12 retenus ; autres écartés avec raison).
- `PLAN-SECTIONS.md` : sections par page, forme exclusive par page, fonds.
- Pages : accueil (scène Plateau + Couronne de 5 signatures, six canards, table ronde, famille, appel), carte (sélection illustrée 4 plats, cadran des 12 familles en arc / rangée collante mobile, 12 `<details>`, 7 menus), maison (côte à côte, deux dates réelles, salle et jardin), infos (façade, cadran des 7 jours + tableau, numéro en très grand une seule fois, formulaire, plan stylisé), 404 de marque.
- Données : `src/data.js` importe `donnees.json` (aucun fait en dur hors formulations client) ; 104 plats + 7 menus, 111/111 prix retrouvés.
- Build OK : `scripts/q.sh la-chine-namur-raw-skills-build node scripts/build-site.mjs sites/la-chine-namur-raw-skills` → `dist/la-chine-namur/raw-skills/`.
- `verifier-livraison.mjs` (R19 + R12 + R21) : OK. Polices 57 Ko. og.jpg 1200×630 composé, favicon et apple-touch-icon tirés du logo.

## Fait en phase 2 (mouvement, interactions, mobile, livraison)
- `src/styles/motion.css` (courbes Emil Kowalski en jetons : `--ease-out` .23,1,.32,1 ; `--ease-in-out` .77,0,.175,1 ; survols 220 ms) et `src/motion.js` (un seul script, chargé par Base, amélioration progressive).
- **Entrée** (accueil, CSS seul, `backwards`, rien de caché sans animation) : la table laque se pose, l'assiette tourne de -70° et s'arrête, les 5 jetons de la Couronne arrivent en décalé (520 à 820 ms), le h1 monte (clip-path), puis chapeau, actions, liste.
- **Révélation au défilement liée à l'objet** (scroll-driven `view()`, sous `@supports`) : chaque plateau (canards, sélection de la carte, 404) tourne de -50° pour se mettre en place ; la Couronne des 7 jours (infos) tourne de -64° via `@property --tour` ; lignes des canards qui montent.
- **Interaction signature** : survoler ou tabuler un plat signature de l'accueil fait tourner le plateau (assiette + Couronne, `--tour` enregistré, 900 ms) pour amener son numéro devant la liste (à gauche au bureau, en bas au téléphone), jeton et ligne actifs. Les lignes sont devenues des liens vers leur famille sur la carte (`carte/#famille`, la famille s'ouvre).
- **Transition de page à élément partagé** : `@view-transition { navigation: auto }`, `view-transition-name: titre` sur le h1 de chaque page (groupe 560 ms), en-tête fixe (`entete`) ; ancien titre éteint en 180 ms, nouveau allumé à 280 ms : aucune superposition (capture image par image vérifiée à 120 et 300 ms).
- **Survols** : au moins 2 propriétés (forme + couleur) mesurées sur tous les liens des 5 pages, pied du restaurant compris (0 lien sous 2 propriétés, hors lien d'évitement hors écran) ; pied KYW intact.
- **Carte** : filtre texte (caché sans JS, sans accents, compteur `aria-live`), index qui suit la lecture (IntersectionObserver, rangée mobile recentrée), ouverture de la famille visée par l'ancre. Sélection illustrée et menus en carrousels à indice de défilement sous 60rem : hauteur mobile de la carte 5 437 px (8 656 avant, R11 < 6 000).
- **Infos** : jour courant (Europe/Brussels) marqué dans le tableau et sur le cadran, sans statut ouvert/fermé (R14).
- **Mobile (R17)** à 390×844 : logo, assiette et « Réserver une table » dans le premier écran sur l'accueil (CTA 617-669 px), h1 entier (432-491) ; Couronne resserrée pour ne plus toucher le h1. Bouton d'appel mobile : texte passé en masqué accessible (il était en `display: none`, lien sans nom).
- **Reduced-motion** : 0 élément animé (mesuré), view transitions et rotation de la signature coupées (seul le surlignage reste).
- R22 : `scrollWidth` = largeur à 390, 768, 1280 sur les 5 pages (rotations appliquées à `picture` dans le verre, pas au carré du verre ; disques de table à 86 %).
- Build OK, `verifier-livraison.mjs` OK (polices 57 Ko, 111/111 prix), 0 erreur console.

## Phase 3 (QA) terminée
- Cinq défauts visuels corrigés (voir RAPPORT.md) ; CONTROLE.md (R1 à R22) et RAPPORT.md écrits ; build final OK.
- Reste éventuel : Refero et web-typography non utilisés ; axe non relancé sur maison et infos.

## Décisions et hypothèses
- Mode agent : direction choisie sans validation humaine, sur les critères écrits de DIRECTION.md.
- Le texte ne décrit jamais la salle d'après les photos (nappes, lanternes) : seulement « salle spacieuse à décor chinois », « jardin/terrasse » (positionnement de donnees.json).
- Histoire : « années 80 à Jemappes », « 2000 à Namur », « plusieurs générations » repris de `histoire` (marqué « auto-déclaré » dans les données) ; pas de frise (2 dates seulement).
- Pas de statut ouvert/fermé (jours fériés inconnus, R14) ; mercredi « fermé, sauf jour férié ».
- Les deux menus nommés « Menu » s'affichent « Menu à 26,50 € » et « Menu à 29,50 € ».
- Photos 04, 14, 15 écartées (plats non identifiables) ; 13 seulement en 404, sans nom de plat.
- Signatures de l'accueil : n° 74, 75, 86, 93, 105 (plats décrits ou cités comme spécialités dans les données).
- `pnpm index` non lancé (phase 1 sur 3) ; `pnpm-lock.yaml` jamais commité.
- Phase 2 : le restaurant n'est pas « de commande » (réservation + à emporter) : pas de CTA collant dédié en mobile, le bouton d'appel de l'en-tête collant en tient lieu.
