# REVISION-2 · entreprise-generale-v2-d07 « Maison en coupe » (24/12/2026)

Entrée : JURY-2.md (A_REVISER, note stricte 6,7). Preuves : mesures Playwright (scratchpad
`entreprise-generale-v2-d07r2/`, servi sur le port 6332), grep, controle-gabarit.
**controle-gabarit (qa/controle-revision.json) : 21 pages, 0 FAIL, 28 WARN** (page-pauvre 15, cliche-metier 9 pour des
faits présents au dossier, texte-petit-13 3, phrases-copiees-accueil 1). Un FAIL passager (chevauchement-texte /devis/ @1024,
« De vive voix » posé sur les boutons) venait de la règle `.devis > .pile` qui attrapait aussi l'aside. Corrigé.

| # | Niv. | Correction | État | Preuve / pourquoi |
|---|---|---|---|---|
| 1 | F0 | Étapes inventées sur /entreprise/ | fait | Bloc « Comment un chantier se déroule » retiré ; la méthode du dossier (Échange, Devis, Chantier) reste seule (accueil, /devis/). |
| 2 | F0 | FAQ des services inventée | fait | `data/questions.ts` ne lit plus que `donnees.faq` (devis gratuit, travaux, qui suit le chantier). |
| 3 | F0 | FAQ TVA réduite | fait | Retirée (champ aides vide). |
| 4, 12 | F2/F0 | « 1 vues terminées » | fait | Ligne « État sur les photos » supprimée (les légendes portent l'état) ; grep `vues terminées` dans dist : 0. |
| 5 | F2 | « EN COURS Grange rénovée » | fait | `legendeCourte` : une photo en cours dit « en cours de rénovation / d'aménagement » (accueil : « Grange en cours de rénovation »). |
| 6 | F2 | Accueil 1024×768 | fait | h1 sur deux lignes (101-198 px), dessin (333-736) à côté de la fiche (333-875). |
| 7 | F2 | Dalle illustrée par une piscine | fait | Couverture de garage-et-piscine : garage-piscine-07 (mur en blocs) ; carte d'accueil de la dalle idem. |
| 8 | F3 | « finis ou encore ouverts » | fait | Chapeau : « Chaque photo dit ce qu'elle montre : avant travaux, en cours ou terminé. » ; « chantier encore ouvert » supprimé avec la ligne d'état. |
| 9 | F3 | Légendes d'annexe répétitives, photos sombres | partiel | Cartes d'accueil reliées par photo ; vues d'annexe de /services/extensions/ non retriées. |
| 10 | F0 | Longère → grange | fait | Les cartes d'accueil renvoient à la fiche qui contient leur photo (`ficheDe`) ; la longère n'a pas de fiche : plus de lien « Chantier ». Carte Murs : transformation-02 (grange), liée à sa fiche. |
| 11 | F0 | Annexe brique → annexe bois | fait | Même règle : annexe-02 renvoie à « Annexe en brique foncée ». |
| 13 | F1 | Fiche sous le pli à 390 | fait | h1 réduit (34 px, 85-190) : titre de fiche à 767-793, début des travaux à 806 sur 844 ; défilement au toucher conservé. |
| 14 | F1 | Formulaire trop bas à 390 | fait | Premier champ à 825 px (avant ~2 100) ; « De vive voix » après l'envoi (1 579). À ≥ 900 : dessin puis contact à gauche, formulaire à droite. |
| 15 | F1 | Fiches en vignettes égales | fait | Fiche : grande photo 16:9 pleine largeur (1 344 × 756 à 1440), dessin réduit à un repère (240 px), galerie hiérarchisée (première vue sur deux colonnes, colonnes selon le nombre de vues), agrandissement au clic ou au clavier (`<dialog>`). |
| 16 | F1 | Fiches sans récit | partiel | « Le chantier, photo par photo » : sujets réels d'actifs.json, de l'avant travaux au terminé ; listes « Ce service comprend » et conseil commun retirés ; voisines par partie commune. Commune, année, demande du client : `null`, déjà demandées (a-demander-au-client.md §1, §18) ; rien inventé. page-pauvre reste WARN (125 à 210 mots). |
| 17 | F1 | Maison neuve sous « Rénovation » | fait | maison-brique-baie-cintree rangée sous Dalle (construction neuve et gros œuvre) ; Murs (rénovation et transformations) : la grange ; Toiture sans fiche principale : renvoi vers la grange au lieu d'inventer. |
| 18 | F1 | Dessin au tiers à 1440 | fait | Grille 7/5 : dessin 761 px de large (53 %), titre en deux lignes au-dessus, six boutons sur une ligne, fiche centrée à droite, photos 1:1 plus grandes ; épinglage maintenu (`est-epingle`). |
| 19 | F2 | 0 et 25 % identiques | fait | Seuils de palier [0,1 ; 0,3 ; 0,6 ; 0,75 ; 0,9] : 0 % toiture, 25 % murs, 50 % intérieur, 100 % annexe (image fixe du cahier tenue). |
| 20 | F2 | Deux noms par partie | fait | Un nom par partie = nom du service (« Rénovation et transformations », « Construction neuve et gros œuvre »…), le libellé court du dessin (Murs, Dalle…) reste sur les boutons et pastilles. |
| 21 | F2 | Dalle trop pâle | fait | `--a-dalle` #9fb0ba → #7895a8 (texte #1f2421, contraste ≈ 5:1). |
| 22 | F2 | Bouton vert | fait | « Décrire ces travaux » en `bouton--principal` (encre). |
| 23 | F2 | /entreprise/ sans temps fort | fait | Photos d'équipe en une grande + deux ; capacités et « Sur le papier » repliés (`<details>`). |
| 24 | F2 | Pas de visage | non fait | Aucun portrait au dossier ; déjà demandé (a-demander-au-client.md §4, §16). |
| 25 | F2 | Photos sombres | partiel | Exposition relevée à l'affichage (filtre) sur les fiches combles, grange, salle de bain ; des originaux mieux exposés restent à demander. |
| 26 | F2 | Réalisations à 1440 | fait | Sept filtres sur une ligne (pleine largeur sous la tête) ; rubrique à un chantier : titre en --t-xl et texte en --t-l. |
| 27 | F3 | « Services » non souligné | non fait | Lien vers `/#parties` géré par l'en-tête du socle : non modifié (garantie du socle). |
| 28 | F3 | Jour férié | non fait | Composant Horaires du socle, aucune donnée de jours fériés au dossier. |
| 29 | F3 | Carte de zone | non fait | Hors budget de la passe. |
| 30 | F3 | Trois formulations des étapes | fait | Une seule : `donnees.methode` (accueil et /devis/), bloc /entreprise/ retiré. |
| 31 | F3 | Photo orpheline | fait | Galerie : 2 et 4 vues sur deux colonnes, 3 vues en une grande + deux, 5 vues en une large + quatre. |

Mesures (1440×900 / 1024×768 / 390×844) : scrollWidth = largeur à chaque fois ; `vues terminées` absent des fiches.
