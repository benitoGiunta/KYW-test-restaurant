# ETAT — huile-sur-le-feu-raw-skills (fin de phase 2 sur 3, 01/01/2027)

## Fait
- Skills du harnais copiées dans `~/.claude/skills/` (website-art-direction, section-layout-systems, design-imagery-photography, website-operating-rules).
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets réels, choix motivé : **le flacon étiqueté** (étiquette ronde nouée de `15-boutique-flacons-oco.webp` + arche de `02-facade.webp`).
- `DESIGN.md` : front matter `@google/design.md` (lint : 0 erreur, 0 avertissement), export `css-vars` → `src/styles/tokens.css` ; palette du lieu (R9), deux voix Marcellus + Nunito Sans (R8), table photo → emplacement (R5), R1–R22 en Do's and Don'ts, 4 composants de l'objet, « Outils raw-skills » (O2, O6, O7, O8, O10, O12 retenus).
- `PLAN-SECTIONS.md` : sections par page, motif, fond, forme exclusive par page.
- Contenu : `src/data.js` lit directement `data/restaurants/huile-sur-le-feu/donnees.json` (prix, horaires, menus, huiles aromatisées cherchées dans les descriptions réelles).
- Composants : `Arche` (Picture AVIF/WebP, srcset jusqu'à la largeur native, masque en plein cintre), `Etiquette` (étiquette nouée), `Niveau` (ménisque doré entre fonds), `.etagere` (planche de bois sous chaque rubrique), `Fleche` (seule source SVG, R21), `LienExterne`, `Reserver` (Barestho), `Entete` (logo réel, sticky), `Pied`.
- Pages : accueil (scène pleine page arche + h1 + étiquette d'adresse, chaîne d'étiquettes huile → plat + prix, menu Gourmet, salle, appel), carte (menus, 3 signatures photo, 6 étagères de rubriques, boissons, index collant), maison (O10, récit, rangée de flacons, boutique, citation Mapstr, presse Le Vif), infos (tableau horaires, numéro géant unique, plan stylisé), 404 de marque.
- Polices auto-hébergées : 44,6 Ko (≤ 60). OG 1200×630 composés par `outils/visuels.mjs` (sharp), apple-touch-icon, favicon réel.
- Build vert : `scripts/q.sh huile-sur-le-feu-raw-skills-build node scripts/build-site.mjs sites/huile-sur-le-feu-raw-skills` ; `verifier-livraison.mjs` : OK R19 (og, canonical, JSON-LD, noindex, mention unique, polices, aucun JPG/PNG hors og). 52 prix de donnees.json retrouvés sur la carte (R12).

## Fait en phase 2 (01/01/2027)
- Socle D : skills Emil Kowalski (`emilkowalski/skills` @ 3ee2f06) copiées dans `~/.claude/skills/` ; principes appliqués : ease-out fort `cubic-bezier(0.23, 1, 0.32, 1)`, jamais `scale(0)`, pression à 0,97, stagger 60 à 90 ms, aucune boucle. Refero, web-typography, Modern Web Guidance : non téléchargés (budget).
- `src/styles/mouvement.css` (importé par Base) + script inline en tête (`html.motion` si pas de reduced-motion ; `html.vt` sur `pagereveal` avec view transition) + script module en fin de body :
  - **entrée** (premier chargement seulement, `html.motion:not(.vt)`) : surtitre, h1 (translate + flou, sans opacité : LCP peint), chapeau, actions, arche qui se pose ; l'étiquette d'adresse (accueil) et celle de la 404 se nouent (ficelle qui descend, disque qui tombe, un balancement amorti) ;
  - **révélation liée à l'objet** : le niveau d'huile monte (paths du ménisque `.niveau`, couche huile puis section suivante), les flacons de la maison se remplissent un à un (`@property --vide`), les planches d'étagère se posent, la chaîne d'étiquettes se balance à son arrivée. IntersectionObserver sur les conteneurs (`.chaine`, `.rangee__flacons` : leurs enfants hors écran en défilement horizontal ne déclencheraient jamais) ;
  - **interaction signature** : toute étiquette nouée se balance (pendule amorti 1,4 s) au survol souris ou au toucher, du côté d'où vient la main (`--sens`) ;
  - **transition de page** : `@view-transition { navigation: auto }` (cross-document, sans ClientRouter), éléments partagés `arche-tete` (image de tête, 600 ms) et `titre-page` (h1 : l'ancien sort en 160 ms avant que le nouveau entre, aucune superposition de deux textes) ; en-tête nommé `entete` (immobile). Vérifié par images à 120/260/420/700 ms (accueil → carte) ;
  - **survols** : 2 propriétés au moins partout (bouton, lien-fleche, index, nav +translate, logo rotate/scale, numéro géant, liens de texte épaisseur + décalage, pied +translate) ; mesure : 1 seul lien à 1 propriété, « Infos & accès » sur la page infos (lien courant, déjà à l'état survolé par `aria-current`) ;
  - **états** : `:active` scale .97, en-tête `est-defile` (ombre, hauteur inchangée) ;
  - **reduced-motion** : pas de `html.motion` (aucun état de départ), VT coupée (`@view-transition` sous no-preference + `animation: none` sur les pseudo-éléments), règle globale déjà en place. Mesuré : `html=""`, h1 sans animation, flacons pleins.
- R18 corrigé : `.ouverture__texte { align-self: start }` en bureau ; h1 à 1440 : carte 359, maison 359 (était 623), infos 451 (était 552) px.
- Mesures (script `hslf-rs2-mesure.mjs`, scratchpad) : 390 et 1440, 5 pages : `scrollWidth` = largeur partout, aucun élément hors bord ; 390×844 accueil : arche 121–492, h1 bas 669, CTA principal bas 783 (+ Réserver dans l'en-tête) ; tous les niveaux et étagères révélés après défilement ; aucune erreur console.
- Build vert, `verifier-livraison.mjs` : OK R19 ; glyphes Unicode d'icônes dans dist/ : 0.

## Fait en phase 3 (QA, 01/01/2027)
- Captures 1440/390 relues, corrections (bloc « QA phase 3 » et suivants en fin de `src/styles/global.css`), `CONTROLE.md` et `RAPPORT.md` écrits.
- Build final vert, `verifier-livraison.mjs` OK, R22 sans écart.

## Reste
- R8 partiel, R5 avec réserve (voir CONTROLE.md) ; photo de salle à confirmer avec le client.
- Commit et publication non faits (non demandés ; jamais `pnpm-lock.yaml`).

## Reste noté en fin de phase 1 (pour mémoire)
- **Aucune capture faite** (consigne phase 1) : vérifier en navigateur R3/R4 (h1 ≥ 88 px à 1440, surimpression sur l'arche), R17 (héros mobile 390×844 : arche 44svh + h1 + CTA), R18 (h1 intérieurs < 500 px), R22 (chaîne et rangée en défilement horizontal à 390, aucun débordement de page), l'index collant sous l'en-tête mobile (top 104 px à vérifier).
- R10 mouvement : entrée, niveau d'huile qui monte, étiquettes qui se balancent (interaction signature), view-transition sur le h1 ; survols à 2 propriétés déjà posés sur boutons, nav, index, pied, à contrôler.
- Contraste à mesurer : `.surtitre` huile sur bordeaux, `.plat__desc` #4a3a30 sur papier.
- `CONTROLE.md` (tableau R1–R22) et relecture R20 : non écrits, phase 3.
- Socle D non téléchargé (Refero, web-typography, Emil Kowalski) ni Modern Web Guidance consulté : à faire en phase 2 si le budget le permet.
- Commit non fait (aucun commit demandé dans cette passe ; `pnpm-lock.yaml` jamais à commiter).

## Décisions et hypothèses
- 4 pages + 404 : la boutique (vide sur le site actuel) est fusionnée dans « La maison » (R2 : pas de page résumé).
- Photo 02 recadrée de 250 px à gauche (enseigne tierce ERA) ; 05 (personne non identifiée), 12 (plat non identifiable), 13 (doublon boutique) écartées. 01 convertie en WebP.
- Date d'ouverture : 2005 (champ `histoire` de donnees.json) ; les autres dates des annuaires ignorées.
- Aucune note d'avis affichée (avis.google nul) ; une seule citation (Mapstr) en grande citation.
- Plats en double (carpaccio, demi-lunes) affichés tels quels dans leur rubrique, avec leurs prix respectifs.
- « Huile à la truffe blanche » sans prix : « sur place » sur sa ligne + une phrase « Prix affichés sur place » sous la carte.
- Horaires : tableau sur infos seulement (jours différents), une ligne dans le pied et l'appel d'accueil ; aucun statut ouvert/fermé (R14).
- Leçon proposée : `data/usage/raw-skills-3/lecons-proposees/huile-sur-le-feu.md`.
