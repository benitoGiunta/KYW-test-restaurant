# REVISION-2 · consultants-gestion-d01 (25/12/2026)

Entrée : JURY-2.md (verdict A_REVISER calculé, note stricte 6,75). Preuves : scripts Playwright
`<scratchpad>/consultants-gestion-rev2/` (`preuves.mjs` : 1440 / 1024 / 390, mouvement normal et réduit ; `large.mjs`,
`cab.mjs`), journaux `.logs/consultants-gestion-rev2-*.log`. Build : `scripts/build-site.mjs gabarits/consultants-gestion-d01`.
Contrôle final : `controle-gabarit` **0 FAIL** (`qa/controle-revision.json`, recopié dans `controle.json`).

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F0 | f° 01 « établi hors du cabinet » | **fait** : rubrique « Classement FUSACQ 2025 » (était « Classement extérieur ») ; phrase « 23 : les transactions comptées pour le classement FUSACQ 2025. 28 : les opérations que le cabinet publie lui-même… » ; la note « Chiffre déclaré par le cabinet » reste | `/hors du cabinet|datées/` absent de l'accueil à 3 largeurs |
| 2 | F1 | « 23 » plus grand que le h1 | **fait** : `calc(var(--t-xxl) * 0.9)` | plus grand texte de main = h1 : 56/56 (1440), 45,7 (1024), 34 (390) |
| 3, 6, 12, 14 | F1/F2/F3 | Colonne et mentions d'année | **fait** : colonne, cellule, carte mobile, fiche dépliée, méta des cas et « datées de » retirées (consigne du cahier ; les 28 lignes portaient toutes 2026, année de publication) | `/année|2026/` absent de main à 3 largeurs ; plus d'en-tête « anné/e » |
| 4, 10 | F1/F2 | /cabinet à 1024, parcours écrasé | **fait** : sous 1200 px, folio sur une colonne et équipe en fiches (portrait 96 px, nom, rôle ; parcours pleine largeur dessous) | colonne parcours la plus étroite : 691 px (1024), 358 px (390), 416 px (1440, tableau) ; hauteur 3993 px à 1024 |
| 5, 20 | F2 | « en appui » | **fait** : libellé non cliquable « pas de ligne à part » (transmission familiale) ou « conseil, sans ligne propre » | `en appui` absent du tableau |
| 7 | F3 | /etudes-de-cas sans premier cas ouvert | **fait** : premier cas `open` (ligne surlignée par `.cas[open]`) | 1 `details[open]` à 3 largeurs |
| 8, 19 | F3/F2 | « Votre dossier » assemblé, bouton à trous | **fait** : « Le plus souvent, cette mission accompagne une transaction suivie par le cabinet : cession, acquisition ou levée de fonds. » (transactions trouvées par les renvois ci-dessous) ; bouton « Décrire votre besoin » | bouton 44 px de haut (une ligne) à 390 |
| 9 | F3 | Fiches sous 300 mots | **non fait par remplissage** : évaluation et montage repassent au-dessus de 300 grâce aux renvois (donnée réelle) ; reporting 280, transmission familiale 254 restent en WARN (aucune donnée de plus au dossier) | controle-revision.json |
| 11 | F1 | Même bloc de compteurs sur cinq fiches | **fait** : bloc retiré ; remplacé par « Dans les autres missions du cabinet » : les étapes publiées (déroulé ou résumé) des autres expertises qui nomment ce travail (évaluation 4, montage 3, conseil stratégique 3, reporting 1 ; transmission familiale : aucune, bloc absent) | `.registre-types` = 0 ; nombre de renvois mesuré |
| 13 | F1 | Questions hors sujet | **fait** : reporting, montage, conseil stratégique gardent seulement « Que se passe-t-il au premier entretien ? » ; évaluation : valeur + premier entretien | `/préparer une vente|commence une reprise/` absent de reporting et montage |
| 15 | F2 | Filtres en escalier à 390 | **fait** : grille régulière à deux colonnes sous 600 px (6 filtres sur 3 rangs, bordures fermées, texte à la ligne) ; débord de 26 px (« rachat par la direction ») corrigé | 3 rangs, scrollWidth 390 ; haut du registre 495 px |
| 16 | F2 | Pas de survol ni de transition | **fait** : la ligne se surligne en citron au survol et au focus (balayage `background-size` 0,28 s sous `html.motion`, instantané en mouvement réduit) | survol à 120 ms : 85-89 % (normal), 100 % (réduit) |
| 17 | F2 | Première ligne allumée au repos | **fait** : plus de ligne active au rendu ni après filtre ou lien `?operation=` ; citron = survol, focus, ligne ouverte, actions | 0 ligne surlignée au repos à 3 largeurs |
| 18 | F2 | Cas fermés sans résultat | **fait** : première phrase du résultat publiée sous le client sur chaque ligne fermée (8 sur 9 ; R-Medic n'a pas de résultat publié), la suite dans le cas ouvert (aucune phrase répétée) ; signe +/– replacé à droite de la ligne. Montant : absent des données (rien d'inventé) | 8 `.cas__issue` |
| 21 | F2 | Portraits minuscules, fonds inégaux | **fait en partie** : associés 168 px (128 px à 390), portraits en noir et blanc fondus sur le papier (`multiply`) ; équipe 96 px sous 1200 px (plafond `largeur_max` 100 de deux recadrages). Recadrage aux yeux et fond uni : non fait (demande un nouveau détourage ; fond gris de deux sources) | largeur 168 / 128 px |
| 22 | F2 | Repères redondants à 390 | **fait** : sous 860 px, folio et rubrique masqués dans la tête des pages intérieures (restent fil d'Ariane et h1) | `.folio__tete` display none à 390 |
| 23 | F3 | Cession reprend des intitulés de l'accueil | **non fait** : c'est le registre pré-filtré voulu par le cahier ; WARN justifié | — |
| 24 | F3 | Liste d'expertises de /proposition | **fait** : liste retirée (titres et textes de famille gardés) ; lien « Vous préférez en parler de vive voix ? Demander un entretien individuel » (page formulaire au-dessus de 200 mots) | — |
| 25 | F3 | « au nombre de 9 » | **fait** : « 9 cas racontés » | — |
| 26 | F3 | Bandeau « déroulé 2 temps » | **fait** : écriture « déroulé » retirée de toutes les fiches | `/déroulé\s*2/` absent |

Autres effets : chapeau de /etudes-de-cas adapté (« Sur chaque ligne, ce qui a suivi l'opération ; ouvrez-la… »).
WARN restants : page-pauvre 2 (reporting 280, transmission familiale 254), phrases-copiees-accueil 1 (cession).
0 erreur console (accueil, 3 largeurs, deux modes). `apercu.png` non recopié : capture à refaire par l'agent captures
(le haut de l'accueil n'a changé qu'à 390, grille des filtres).
