# Novobel · raw-skills · ETAT (fin de phase 1 sur 3, 30/12/2026)

## Fait
- Skills du harnais copiées dans `~/.claude/skills/` (website-art-direction, section-layout-systems, design-imagery-photography, website-operating-rules) ; socle D téléchargé (Refero @ 89174b8, design.md @ 326ec86, web-typography @ 5702729). Emil Kowalski et Modern Web Guidance non utilisés (pas d'animation en phase 1).
- `DIRECTION.md` : audit observations / hypothèses, 3 directions sur objets réels (profil du logo, îlot de marbre, miroir doré), choix motivé : **« Le profil »** (symbole du logo `photos/02-site.png`).
- `DESIGN.md` : lint `@google/design.md` sans erreur (1 avertissement : pas de couleur `primary`, volontaire), export css-vars → `src/styles/tokens.css`. Implementation principles, palette du lieu (fichiers notés), deux voix (Libre Baskerville 700 + Figtree), 5 composants (Équerre, Marche, Trame isométrique, Plaque, Coupe), R1 à R22, table photo → emplacement, « Outils raw-skills » (O1, O2, O7, O9 retenus).
- `PLAN-SECTIONS.md` : sections par page, une forme exclusive par page (chantier en 3 temps, escalier, coupe d'immeuble, trois faces, cartouche de plan).
- Pages : accueil, `/metier/`, `/projets/`, `/maison/`, `/contact/`, 404 de marque. Données dans `src/data/site.ts`.
- R19 : `verifier-livraison.mjs` passe (og 1200×630 composé, favicon/ico/apple-touch, canonical, JSON-LD **GeneralContractor**, noindex, mention KYW unique, polices 39,6 Ko préchargées). R21 : 0 glyphe. Build : `scripts/q.sh novobel-raw-skills-build node scripts/build-site.mjs sites/novobel-raw-skills` passe.

## Décisions et hypothèses
- **Novobel n'est pas un restaurant** (entreprise de construction et rénovation). Maquette d'entreprise de rénovation ; carte → métier, histoire → maison, infos → contact. JSON-LD `GeneralContractor` (le vérificateur R19 attend ce type, pas `Restaurant`). À trancher par le porteur : garder ou écarter le slug.
- Faits hors `donnees.json` (seule exception) : intitulés des 4 services, « de l'étude à la remise des clés », transformations des 4 projets (avant → après), repris du site du client tel que cité dans `dossier.md`. Les noms des projets sont dans `donnees.json`.
- Non affichés : « 25 ans » et la date BCE 2019 (contradictoires, R14), horaires (inconnus), avis, prix (aucun), offres d'emploi (titres absents de `donnees.json`).
- Les 4 phrases de description des services (`site.ts`) sont des définitions du métier, pas des affirmations sur Novobel ; à relire en revue.
- Photos : 09 en héros accueil ; 10 et 11 écartées (filigrane), 07 et 13 écartées ; les photos de chantier (stock probable) restent en Équerre de taille moyenne.
- Numéro de téléphone en très grand une seule fois (cartouche de contact).

## Reste (phases 2 et 3)
- Phase 2 (mouvement, R10) : séquence d'entrée (Plaque + Marche tracée), révélation de la Marche au défilement, interaction signature (escalier des services qui monte), transition de page avec `view-transition-name` sur la Plaque ; survols à 2 propriétés sur tous les liens (pied compris).
- Phase 3 : QA navigateur et contrôle C (R3 premier écran 1440×900, R4 h1 ≥ 88 px — `clamp(5.5rem, 7.6vw, 7.5rem)` donne ~109 px à 1440 —, R5 naturalWidth, R17 héros mobile 390×844 : vérifier que la Plaque décalée `translateY(45%)` ne masque pas le CTA, R22 largeurs 390/768/1280), `CONTROLE.md`, relecture R20.
- Points à surveiller : cube CSS de la page maison (lisibilité des libellés dans les faces à 390 px), plan stylisé du contact (rue tournée à −30°), en-tête mobile sur deux lignes (`--entete-h: 7.25rem`), poids de `dist/` (11 Mo, nombreuses variantes AVIF/WebP : réduire les `widths` si besoin).
- Aucune QA navigateur faite dans cette phase (consigne).
