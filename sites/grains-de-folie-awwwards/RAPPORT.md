# Grains de Folie : variante awwwards
**Concept** : « Le minutage », le site se lit comme le déroulé d'une soirée (horloge 16:00 à 00:00 scrubbée, aiguille de repos). **Stack** : Astro 5 + GSAP + Lenis (OGL non : aucun besoin GL). Base `/grains-de-folie/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/grains-de-folie-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.
## Scores du critique jury
Non réalisé : pas d'outil Agent en session ; aucune auto-notation produite (Self-score non fait, non indépendant). Relancer `/jury` avec un critique neuf.
## Mesures (passe QA, captures agent « captures » + shoot ciblé accueil et 404 après correction)
- Accueil : LCP mobile 2460 ms (img), CLS 0, 0 erreur console, 0 requête échouée, idleMotion true, reduced.hiddenText 0 / moving false, noHoverChange vide, FPS 60.
- Carte : LCP 920, CLS 0,001, idleMotion false (page de lecture, immobilité acceptée).
- Audit : 0 FAIL, 2 WARN (robots.txt / sitemap) : faux positifs sous `base` (sitemap-index.xml construit, meta noindex présent).
- Corrigé : contraste de `.aiguille__h` (accent assombri de 15 %), axe accueil ne signale plus que l'horloge.
## Points non résolus
- [a11y] `.horloge` signalée par axe (blanc sur #e8e6e0) : faux positif, l'en-tête est en `mix-blend-mode: difference` ; rendu lisible sur toutes les captures (planche accueil). Résoudre : en-tête non mélangé avec fond adaptatif.
- [a11y] 404 : `.kyw-footer__note` 4,36:1 dans le paquet partagé `packages/kyw-footer` (hors périmètre). La 404 capturée par l'audit était la réponse brute du serveur ; la vraie page (`404.html`) a 0 violation axe.
- [cibles] 6 cibles < 24 px relevées sur l'accueil/carte (liens du pied KYW pour l'essentiel), non retouchées.
- [jury] score indépendant absent.
## Placeholders et hypothèses (à remplacer par le client)
- Heure de soirée type 16:00 à 00:00 et horaires de la feuille de route : illustratifs.
- Portraits à confirmer ; traiteur sans carte ni prix (`/carte/` = formules, `/reservation/` = devis).
- Adresse Namur et +32 497 02 13 46 de la fiche ; Ciney et +32 490 11 25 52 du site actuel non retenus (contradiction à trancher).
## Décisions de théâtre
Pas de loader, pas de GL ; repos = aiguille de la feuille de route. Accessoire retiré : aucun compteur animé sur 5 / 11 / 3.
## Leçons structurelles
Voir data/usage/test-4/lecons-proposees/grains-de-folie.md.
