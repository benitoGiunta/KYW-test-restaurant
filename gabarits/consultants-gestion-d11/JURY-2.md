# JURY-2 · consultants-gestion-d11 (verdict calculé par le workflow)

```json
{"verdict": "A_REVISER", "motifs": ["note stricte 6.05 < 7.2", "6 F0/F1", "7 F2 design/usabilité > 2"], "note_stricte": 6.05, "notes": {"design": 5.5, "usabilite": 7, "creativite": 5.5, "contenu": 6.5}, "etalon": {"lecture": "en_dessous", "gabarit": {"design": 6.5, "creativite": 6}, "etalon": {"design": 8, "creativite": 7}}, "signature_image_fixe": "tenue"}
```

## Corrections

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F0 | contenu | /etudes-de-cas, texte du registre : « annoncées par le cabinet sur son site, sans date vérifiée » est un méta-discours de vérification visible (src/pages/etudes-de-cas/index.astro:55). |
| 2 | F0 | contenu | Fiches « Conseil financier » : « les cas publiés ne détaillent pas sa part » affiche un manque du dossier (src/pages/expertises/[id].astro:100). |
| 3 | F2 | contenu | Accueil et registre : « opérations annoncées par le cabinet sur son site » ; le site du cabinet parle de lui comme d'un tiers. |
| 4 | F3 | creativite | À 1280x720, la phrase des atouts n'est ni épinglée ni basculée : repli en liste. |
| 5 | F3 | usabilite | Accueil, à 100 % de l'épinglage : deux boutons « Demander un entretien » identiques dans la section, en plus de celui de l'en-tête. |
| 6 | F3 | usabilite | En-tête à 1024 : « Appeler » sans numéro lisible (à 390 : icône seule). |
| 7 | F3 | design | Grands chiffres en slab (« 23 » à l'accueil, « 15 » dans la frise du registre) visuellement disjoints (« 2 3 », « 1 5 »). |
| 8 | F3 | contenu | Fiches acquisition (213 mots) et levée de fonds (207) sous les 350 mots visés par le cahier, faute de matière au dossier. |
| 9 | F1 | contenu | planche-accueil-normal-pleine.png, planche-etudes-de-cas-normal-pleine.png, planche-expertises-evaluation-normal.png : des notes d'auditeur parlent au visiteur (« chiffre déclaré par le cabinet », « annoncées par le cabinet sur son site », « sans date vérifiée », « les cas publiés ne détaillent pas sa part »). Réécrire avec la voix du cabinet et reléguer la source en note discrète. |
| 10 | F1 | design | planche-etudes-de-cas-normal-pleine.png (768, 390, 360) : « Le mandat » est collé à la ligne « Client », sur chaque cas. Ajouter 24 à 32 px au-dessus. |
| 11 | F1 | creativite | planche-accueil-normal-epingles.png : 145 % d'écran épinglé pour ne changer qu'une phrase, avec le bas de la fenêtre vide. Faire porter à chaque temps sa preuve (associés, relais, 23 transactions), ou raccourcir l'épinglage. |
| 12 | F1 | design | planche-accueil-normal.png (1440, 0 %) : aucune image ni preuve au premier écran, les visages et le « 23 » arrivent bien plus bas. Remonter l'un des deux dans le premier écran. |
| 13 | F2 | design | planche-accueil-normal-epingles.png, planche-accueil-normal-pleine.png, planche-etudes-de-cas-normal-pleine.png : chiffres elzéviriens, « 23 » bancal, « 15 » lu « 1 s » dans le registre, 1 à 5 à des hauteurs différentes. Passer en lining-nums tabular-nums. |
| 14 | F2 | contenu | planche-accueil-normal-pleine.png : « 23 transactions » puis « 28 opérations » côte à côte sans explication. Dire la période et le périmètre de chacun, ou n'en garder qu'un. |
| 15 | F2 | contenu | planche-etudes-de-cas-normal-pleine.png : le titre et « Le mandat » disent deux fois la même phrase ; l'introduction promet « d'où chacun partait », relégué derrière le lien « Le contexte du client ». Montrer une phrase de situation de départ et titrer par l'enjeu. |
| 16 | F2 | usabilite | planche-cabinet-normal-pleine.png : neuf longues biographies empilées, page interminable à 390, sans sommaire. Résumer à deux lignes avec dépliage et ajouter des ancres (méthode, équipe, publications, bureaux). |
| 17 | F2 | usabilite | planche-proposition-normal-pleine.png (768, 390, 360) : « Ce qui aide à vous lire » arrive après le bouton d'envoi. Le placer avant le formulaire. |
| 18 | F2 | design | planche-proposition-normal.png (1024) : « Demander / une / proposition » sur trois lignes et avertissement vert en quatre lignes qui domine. Élargir la colonne ou réduire le corps, passer l'avertissement en texte courant. |
| 19 | F2 | contenu | controle.json (page-pauvre), planche-expertises-levee-de-fonds-normal-pleine.png : sept pages d'expertise au même squelette, 205 à 232 mots. Ajouter durée, livrables, déclencheur et questions fréquentes propres à chacune. |
| 20 | F2 | design | planche-expertises-cession-normal-pleine.png, planche-expertises-levee-de-fonds-normal-pleine.png : « Action » est grisée comme désactivée, compteur figé « 1/2 » sur les captures. Donner le même contraste aux deux temps. |
| 21 | F2 | design | planche-accueil-normal-pleine.png (390, 360) : cinq blocs verts d'affilée, compteur isolé sur sa ligne. Texte clair, vert réservé au numéro, numéro en ligne. |
| 22 | F2 | usabilite | planche-accueil-normal-epingles.png (5/5) : trois « Demander un entretien » identiques dans la même fenêtre. Retirer celui sous la jauge. |
| 23 | F3 | creativite | planche-expertises-levee-de-fonds-normal-pleine.png : la frise « Où cela s'inscrit » allume toujours 1/5. Allumer les temps réellement couverts par l'expertise. |
| 24 | F3 | design | planche-accueil-normal.png (1440) : chapeau petit et gris, bouton flottant à droite sans lien avec lui. Grossir le chapeau et aligner le bouton dessous. |
| 25 | F3 | usabilite | planche-expertises-cession-normal-pleine.png : « Au registre » aligne une quinzaine de lignes quasi identiques. En montrer cinq puis un lien vers le registre. |

Preuves et carte du critique : `jury/p2/PREUVES.md`, `jury/p2/CRITIQUE.md`.
