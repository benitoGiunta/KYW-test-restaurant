# REVISION-2 · entreprise-generale-v2-d05 « Ton sur ton »

Verdict d'entrée : JURY-2.md (A_REVISER, note stricte 6,45). Build OK. `controle-gabarit` : **0 FAIL**, 28 WARN
(page-pauvre 14, phrases-copiees-accueil 8, cliche-metier 3, contraste 2, image-surdimensionnee 1) →
`qa/controle-revision.json`. Preuves : captures pleine page Playwright (mouvement réduit) dans le scratchpad
`entreprise-generale-v2-r2/` (accueil 1440 et 390, fiches annexe, combles, bâtiment en pierre, service extensions 1440,
construction neuve 768, entreprise, zone, devis, réalisations 1440), lues en planches.

| # | Niv. | Fait ? | Ce qui a changé · preuve |
|---|---|---|---|
| 1, 10 | F0 | fait | Reliquat `</section> )} </div>` supprimé dans `entreprise.astro`. Texte visible de toutes les pages de dist/ : 0 occurrence de « )} » (les seules restantes sont dans du JSON-LD et des scripts). |
| 11, 2 | F1 | fait | Le carrousel « une par écran » devient une rangée de cartes (trois au bureau, 82vw au téléphone), chacune sur sa teinte, photo en cadre 4/5 plein, mot de matière, titre, lien alignés à gauche ; flèches en tête de section, pas = une carte. La vue bois montre l'annexe entière (annexe-01), plus le détail de sous-face de la tuile Bois. |
| 12 | F1 | fait | « Ce que comprennent ces travaux » retiré des fiches ; restent « Ce qui a été fait » (texte du dossier), les travaux en liens vers les services et la matière. |
| 13 | F1 | fait (partiel) | Bloc « Eric Depasse sur le chantier » avant le formulaire (fond pierre) : fondateur, 25 ans de métier, présence quotidienne, équipe lue dans les données, lien vers /entreprise/, photo des ouvriers sur les fondations (garage-piscine-04). Le « devis gratuit » n'est pas ajouté : le cahier le réserve à la méthode (une fois par page, jamais en bouton). |
| 14, 4, 23 | F1/F2 | fait | Fiche : un seul bord gauche (tête, photo, galerie, texte). Photo de tête : pleine largeur à gauche si ≥ 1000 px d'origine, sinon en duo avec le titre (combles). Une galerie unique triée Avant / Pendant / Résultat, cadres égaux 4/3, colonnes = nombre de photos (4 → 2 × 2 ou 4 en ligne, 5 → première sur deux colonnes), largeur bornée à 1,5 × la plus petite photo : plus de vignettes inégales ni de trous. |
| 15, 3 | F1/F2 | fait | Sous 800 px, chaque bande = mot en tête, photo pleine largeur au ratio 16/10, titre dessous ; pierre cadrée à 50 % 62 % : les marches sont entières à 390 (capture). |
| 16 | F2 | non fait | Grille de l'index des réalisations inchangée (plafond de réponses atteint) ; à reprendre : colonnes selon le nombre de chantiers du groupe. |
| 17 | F2 | fait | Services : tête sur la teinte, puis chantiers liés, gros plan de la matière (neuf-04, transformation-06, annexe-08, transformation-05) en duo avec la note de matière et le conseil, et « Les autres travaux » sur crème (les pastilles de même teinte se voient) ; le pied garde la teinte. |
| 18 | F2 | fait | État d'une photo lu dans son sujet avant `phase` (`etatVue`) : transformation-01 « Avant travaux », transformation-03 « Grange rénovée » = résultat, sans « en cours » ; capture de la fiche. |
| 19 | F2 | fait | Légende avec titre de chantier = le titre seul (+ « en cours ») ; le sujet complet reste dans l'alt. |
| 20 | F2 | fait | « Avant de chiffrer » et la méthode retirés des pages services, « Une demande de devis utile » retiré de la zone et des fiches ; ils restent sur /devis/ (méthode aussi sur /entreprise/). |
| 21 | F2 | fait | Deux matières affichées quand les photos les montrent : Extensions « Brique et bois », Combles « Bois et plâtre » (teinte inchangée). |
| 22 | F2 | fait | « Préparer votre demande » séparé des horaires (marge + filet). |
| 24 | F2 | fait | Photo d'une colonne de duo : remplit sa colonne jusqu'à 1,6 × sa largeur d'origine (capture construction neuve à 768). |
| 25 | F2 | fait | « Du gros œuvre aux abords » : lignes photo / service / résumé / matière. |
| 26 | F2 | fait | Zone : schéma SVG sans échelle (Malonne, province de Namur, Hainaut à l'ouest, Brabant wallon au nord ; textes ≥ 12 px à 390, halo), dalles sans numéros. |
| 27 | F2 | fait | Entreprise : « L'équipe » en duo avec la photo des ouvriers au travail ; « L'entreprise en bref » (BCE, ONSS, capacités) déplacé en bas de page. |
| 28 | F3 | fait | Pastilles du devis en 2 × 2 ; échantillons de l'entreprise sur une rangée de cinq au bureau. |
| 7 | F3 | fait | « Pierre bleue » → « Pierre » (404, option du devis « Pierre : rénovation ou abords en pierre bleue ») ; 404 : lien « Blocs et béton » ajouté. |
| 30 | F3 | fait | Ligne « En photos » supprimée. |
| 5 | F3 | fait | Marge sous les titres des chantiers liés. |
| 31 | F3 | partiel | Fil d'Ariane réduit à Accueil / page courante sous 600 px ; le nom reste sur deux lignes à 390 (règle `nowrap` sans effet, structure de l'en-tête du socle non retouchée). |
| 6, 8, 9, 29 | F3 | non fait | Pli à 1440×900 (signature des tuiles), WARN restants, horaires du 24/12 (calcul correct si le 25 est férié : le jeudi soir, l'ouverture suivante est le lundi 28). |

Pièges : un `.sr-only` (position absolue) dans une carte d'une piste défilante sans ancêtre positionné fait déborder le
document (scrollWidth 3450 à 768, FAIL) : `position: relative` sur la piste et la carte.
