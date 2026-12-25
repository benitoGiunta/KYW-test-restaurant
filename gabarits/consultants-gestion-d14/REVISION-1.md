# REVISION-1 · consultants-gestion-d14 (jury p1, A_REVISER, note stricte 6.65)

Build : OK (`pnpm build:site gabarits/consultants-gestion-d14`). `controle-gabarit` : **0 FAIL**, 5 WARN `page-pauvre`
(`qa/controle-revision.json`). Mesures : script Playwright (port 5506) à 1440, 1024 et 390, en mouvement normal et réduit, 0 erreur console.

## F1
| # | Correction | État | Preuve |
|---|---|---|---|
| 7 | Accueil 768/390/360 : sept adresses empilées | Fait | Sous 900 px avec JS, seule la station active montre son adresse (`[data-replie]`), les six autres en noms compacts « + » qui s'ouvrent au toucher. 390 : première preuve (`#titre-operations`) à y = 892 (premier bloc 1419 en phase 2b) ; 1 fiche visible sur 7 ; clic Herstal → fiche Herstal ouverte (capture). Sans JS : tout visible. |
| 8 | /contact : formulaire enterré | Fait | Formulaire en premier (`#demande` à y = 412 à 390, 511 à 1440), bureaux ensuite en liste compacte (y = 1936 / 2019). |
| 9 | /cabinet : portraits inégaux | Fait | Même cadre pour toute l'équipe = la plus petite `largeur_max` (200 px), ratio 3:4 : 11 portraits à 200×267 à 1440, 1024 et 390. Aucun agrandissement au-delà de `largeur_max` ; portraits HD demandés au client. |
| 10 | /etudes-de-cas : mur de texte, compteurs qui ne filtrent pas | Fait | Cas groupés par expertise (sections `#type-<id>`), la plaque mène à ces ancres ; chaque cas = première phrase de sa suite, puis « Contexte, intervention et suite » dépliable ; un lien `#<cas>` ouvre le détail (vérifié). Registre : 6 lignes visibles, 22 dépliables. Hauteur à 390 : 5431 px. Aucun « chiffre clé » : la donnée n'existe pas. |
| 11 | 23 transactions contre 28 opérations | Fait | Le 23 passe dans une bande qui donne son périmètre (classement FUSACQ 2025, chiffre déclaré) et le distingue du registre (« 28 opérations publiées, toutes catégories ») ; partout ailleurs, « opérations publiées au registre ». Les années (2026 = date de collecte) ne sont plus affichées. |

## F2
| # | Correction | État | Preuve |
|---|---|---|---|
| 1 | « Choisir <commune> » | Fait | « Demander un entretien à <commune> » (accueil : panneau et fiches ; contact). `?bureau=Herstal` sélectionne toujours Herstal. |
| 2 | /contact : la ligne ne se lit plus | Fait | `Panneaux.astro` refait : un seul tracé vertical continu, une station par bureau (Namur en accent). À 1440, quatre colonnes ; entre 900 et 1199, deux ; dessous, empilé. |
| 3 | Acquisition et levée de fonds sous 350 mots | Fait | Cas liés montrés en entier (contexte, intervention, suite) et phrase de la famille : acquisition 425 mots (main), levée de fonds > 300 (plus en WARN). Aucun texte inventé. |
| 4 | « avant le premier contact extérieur » | Fait | `temps[2]` = « Analyse de l'entreprise, valorisation, documents de présentation. » |
| 12 | Ligne décorative hors accueil | Fait en partie | Fiche : la plaque dit « Ligne Transactions, station 3 sur 4 » et montre la station courante en grand ; la ligne relie les quatre expertises (liens) ; « Station suivante » cliquable en pied de fiche. Durée et étapes datées : données absentes (`duree_type` null), non inventées, demandées au client. |
| 13 | Panneau « Transactions » trop fort | Fait | Grand = nom de l'expertise ; plaque de 156 px à 390 (18 % de l'écran) ; à 1440, haut de la plaque = haut du h1 (y 210 / 210, fil d'Ariane sur toute la largeur). |
| 14 | Accueil : sections identiques | Fait en partie | Bande pleine couleur avec le chiffre composé en grand (15 rem) après les opérations. Pas de cas mis en avant (une seule nouvelle composition pour rester dans le système). |
| 15 | Fiches maigres + « Nos atouts » répété | Fait en partie | Bloc retiré des 8 fiches ; cas liés développés ; phrase de famille ; station suivante. Durée, livrables, FAQ : vides au dossier, ajoutés à `client/a-demander-au-client.md`. 5 fiches de conseil restent en WARN page-pauvre (186 à 270 mots), ce que le cahier admet. |
| 16 | H1 = une adresse | Fait | « Céder, reprendre ou transmettre une PME : un cabinet de conseil basé à Namur » ; chapeau sans l'adresse (« depuis sept bureaux, de Namur à Watermael-Boitsfort »). |
| 17 | Tuile Marche-en-Famenne plus courte | Fait | Rangées égales : 95 px ×7 à 1440, 121 px ×7 à 1024. |
| 18 | 119 vh épinglés | Fait | Course ramenée à 70 vh (`motion/ligne.ts`). |

## F3 bon marché
- 5 : phrase sur les proches retirée ; 0476767600 affiché « 0476 76 76 00 ». Fait.
- 6 / 19 : panneau de l'accueil sur toute la grille (bords du h1 et du lien, x 80 → 1360), fixe, seule la flèche suit la station ; hauteur 30 vh. « Conseil finan-cier » : `hyphens: manual`, corps 11cqi (aucun débordement à 1024). Grille d'équipe en deux colonnes portrait + biographie. Fait.
- 20 : atouts en phrases (majuscule, point) sur /cabinet et /expertises ; pas de « fait » ajouté (aucun au dossier). Fait en partie.
- 21 : pastille isolée de /proposition retirée (variante `seule` sans flèche ni point). Fait.
- 22 : premier paragraphe d'« Avant de commencer » en noir (`.fiche__repere`, rgb 28,28,26). Fait.
- 23 : le héros n'a plus de bouton (lien « Voir les opérations accompagnées ») ; l'action principale reste celle de l'en-tête. Fait.

## Non fait / limites
- Contenu variable dans la course épinglée (associé, cas local par bureau) : aucune donnée ne relie un associé ou un cas à un bureau.
- `apercu.png` recopié (haut de l'accueil changé).
