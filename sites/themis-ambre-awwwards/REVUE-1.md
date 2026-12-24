# Revue awwwards · Themisambre · passe 1 (24/12/2026)

Verdict : A_CORRIGER

Idée du site, lue sans DESIGN.md : deux rives du droit (traditionnel, tourné vers l'avenir) confluent comme des cours d'eau vers l'adresse namuroise du cabinet.

Déontologie : aucun F0 relevé. Le grep du § 9 sort trois occurrences sur `honoraires/`, toutes légitimes (« expert-conseil », « succès » de l'honoraire de résultat publié à l'art. 4.9, « 21 % »). Formulaire avec mise en garde, page Mentions présente (BCE, barreau, RC), mention KYW, logo et `noindex` présents. Aucun fait inventé trouvé.

Scores /10
- design : 7. Typographie et palette sobres et tenues (planches bureau) ; signature non jointe sur grand écran (F1-1), filet d'en-tête parasite.
- usabilité : 6,5. Appel et formulaire simples, 0 débordement à 320, 390 et 1440 ; pas de téléphone dans l'en-tête mobile.
- créativité : 6. La métaphore du confluent est propre au cabinet (sa propre phrase) mais ne se referme pas sur bureau.
- contenu : 6,5. Factuel et sourcé ; lien source mort, pénal absent de l'accueil, phrases qui commentent la recherche.
- technique : 8. 0 erreur console, liens internes en 200, LCP mobile 812 ms, CLS 0 ; axe : une seule violation modérée.

## Findings

### F1 (majeurs)

1. **La signature « confluent » ne conflue pas sur bureau.** `src/styles/motion.css:18-19`, `src/components/Lit.astro`.
   - Preuve : à 1440 px, les six brins s'arrêtent avant le lit central, avec un trou visible de chaque côté (planche accueil `d-02-scroll.png` ; capture ciblée en mouvement réduit, donc état final). Avec `stroke-dasharray: none` injecté, ils se rejoignent. À 390 px, ils se rejoignent.
   - Cause probable : `stroke-dasharray` + `pathLength="1"` + `vector-effect: non-scaling-stroke` quand le SVG est agrandi (échelle X 1,35).
   - Correction : retirer le dasharray une fois le tracé terminé, ou retirer `vector-effect` et compenser l'épaisseur. Vérifier aussi le pied et les tirets `.flux` à 1024, 1440, 1920 et 390.
2. **Lien « source : avocats.be » mort.** `src/data/site.ts:52`, `src/pages/matieres.astro:30`.
   - Preuve : `https://avocats.be/fr/la-médiation` renvoie 404 (curl et WebFetch ; la racine renvoie 200).
   - La phrase visée est une citation que le site du cabinet attribue à avocats.be. Elle est reprise sans guillemets et ne dit rien du médiateur, tiers neutre qui définit la médiation.
   - Correction : retirer la parenthèse « source » et le lien. Retirer la phrase, ou la réécrire exactement en droit belge (concertation confidentielle avec le concours d'un tiers indépendant, neutre et impartial, C. jud. art. 1723/1 ; à vérifier avant d'écrire). La corriger aussi sur l'accueil.
3. **L'accueil ne dit jamais que le cabinet fait du droit pénal.** `src/pages/index.astro` (hero et rives), `src/data/site.ts` (`rive: 'autres'`).
   - Preuve : chapeau, deux rives, meta description et og se limitent à civil, entreprises, famille, intellectuel, étrangers. `matieres/` liste pourtant « Droit pénal », « Défense pénale » et « Roulage ». Le texte du cabinet dit « droit traditionnel, **comme** le droit civil… » : la liste n'est pas exhaustive.
   - Correction : ajouter Pénal (brin ou ligne « et aussi : droit pénal, médiation » avec lien `#penal`) et le citer dans la meta description. Au passage, alléger le chapeau (« le droit civil, des entreprises et de la famille rejoint… » se lit mal).

### F2 (mineurs)

4. **Le texte commente ses sources au lieu de parler au visiteur.**
   - Extraits : « Le cabinet cite le droit des étrangers parmi ses disciplines, aux côtés du droit intellectuel. » (`site.ts:45`) ; « Situations aussi citées par le cabinet » (`matieres.astro:38`) ; « Le cabinet publie sa méthode de calcul » (`index.astro`).
   - Correction : « Droit des étrangers » avec le titre seul ; « Autres situations » ; « Un taux horaire, des frais détaillés, un devis écrit sur demande. »
5. **Pas de téléphone au premier écran mobile des pages intérieures.** `src/styles/base.css:37` masque `.head__tel` sous 60rem, et l'en-tête ne suit pas le défilement.
   - Preuve : planche 390 px, `cabinet`, `honoraires`, `mentions` : seul « Menu » est visible ; l'appel est à 2 000 à 4 000 px plus bas.
   - Correction : un lien « Appeler » de 44 px à côté de « Menu » (déontologie § 8, parcours 1).
6. **Photo de salle d'audience juste après la médiation.** `src/pages/index.astro:52`.
   - Preuve : « sans passer devant un juge… dans une salle dédiée » est suivi d'un tribunal plein écran (`d-04-scroll.png`, `m-03-scroll.png`). On peut la prendre pour la salle de médiation ; la salle n'est pas identifiée au dossier ; `aria-label="Au tribunal"`.
   - Correction : retirer la photo ou la déplacer loin de la médiation (composition typographique ou façade).
7. **Le filet de courant de l'en-tête ressemble à un onglet actif mal placé.** `src/styles/motion.css:30`, `src/motion/confluent.ts`.
   - Preuve : barre rouge de 12rem sous le vide entre le nom et « Matières » (`d-01-hero.png`, mentions 1440), en concurrence avec le soulignement de la page active ; à 390 px, elle reste sous « Menu ».
   - Correction : le supprimer, ou en faire un filet fin, pâle, sans confusion possible avec la navigation.
8. **« 125 € » en très grand, alors que c'est la base de septembre 2018.** `src/pages/honoraires.astro`.
   - Preuve : le chiffre est l'élément le plus visible de la page (capture honoraires 1440 et 390) ; le taux réellement appliqué est indexé et n'est pas publié. La mention « avant indexation » est en petit.
   - Correction : ramener le montant dans le texte, avec « base de septembre 2018, indexée chaque année ». Déontologie § 2.7 : ne pas en faire un tarif isolé.
9. **Les deux avocats sont collés dans « Vos interlocuteurs ».** `src/pages/index.astro`, `ul.net` (`base.css:20`).
   - Preuve : `d-05-scroll.png`, `m-04-scroll.png` : la fonction de Me Sohet touche le nom de Me Canvat, on lit mal à qui elle se rapporte.
   - Correction : ajouter un espacement d'au moins 1,5rem entre les `li`.

### F3 (finitions)

10. `honoraires.astro:52` : « L'aide juridique expliquée sur avocats.be » mène à l'accueil d'avocats.be. Pointer vers la page de l'aide juridique (URL à vérifier en 200) ou renommer le lien.
11. Photos : le portrait de Me Sohet (404 x 476 px) est agrandi sur mobile à haute densité ; celui de Mme Metzler est très contrasté et pauvre. Le crédit « Photos : Themisambre » (`Base.astro:99`) n'est pas prouvé (portrait de type presse, salle non identifiée) : droits à confirmer par le porteur.
12. axe : `landmark-no-duplicate-contentinfo` sur les 7 pages (pied du site + pied KYW). Passer le pied du site en `div`, puis revérifier `region`.
13. Mentions : « Droit belge ; tribunaux de Liège, division Namur. » n'a pas de sujet. Écrire « Litiges relatifs aux services du cabinet : droit belge, … ».
14. `matieres/` : les étiquettes à filet rouge répètent mot pour mot le paragraphe au-dessus (droit civil, famille, droits intellectuels). En garder un seul des deux.

## Vérifié sans défaut

- Lien d'évitement en premier arrêt Tab (le `skipLinkFirst: false` du QA est un faux positif) ; menu mobile : Échap ferme et rend le focus.
- Ancres `#famille` et `#penal` correctes ; formulaire vide bloqué ; 0 débordement à 320 px.
- Mouvement réduit : contenu entier, pas de courant. Pied : tracé complet en fin de défilement.
- La violation de contraste du QA sur la « 404 » ne se reproduit pas sur `404.html`.

## Ce qui est bien (à ne pas casser)

1. Page Honoraires : barème complet et fidèle aux conditions générales, hors TVA partout, lisible à 390 px.
2. Aucun argument interdit repris du site actuel (« experts », « 35 ans », devise, Thémis).
3. « 081 73 15 15 » et les deux actions au hero et en pied, sans loader, texte clair et vouvoiement.

## Notes au porteur (hors site)

Inscription de Me Sohet au registre des médiateurs agréés non vérifiée ; lien entre l'entrée KYN « Blanquart » et le cabinet non établi (dossier).

## Méthode

Planches QA accueil et matières ; captures ciblées des 7 pages à 1440 et 390 px, mesures à 320 px (`.logs/themis-ambre-awwwards-revue1-mesure.log`). Build non relancé : repris de QA-revue1 (exit 0 ; aucun fichier de `src/` n'est plus récent que `dist/`).
