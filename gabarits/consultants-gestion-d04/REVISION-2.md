# REVISION-2 · consultants-gestion-d04 « La main passe »

Entrée : JURY-2.md (A_REVISER, note stricte 6,95), jury/p2/PREUVES.md, jury/p2/CRITIQUE.md.
Preuves : scratchpad `consultants-gestion-d04r2/` (mesure.mjs, dbg.mjs, planche-accueil.png, planche-pages.png) ;
contrôle final : `qa/controle-revision.json` : **15 pages, 0 FAIL, 5 WARN** (page-pauvre, toutes au-dessus de la moitié du seuil).

## F1
| # | Correction | État | Preuve |
|---|---|---|---|
| 1 | Fidusud en cas réel de la transmission familiale | **fait** | `casFiches['transmission-familiale']` retiré. La page passait alors à 149 mots (FAIL page-pauvre) : bloc « Trois calendriers à accorder » + question « Vente, donation ou les deux ? », tirés du déroulé de la source et de la matière `faq-transmission-familiale` d'exemples.json (aucun chiffre ni avantage fiscal). Recontrôle : 0 FAIL. |
| 5 | Signature : seuls un trait et une étiquette bougent, bas des panneaux vide | **fait** (on retravaille la signature, l'étalon étant « en dessous ») | Passation épinglée en cinq rangs : noms, vide, témoin, vide, faits. **L'entreprise traverse** : `.passation__bagage` (nom de l'entreprise, serif, bloc nuit cerné de framboise) voyage sur le filet avec le verbe, du bord gauche (côté cédant) au bord droit (côté repreneur). **Le panneau change** : passé la ligne, le nom du cédant pâlit de 38 % vers l'ivoire et un trait framboise se tire au-dessus du repreneur. **Le bas est rempli** : côté cédant, Métier, Province si connue et Opération (« 2026, accompagnée par Closing ») ; côté repreneur, « Le rôle après » (précision de la source) et le lien vers le cas. Mesure à 1440×900 et 1024×768, f = 0,02 à 0,95 : 0 recouvrement noms, faits, bagage, verbe, titre et jauge ; faits au-dessus du titre de scène (789 < 814 ; 663 < 687) ; scrollWidth = largeur ; aucune pageerror. Mobile et réduit : bagage masqué, faits dans le flux. |
| 6 | Aucune image sur l'accueil | **fait** | Bande « Ceux qui tiennent le relais » : 11 portraits (Portrait.astro, bornés à largeur_max), 6 par rangée à 1440 ; lien vers /cabinet/#consultants (capture equipe.png). |
| 7 | Évaluation, montage, reporting : « Avec Closing » générique | **fait en partie** | Phrases génériques (famille « Le plus souvent en support… », approche « …jusqu'à son bouclage ») remplacées par `precisions` : ce que recouvre l'expertise (3 ou 4 points) et une question fréquente, écrits depuis la matière d'exemples.json (faq-valeur-entreprise, methode-preparation) et les items du résumé. **Livrables, déroulé chiffré et cas : non faits** : `livrables`, `deroule` et `faq` sont vides dans la source et aucune référence ne cite ces missions ; ajoutés à `client/a-demander-au-client.md`. Mots : évaluation 280, montage 271, reporting 235 (WARN). |
| 8 | Description du service sous « Avant » (évaluation) | **fait** | Le résumé ne va sous « Avant » que pour les fiches à déroulé ; sinon il ouvre « Avec Closing » (capture evaluation.png). |
| 9 | Études de cas sans index ni filtre | **fait** | Sommaire ancré (nom, type d'opération en framboise, secteur) ; filtre radio sans JS (`:has`) Toutes / Cessions 5 / Acquisitions 1 / Capital 2 / Rapprochements 1 (Solidfog, qui « unit ses forces ») ; contexte et issue de plus de 320 signes repliés après la première ou les deux premières phrases (`details`, « Lire la suite »). Clic sur « Capital » à 390 : seuls r-medic et houppe restent visibles ; scrollWidth 390. |

## F2 (ordre du critique)
| # | Correction | État | Preuve |
|---|---|---|---|
| 10 | Cas au ton de communiqué, sans enjeu ni résultat | **fait (structure)** | Chaque cas : « L'enjeu » (contexte), le repreneur en grand, « L'issue » (résultat), « Le rôle de Closing » (intervention). Les phrases du communiqué restent celles de la source (non réécrites : ce sont les faits). |
| 11 | Surtitre collé au h1 | **fait** | `.tete .sur-titre` : 15 px, 14 px d'écart sous lui (passage.css), sur toutes les pages à bandeau. |
| 12 | 404 : « par ici » désigne le pied de page | **fait** | Témoin mini en tête de la ligne de partage : verbe y 131-161 (nav 77-707) à 1440, 124-153 à 1024. |
| 13 | « Dans la même conversation » sur une demi-largeur ; vide sous « Transactions » | **fait** | Une seule colonne de voisines : pleine largeur, liens sur deux colonnes (capture reporting-voisins.png). /expertises : sous chaque expertise de Transactions, le texte de la fiche (voix) équilibre la colonne sombre. |
| 14 | Cinq étapes recopiées partout | **fait** | Une seule version, sur /cabinet (`id="methode"`) ; les fiches gardent une ligne : « 5 étapes : premier contact, réflexion, … » + lien. |
| 15 | Registre en petit texte après les cas liés | **fait** | Cas liés : ligne cliquable entière + « Lire le cas → » ; registre en tableau compact (opération, secteur, année) sur fond teinté à filet framboise, toutes les lignes visibles, sous « Au registre : N autres opérations » ; en carte à deux lignes sous 640 px. |

## F3
| # | Correction | État |
|---|---|---|
| 2 | Solidfog dans « même nature » de la cession | **fait** (`HORS_NATURE` dans la fiche). |
| 3 | « Vous n'avez rien à préparer » | **fait** : remplacé par la matière faq-premier-echange (« Au premier échange, on parle de l'entreprise… »). |
| 4 | Trois passations au lieu de cinq | **non fait** : la révision 1 est passée à trois pour tenir la borne du cahier (épinglage ≤ 150 vh) et le repère lisible demandé par le jury p1 ; cinq passations en 145 vh reviendraient à ~29 vh chacune. Les cinq restent sur /etudes-de-cas. |
| 16 | Filet carmin vertical de la fiche cession | **non fait** (ne coûte pas une ligne : règle de colonne collante à revoir). |
| 17 | « Yvelec, reprise par » | **fait** : « confie Yvelec à ». |
| 18 | « Support du Board, CEO, CFO : » en serif | **fait** : texte d'introduction en sans, gras. |
| 19 | Contact à 390 : formulaire loin | **fait** : bouton « Écrire votre demande » (ancre #demande) sous le chapeau, masqué dès 900 px. |

## Notes
- apercu.png non recopié : la tête et le h1 de l'accueil n'ont pas changé.
- Leçon ajoutée à `agents/lecons/portfolio-revision.md` (subgrid absent du Chromium de contrôle ; cwd des scripts lancés par q.sh).
