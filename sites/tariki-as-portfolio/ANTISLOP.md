# ANTISLOP, Tariki portfolio (R&D lot 2, 22/12/2026)

Skills : antislop 4.1.4 (cœur + ui, copywriting, human, layoutmobile), frontend-design (anthropics/skills main, 22/12/2026), avoid-ai-writing-fr 1.0.0. Mode : during (consigne de la session mère).
Design Read : site vitrine de grill levantin pour Namurois, langage sombre et cinématographique piloté par la température du feu, dial ENERGY 3 / RHYTHM 3 / MOTION 2.

## Changements
- Fin de parcours « cendre » (`#dddcda` / `#cfccc8`) au lieu de la crème `#f2e8d8` (cliché crème + serif + cuivre ; signal Impeccable cream-palette).
- Bouton plein sur fond clair : encre `#f7efe4` déclarée aussi dans l'état statique (2,6:1 → 6,2:1).
- Lueurs retirées : ombre orange du rideau supprimée ; pulsation de la pastille limitée à deux battements (R-39).
- Marquee infini des pays remplacé par une ligne fixe (R-39, mouvement > 5 s sans pause).
- `<img>` sans `src` (vignette jamais utilisée, aucun plat n'a de photo) retirée.
- Libellés : capitales espacées retirées (`.t-xs`, `.tag`, thermomètre, plan) ; chapeaux redondants retirés (Manifeste, Dressage, Le chemin, Le récit) ; « 0x » retirés des listes de plats (pas une séquence ; gardés sur les 4 couches du dressage, qui en sont une) ; flèches décoratives des liens retirées.
- Interligne du manifeste 1,15 → 1,3 ; « °C » du thermomètre 9,6 px → 12 px.
- Textes (avoid-ai-writing-fr) : manifeste sans mot accentué ni chute ; « nouveau chapitre », « né de cette gratitude », « volontairement courte » (4 fois) réduits ; valeurs en prose au lieu de « A · B · C » ; 404 sans fausse promesse (« la cuisine est toujours ouverte » contredit le dimanche) ; CTA « Suivre le feu » → « Voir la cuisson du tawook » ; formule « Le début du voyage » marquée à confirmer (R-38).
Textes réécrits : 10.

## Delivery Gate
### Bloc 1 (Hard Gate)
- R-02 PASS : 0 tiret cadratin dans le texte visible (grep du HTML construit sans script ni style).
- R-03 PASS : 390 × 844, `scrollWidth − innerWidth = 0` en haut et en bas ; barre basse mobile 44 px.
- R-17 / R-36 / R-38 PASS : aucun chiffre hors données client (prix, horaires) ; températures du dessin marquées indicatives ; formule non confirmée signalée.
- R-18 / R-28 PASS : aucun avis, aucune FAQ.
- R-23 PASS : visuels du client ; dessin du plat marqué illustratif.
- R-24 / R-26 PASS : nav = 3 pages existantes ; ancres `#cuisson`, filtres Midi/Soir fonctionnels (aria-pressed), lien de réservation externe réel.
- R-25 PASS : contrastes recalculés (accent `#7a5010` sur cendre 5,1:1, muet 6,1:1, encre sur accent 6,2:1) ; Impeccable : 0 low-contrast.
- R-27 PASS (sans objet pour les données ; formulaire de réservation avec message d'erreur et statut `aria-live`).
- R-32 PASS : skip link, `:focus-visible` sur boutons de cuisson et liens.
- R-33 PASS : modifications dans les sources.
- R-34 PASS : pas de bascule de thème.
- R-35 PASS : build OK, 5 pages ; captures 1440 et 390 sans erreur console ; clic vérifié par lecture du code : Réserver → /reservation/, ancre cuisson → #cuisson, filtres → masquent les rubriques.
- R-37 PASS : DESIGN.md écrit depuis la direction existante.
- R-39 PASS : plus de mouvement perpétuel ; `prefers-reduced-motion` coupe le moteur (classe `motion`).
- R-40 PASS : hero `<img>` `fetchpriority="high"` non lazy, dimensions partout ; performances non mesurées.
### Bloc 2 (Purpose-Gate)
- R-01 PASS : dégradé de température = récit du lieu. R-12/R-13 PASS : plus de lueur colorée. R-06 PASS : Melodrama + Literata justifiés (empattement du logo). R-08 PASS : flèches retirées. R-14 PASS : deux formules réelles. R-19 PASS : scrub de température et scène cuisson, raison écrite (DESIGN.md).
### Bloc 3 (Liveliness)
- Dials déclarés ; un point focal par écran (nom, plat, carte) ; accent doré unique ; motif : thermomètre et descente de température. PASS.
### Bloc 4 (Craft)
- R-05 PASS (pas de gabarit hero + 3 cartes), R-15 PASS, R-16 PASS, R-20 PASS, R-29 PASS (nuit, doré, cuivre + braise réservée), R-31 PASS (raisons dans DESIGN.md).

**Verdict : PASS.**
Reste Impeccable : 3 × cramped-padding sur `thermo__regle` (réglette de 1 px, faux positif).
