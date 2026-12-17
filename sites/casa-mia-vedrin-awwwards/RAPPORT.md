# Casa Mia, variante awwwards : rapport (phase 1)
## Données douteuses ou à confirmer
- Carte relevée en octobre 2023 (la-carte.be) : prix et plats à confirmer ; le site l'annonce.
- E-mail `famigliadellaquila@dellaquila.be` : adresse de la société (fiche la-carte.be), à confirmer avant publication.
- Réservation : aucun outil en ligne ; le dossier suppose le téléphone sans le confirmer. Le site propose le numéro, un e-mail et un plan, sans décrire de procédure.
- « Four à bois » : repris du positionnement de donnees.json ; le dossier note « à confirmer pour le type de chauffe ».
- « Plus de douze ans » : citation de la-carte.be, année d'ouverture inconnue.
- Décompte : donnees.json compte 43 pizzas, le dossier 41 ; le site annonce « plus de 40 pizzas » calculé depuis les données.
## Fictif / placeholder
- Aucun plat, avis, équipe, distinction inventés ; aucun `placeholder: true`. Baseline « Pizzeria familiale à Vedrin » rédigée d'après le dossier.
- Aucune photo libre ajoutée : les photos du client suffisent en vignettes ; le vichy comble le reste.
## Photos
- Toutes du client (« Photos : Casa Mia »), en basse définition (287 à 800 px) : affichées petites, jamais agrandies. À remplacer par un shooting pour la version finale.

# Casa Mia : variante awwwards, QA (phase 3)
**Concept** : la nappe à carreaux vichy dressée sur un fond sombre de salle. **Stack** : Astro 5 + GSAP + Lenis, sans OGL (aucun besoin de WebGL). Base `/casa-mia-vedrin/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/casa-mia-vedrin-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.
## Score
Self-score, non indépendant : aucun outil Agent disponible, pas de critique neuf. Auto-estimation prudente : Design 8, Usability 8, Creativity 8, Content 7,5 (photos client basse définition, peu de texte), développeur 8 à 9. Estimation jury non calculée (pas de critique indépendant). `/jury <url>` re-note avec un critique neuf.
## Mesures (captures de cette passe, 5 pages)
- Console et requêtes en échec : 0 partout. Débordement horizontal : aucun. Axe sérieux ou critique : 0 (accueil, carte, histoire, réservation, 404.html). `reduced.hiddenText` 0, `moving` false.
- LCP mobile bridé : accueil 1364 ms, carte 1140, histoire 976, réservation 1036, 404 964 ; CLS mobile 0 à 0,012 (< 0,05) ; loaderMs null (pas de loader) ; settledMs 2,2 à 2,7 s ; FPS desktop 60, mobile 60.
- idleMotion true sur toutes les pages. noHoverChange et colorOnly vides. noVisibleFocus vide.
- Audit : 0 FAIL, 1 WARN (« no sitemap », faux positif sous base : `sitemap-index.xml` présent dans dist). Poids : page la plus lourde 439 Ko, JS 61 Ko gz, polices 88 Ko (pas de ttf), images 280 Ko.
- OG recomposée depuis l'accueil réel (nom, baseline, plat, salle), lisible.
## Corrigé
- Cibles tactiles : liens `.lien` (téléphone dans la note de la carte et le pied) à 17 à 20 px de haut, passés à 24 px minimum (inline-block, marge compensée). Vérifié : smallTargets vides sur histoire, réservation, 404 ; accueil revérifié par le shoot final (smallTargets vide, 0 axe, 0 erreur) ; carte non rechargée, même classe corrigée.
- OG provisoire remplacée par la vraie composition.
## Faux positifs écartés (leçons communes)
- 404 du shoot `--crawl` : réponse brute de serve.mjs (contraste du pied, noHoverChange, idleMotion false). Capture de `404.html` directement : 0 axe, hover et repos OK.
- `keyboard.stuck` true sur la réservation : formulaire avec champ date et radios.
- `skipLinkFirst` false : lu dans keyboard.stops.
## Points non résolus
- [Content] photos du client en 287 à 800 px : affichées petites, un shooting relèverait Design et Content.
- [Content] contrastes « à revoir » axe (19 accueil, 12 carte) non tranchés un à un ; texte clair sur fond sombre et nappe, à relire avec un critique neuf.
- [Responsive] mobile réservation : le libellé « ADRESSE » colle à la note au-dessus (écart faible) ; à aérer.
- Pas de seconde passe avec critique neuf (outil absent).
## Placeholders et hypothèses (à remplacer par le client)
- Aucun `placeholder: true`. À confirmer : carte d'octobre 2023 (prix), e-mail de la société, « four à bois », « plus de douze ans », 43 contre 41 pizzas, absence de module de réservation.
- Photos : toutes du client, basse définition.
## Décisions de théâtre
Pas de loader (LCP 1,4 s, rien à masquer), pas de WebGL, repos par glissement des carreaux (1 px/s). Accessoire retiré : non fait (aucun effet décoratif superflu identifié sans critique neuf).
## Leçons structurelles
Voir data/usage/test-4/lecons-proposees/casa-mia-vedrin.md.
