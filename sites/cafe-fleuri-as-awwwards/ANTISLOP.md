# ANTISLOP : Café Fleuri, awwwards « Le trop-plein » (copie R&D)

antislop actif : during (consigne de session, R&D anti-slop lot 2). Skills : antislop 4.1.4 (core, ui, copywriting, human, layoutmobile), frontend-design, avoid-ai-writing-fr 1.0.0.
Design Read : site de café-brunch pour public local et touristes, langage typographique « trop-plein », dial ENERGY 3 / RHYTHM 3 / MOTION 3 (`DESIGN.md`).

## Changements
1. « Mixte » bicolore refait sans `background-clip: text` (copie superposée coupée à 50 %, `content: attr(data-texte) / ''`) : rendu identique, 8 signalements Impeccable `gradient-text` levés.
2. Fond `#f6e4e1` (lu comme crème) poussé vers le rose framboise `#f9dce3` ; contrastes recalculés (`contrast-check.py`).
3. Plaque 404 : capitales espacées retirées.
4. Bande de mots en boucle : bouton « Arrêter le mouvement » (aria-pressed) ; dérive des assiettes limitée à 5 s après un geste et stoppée par le même bouton.
5. Réécriture (7 textes) : « cocooning » (2), « Une place à table ? », « Un appel, un message… », « Trois brunchs, une seule assiette de différence », « Les mêmes mots que sur la carte : maison ».

## Delivery Gate (rapport complet)
### Bloc 1, Hard Gate
- R-02 PASS : aucun tiret cadratin rendu.
- R-03 PASS : 390/1440 px sans débordement ; « Appeler » 81×44, « Menu » 70×44, bouton pause 44 px.
- R-17 PASS : 4,2/5 (Google, 223 avis) sourcé ; tarifs « relevés dans un guide, anciens ».
- R-18 PASS : pas de témoignage.
- R-23 PASS : aucune photo, composition en typographie et aplats.
- R-24 PASS : 89 liens internes, 0 cassé.
- R-25 PASS : sur `#f9dce3` : encre 13,7:1, atténué 6,2:1, framboise 4,9:1, aneth 7,1:1.
- R-26 PASS : menu téléphone (dialog, Échap), tel:, plan, bouton pause testé (Playwright : la bande bouge, clic, `aria-pressed=true`, bande figée).
- R-27 PASS (sans objet) : pas de vue de données.
- R-28 PASS : pas de FAQ.
- R-32 PASS : focus accent visible, skip link, piège de focus du menu.
- R-33 PASS : sources modifiées directement.
- R-34 PASS (sans objet) : pas de bascule de thème.
- R-35 PASS : build OK, 0 erreur console, 0 débordement, pied KYW, noindex, mention ; pause cliquée ; autres liens vérifiés par lecture du HTML.
- R-36 / R-38 PASS : faits inchangés ; « cocooning » rendu comme citation des avis.
- R-37 PASS : `DESIGN.md`.
- R-39 PASS : 0 contrôle sans pointeur ; mouvement > 5 s doté d'un contrôle d'arrêt ; réduit = rien ne bouge.
- R-40 PASS : pas d'image ; polices préchargées ; Web Vitals non mesurés.
### Bloc 2, Purpose-Gate
- R-01 PASS : un seul effet bicolore, pour dire « mixte » (salé + sucré).
- R-04 PASS : pas d'icônes génériques. R-06 PASS : plus de capitales espacées ; Gambarino justifiée (concept).
- R-07 PASS : la seule ligne est la « rue », signature du concept. R-08 PASS : pas de flèches décoratives.
- R-09, R-10, R-12, R-13 PASS : pastille « Mardi » = information réelle ; pas de verre, d'ombres ni de glow.
- R-14 PASS : index de lignes, pas de cartes. R-19 PASS : mouvement = débordement (MOTION 3), boucle contrôlable. R-22 PASS.
### Bloc 3, Vivacité
- PASS : dials déclarés et tenus, point focal (« Fleuri » qui franchit la rue), accent framboise, motif de la rue, Design Read déclaré.
### Bloc 4, Craft et verrous
- C-1 à C-5 PASS. R-05 PASS. R-11 PASS (rayon 0, cercles pour les assiettes). R-15 PASS (« Réserver une table », « Appeler le café », « Ouvrir le plan »). R-16, R-20, R-21, R-29, R-30, R-31 PASS.

## Résiduel assumé
- Impeccable `tight-leading` (index, interligne 0,90) : titre display Gambarino de 9 à 17 rem, l'interligne serré fait partie du concept (« Café » / « Fleuri » qui se chevauchent). Justification écrite, non corrigé.

**Verdict : PASS**
