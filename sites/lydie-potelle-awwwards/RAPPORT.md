# Lydie Potelle : variante awwwards

**Concept** : « Le trait », les deux verticales et la panse du monogramme LP organisent les pages. **Stack** : Astro 5, GSAP, Lenis, sans OGL (aucune image à déformer). Base `/lydie-potelle/awwwards/`.
**Lancer** : `scripts/q.sh lydie-potelle-awwwards-build pnpm build:site sites/lydie-potelle-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs dist --port 6006`.

## Scores du jury
Non notés : la skill `jury` n'a pas été lancée dans cette passe (budget de sobriété, pas de critique indépendant disponible). Aucun score n'est avancé. Le regard indépendant revient au relecteur.

## QA (phase 3)
Corrigé :
- Adresse absente du premier écran sur plusieurs pages (360, 844x390, 900 à 1100) : ajoutée dans l'en-tête (« Rue Galliot 15, Namur »), ligne redondante retirée du hero, image OG refaite.
- Bande d'appel : chapô collé au titre, marge ajoutée.

Vérifié :
- Contrôle métier : 0 ALERTE. Grep du § 9 : intitulés de diplômes, expertises médicales et encodages d'URL seulement.
- Premier écran à 320x640, 360x740, 844x390, 900, 1000 et 1100 sur 6 pages : téléphone, adresse, aucun débordement, aucun texte sous 17 px (p, li, a, label, dd, dt, button, small).
- Tab et Maj+Tab depuis le pied à 390, 900 et 1440 sur 6 pages : 0 écart.
- Formulaire sans JavaScript : bouton désactivé, rien ne part.
- Captures 1440 et 390 de Cabinet, Rendez-vous, Mentions et 404 (avant la retouche d'en-tête).
- Audit final : 0 FAIL, 2 WARN (robots.txt et sitemap non vus sous la base ; `sitemap-index.xml` existe, meta noindex partout).

## Mesures (shoot de l'agent captures, avant la retouche d'en-tête ; accueil, Matières, 404)
LCP mobile 928, 1628, 824 ms ; CLS au plus 0,013 ; FPS 60 ; axe sérieux 0 ; aucun loader ; `settledMs` 2,2 à 2,4 s ; `noHoverChange` vide ; cibles trop petites : aucune ; mouvement réduit : 0 texte caché, rien ne bouge.
- `idleMotion` = false : voulu, un seul retracé après 6 s (DESIGN.md).
- `colorOnly` : liens téléphone et « Circulation routière », à relire par le relecteur.
- Cibles : le résumé `shoot` signalait 1 petite cible sur l'URL inconnue servie par la 404, non reproduite dans `report.json`.

## Points non résolus et hypothèses (à valider par le cabinet)
- Statut vis-à-vis de Derenne & Associés non repris.
- « Au barreau de Namur depuis 2020 » vient de la page équipe de Derenne & Associés.
- Aide juridique : reprise de l'annuaire ; le site du cabinet n'en parle pas.
- Paragraphe vie privée rédigé d'après le fonctionnement du site : aucune politique publiée.
- Numéro de TVA tiré de la BCE.
- Honoraires, horaires, accès et PMR, assureur : non publiés, donc absents.
- Auteur des photos inconnu : aucun crédit.

## Placeholders
Aucun. Seule la mention du pied KYW est illustrative.

## Décisions de théâtre
Pas de loader (personne pressée), pas de GL, repos borné à un seul retracé. Aucun accessoire retiré dans cette passe.

## Leçons structurelles
Aucune.
