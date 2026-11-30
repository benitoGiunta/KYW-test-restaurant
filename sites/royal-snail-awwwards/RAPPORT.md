# The Royal Snail : variante awwwards
**Concept** : le hublot de la piscine, chaque photo s'ouvre en iris comme un regard sur la maison. **Stack** : Astro 5 + GSAP + Lenis, sans OGL (aucun effet ne l'exige). Base `/royal-snail/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/royal-snail-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.

## Scores du critique jury
Self-score, non indépendant : pas d'outil Agent en session, aucun critique neuf lancé. Aucune note chiffrée donnée ; le superviseur doit lancer le critique jury sur `.shots/` et `.shots/audit.txt`.

## Mesures (passe finale, captures ciblées par page après corrections)
- Audit : 0 FAIL, 1 WARN (pas de sitemap à l'URL de QA ; `sitemap-index.xml` présent dans dist et lié). Page la plus lourde ~642 Ko, JS 61 Ko gz, images 525 Ko, polices 45 Ko.
- Accueil : LCP mobile 1084 ms, CLS 0, loaderMs null (pas de loader), scroll 60 fps desktop et mobile, idleMotion true, 0 erreur, 0 requête échouée, pas de débordement, axe 0 violation, noHoverChange et smallTargets vides, reduced : hiddenText 0, moving false.
- Carte : LCP mobile 1004 ms, CLS 0, 0 échec. Réservation : LCP 968 ms, 0 échec. 404 (`404.html`) : LCP 988 ms, 0 échec.

## Corrigé en phase 3
- Méta descriptions d'accueil et d'histoire de 179 à 135 et 141 caractères (WARN audit).
- Cibles tactiles de 19 px (liens du pied, « Ouvrir le plan », « Réserver en ligne », e-mail) portées à 44 px.
- Survol : logo, téléphone du pied et téléphone de la page réservation sans retour visuel, soulignement accent ajouté ; soulignement du menu passé à 2 px.
- Erreurs de /carte/ dans QA-build (404 de `kyw-signature-720.webp` et du script Base) : dues à un rebuild pendant la capture, 0 échec au re-shoot. Contraste 4,36:1 de la « 404 » : réponse brute de serve.mjs ; `404.html` : 0 violation.

## Points non résolus
- [Anim] accueil `desktop.settledMs` = null : la dérive des hublots ne s'arrête jamais (repos écrit en DESIGN.md point 36). À valider par la revue.
- [Usability] `hover.colorOnly` sur « Ouvrir le plan » et le téléphone du pied (soulignement 1 à 2 px et couleur) : jugé suffisant, à confirmer à l'œil.
- [Process] Pas de critique jury indépendant ; une seule passe de corrections.

## Placeholders et hypothèses (à remplacer par le client)
- Aucun contenu fictif (`placeholder: false` partout). Dimanche « fermé (à confirmer) » ; n° 22 affiché sur le site client contre n° 23 retenu ; horaires issus d'annuaires ; aucune photo de plat (photos client seules).

## Décisions de théâtre
Pas de loader, pas de GL, repos = dérive de la vue et reflet. Accessoire retiré : aucun (faute de critique).

## Leçons structurelles
Voir data/usage/test-3/lecons-proposees/royal-snail.md.
