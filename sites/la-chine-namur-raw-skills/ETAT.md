# ETAT · la-chine-namur · raw-skills · après la phase 1 (30/12/2026)

## Fait
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets réels (plateau tournant `09-vitrine-salle.jpg`, enseigne `01-facade.jpg`, pavillon `03-jardin.jpg`), choix sur critères : **le plateau tournant**.
- `DESIGN.md` (lint `@google/design.md` : 0 erreur, 0 avertissement ; export css-vars dans `src/styles/tokens.css`) : principes, palette tirée des photos, deux voix (Playfair Display 900 / Switzer 400-600), composants **Plateau, Couronne, Jeton, Rebord, Nappe**, R1 à R22 en Do's and Don'ts, table photo → emplacement, « Outils raw-skills » (O6, O7, O8, O10, O12 retenus ; autres écartés avec raison).
- `PLAN-SECTIONS.md` : sections par page, forme exclusive par page, fonds.
- Pages : accueil (scène Plateau + Couronne de 5 signatures, six canards, table ronde, famille, appel), carte (sélection illustrée 4 plats, cadran des 12 familles en arc / rangée collante mobile, 12 `<details>`, 7 menus), maison (côte à côte, deux dates réelles, salle et jardin), infos (façade, cadran des 7 jours + tableau, numéro en très grand une seule fois, formulaire, plan stylisé), 404 de marque.
- Données : `src/data.js` importe `donnees.json` (aucun fait en dur hors formulations client) ; 104 plats + 7 menus, 111/111 prix retrouvés.
- Build OK : `scripts/q.sh la-chine-namur-raw-skills-build node scripts/build-site.mjs sites/la-chine-namur-raw-skills` → `dist/la-chine-namur/raw-skills/`.
- `verifier-livraison.mjs` (R19 + R12 + R21) : OK. Polices 57 Ko. og.jpg 1200×630 composé, favicon et apple-touch-icon tirés du logo.

## Reste (phases 2 et 3)
- **Aucune capture faite** (phase 1 sans navigateur) : vérifier en priorité la scène d'accueil à 1440×900 et 390×844 (Couronne autour du Plateau, chevauchement du h1 « La Chine » sur le Plateau, R3/R4/R17), le cadran en arc de la carte (`--x`), le cadran des horaires (jetons « lun… » dans le disque), le Rebord (marge négative entre sections) et le pied (`main:has(...) + .pied`).
- R10 mouvement : entrée, rotation du Plateau/Couronne au défilement, interaction signature (faire tourner la Couronne), transition de page à élément partagé (`view-transition-name` sur le Plateau/h1), survols à 2 propriétés partout (déjà forme + couleur sur boutons, nav, commandes ; liens soulignés à vérifier).
- R11 : filtre texte de la carte (amélioration progressive) ; mesurer la hauteur mobile de la carte (< 6 000 px, familles fermées sauf Potages).
- Jour courant mis en évidence dans le tableau (attribut `data-jour` déjà posé, script à écrire avec `Intl.DateTimeFormat` Europe/Brussels).
- Contrôle C complet, `CONTROLE.md` (tableau R1–R22), relecture R20, `pnpm index` puis commit.
- Refero et web-typography non téléchargés (budget) : à passer en phase 2 pour la finition.

## Décisions et hypothèses
- Mode agent : direction choisie sans validation humaine, sur les critères écrits de DIRECTION.md.
- Le texte ne décrit jamais la salle d'après les photos (nappes, lanternes) : seulement « salle spacieuse à décor chinois », « jardin/terrasse » (positionnement de donnees.json).
- Histoire : « années 80 à Jemappes », « 2000 à Namur », « plusieurs générations » repris de `histoire` (marqué « auto-déclaré » dans les données) ; pas de frise (2 dates seulement).
- Pas de statut ouvert/fermé (jours fériés inconnus, R14) ; mercredi « fermé, sauf jour férié ».
- Les deux menus nommés « Menu » s'affichent « Menu à 26,50 € » et « Menu à 29,50 € ».
- Photos 04, 14, 15 écartées (plats non identifiables) ; 13 seulement en 404, sans nom de plat.
- Signatures de l'accueil : n° 74, 75, 86, 93, 105 (plats décrits ou cités comme spécialités dans les données).
- `pnpm index` non lancé (phase 1 sur 3) ; `pnpm-lock.yaml` jamais commité.
