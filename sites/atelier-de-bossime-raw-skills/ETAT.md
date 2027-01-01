# ETAT · atelier-de-bossime-raw-skills (fin de phase 1 sur 3, 01/01/2027)

## Fait
- Harnais : skills figées copiées dans `~/.claude/skills/` (website-art-direction, section-layout-systems, design-imagery-photography, website-operating-rules) ; socle D téléchargé : refero (89174b8), design.md (326ec86), web-typography (5702729). Emil Kowalski et Modern Web Guidance non téléchargés (phase 2 : mouvement).
- `DIRECTION.md` (audit, 3 directions sur objets réels, choix : les trois accents du E, 26-logo.png), `DESIGN.md` (jetons YAML, palette mesurée, 2 voix, 5 composants R1, table photo, R1-R22, Outils raw-skills), `PLAN-SECTIONS.md`.
- Contenu : `src/data.js`, tout depuis donnees.json (14 prix de la carte, horaires, contact, chiffres, distinctions, avis Mapstr, article L'Avenir).
- Pages statiques : accueil, carte, la-ferme, infos (« Venir »), 404 ; en-tête collant avec logo réel, pied restaurant complet, pied KYW (`@kyw/footer`, non surchargé), noindex, og 1200×630 composées (4), favicon svg/ico, apple-touch-icon, JSON-LD Restaurant sûr, polices auto-hébergées 55,7 Ko.
- Build OK : `scripts/q.sh atelier-de-bossime-raw-skills-build node scripts/build-site.mjs sites/atelier-de-bossime-raw-skills` → `dist/atelier-de-bossime/raw-skills/`.

## Reste
1. **R19 en échec (bloquant pour verifier-livraison.mjs)** : Astro émet les JPG originaux dans `_astro/` (15 fichiers, non référencés par le HTML), alors que `Photo.astro` passe par `<Image format="webp">` comme bayti. Piste : les ImageMetadata passées en props depuis les pages (bayti importe les photos dans le composant) ; essayer un registre de photos importé dans `Photo.astro` (clé = nom de fichier) au lieu de passer l'objet.
2. `npx @google/design.md lint` et `export` en variables CSS : à faire (les jetons de `global.css` ont été saisis à la main depuis le YAML).
3. Phase 2 : R10 (entrée, révélation des accents au défilement, interaction signature sur le compteur de Moments, view-transition sur h1/héros), survols contrôlés sur tous les liens, reduced-motion.
4. Phase 3 : contrôle C (captures 1440/390, mesures R3, R4, R5, R8, R17, R18, R22), `CONTROLE.md`, relecture R20.
5. Vérifier en capture : chevauchement h1/photo de la scène (R3), taille du h1 (92 px attendus), premier écran mobile 390×844 (CTA visible), débordement éventuel du numéro géant à 390 (`white-space: nowrap`, 2,5 rem).

## Décisions et hypothèses
- Horaires : seule l'heure d'ouverture (12 h, 19 h) est affichée ; l'heure de fin est marquée incertaine dans donnees.json. Pas d'horaires dans le JSON-LD.
- Omis (R14) : année de fondation (2010/2011), nombre de producteurs (40/70), années des distinctions, soirée NeZ ZeN (22/10/2026, passée à la date du build), note « 4,84/5 » du module E-net, groupes et PMR (dossier seulement).
- Avis : 2 extraits Mapstr retenus, coquilles corrigées (« inattendu », « maraîchers »).
- Portrait 18 non utilisé : identité du chef non prouvée. Aucune assiette nommée (pas de noms de plats dans donnees.json) ; alt d'après `photos/index.json`.
- Page « histoire » nommée `la-ferme/`, page infos `infos/` libellée « Venir ».
- Polices : Instrument Sans en un seul fichier variable (le téléchargement en 400 et 600 donnait deux copies identiques de 30 Ko).
