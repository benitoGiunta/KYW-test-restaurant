# Révision 1 · La Piste Mettet (diabolo-events, raw-skills)

F1 : 3/3 corrigés. F2 : 10/10 corrigés. Refusés : 0. Impossibles : 0. F3 : non traités (hors périmètre).
Build `pnpm build:site` exit 0, 5 pages. Vérification ciblée seulement, en reduced-motion : pas de QA complète.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | « à volonté » lié aux formules écurie, dès 4 pilotes (index.astro : meta, chapeau, grille ; règlement réécrit) | grep dist : les mentions de vente portent la condition ; la formule 95 € et la description de cuisine (JSON-LD) restent |
| F1-2 | corrigé | composant Entreprises.astro (30 à 75 personnes, hors jours d'ouverture, « Demander un devis ») sur accueil et Infos | lien et « De 30 à 75 » présents sur les 2 pages ; URL externe non appelée |
| F1-3 | corrigé | trois tours : nom d'écurie, commissaires et critères, podium chaque soir ; `reglement` ajouté à donnees.json avec source | capture 1440 Grand Prix |
| F2-1 | corrigé | ordre du client : P1 Podium, P2 Grand Prix, P3 Grande Tablée (data.js) | captures 1440 accueil et carte |
| F2-2 | corrigé | suppléments, allergènes, TVAC sous la carte ; `supplements` et `mentions` dans donnees.json | grep dist/carte |
| F2-3 | corrigé | `scroll-margin-top` retiré ; scroll-padding 134/146 ; sous 860 px les prix Chicane passent avant la photo | `carte/#virage-2` : haut de section = bas de la barre ; prix (bas) à 456 px sur 844 |
| F2-4 | corrigé | `view-transition-name: titre` et ses animations retirés (mouvement.css) | 0 occurrence dans dist ; transition non recapturée |
| F2-5 | corrigé | en-tête mobile sur une ligne, menu `<details>` (Entete.astro, global.css) ; barre des virages à 66 px | en-tête 66 px à 360, 390, 860 ; menu ouvert, 3 liens, navigation OK |
| F2-6 | corrigé | « LA TOUR » et titre « plan » retirés, légende « Schéma illustratif » | capture Infos 1440 |
| F2-7 | corrigé | `aggregateRating` supprimé (Base.astro) | 0 page dans dist |
| F2-8 | corrigé | chapeau réécrit, section société supprimée | grep dist : 0 « De Diabolo », « thème course » |
| F2-9 | corrigé | 4 images OG régénérées en Big Shoulders (`generer-og.mjs`) | planche relue ; marge titre-photo 119 px au minimum |
| F2-10 | corrigé | « À table. Prêts. Raclez. » en tête du chapeau d'accueil | captures 390 et 1440 ; CTA dans le premier écran (bas 722/844, 844/900) |

En plus : débordement de 1 px à 360 px sur l'accueil (flèche des Chicane) supprimé (`gap` sous 400 px).

Hypothèses : « 2 à 20 pilotes » conservé ; les ajouts à donnees.json sont additifs et transcrits de site-actuel/.
