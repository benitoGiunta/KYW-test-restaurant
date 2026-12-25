# REVISION-2 · consultants-gestion-d11 (jury p2, verdict A_REVISER, note stricte 6,05)

Build OK (`pnpm build:site gabarits/consultants-gestion-d11`). `controle-gabarit` sur 15 pages : **0 FAIL**, 7 WARN
page-pauvre (fiches de 205 à 229 mots, voir n° 19). Détail : `qa/controle-revision.json`. `apercu.png` recopié
(le haut de l'accueil a changé). Preuves : script Playwright (port 5500) qui mesure le mode, la hauteur de section, l'atout
actif et scrollWidth à six tailles, plus des captures ciblées (scratchpad `consultants-gestion-d11/`).

Mesure de l'accueil après révision (mode, hauteur de section / fenêtre, atout actif à 50 % et 99 % de la course) :
1440×900 volets 900/900, 3 puis 5 · 1366×768 volets, 3, 5 · 1280×800 volets · **1280×720 volets** (était en liste) ·
1024×768 volets · 390 liste. scrollWidth = largeur partout. Fin d'épinglage à 100 vh (section à -180 px après 1,2 écran à 1440).

| # | Niv. | Correction | État | Preuve / pourquoi |
|---|---|---|---|---|
| 1 | F0 | Registre : « annoncées par le cabinet sur son site, sans date vérifiée » | fait | « Les 28 opérations du registre, toutes années confondues : … ». grep dist : 0 occurrence des trois tournures. |
| 2 | F0 | Fiches Conseil financier : « les cas publiés ne détaillent pas sa part » | fait | « Quelques transactions menées par le cabinet, de la cession à la levée de fonds. » |
| 3 | F2 | « opérations annoncées par le cabinet sur son site » (le cabinet parle de lui comme d'un tiers) | fait | Accueil : « Notre registre : 28 opérations, toutes années confondues ». |
| 4 | F3 | 1280×720 en liste | fait | Chapeau lié à la hauteur (2,5vh, 72ch), marge de phrase réduite : volets, section 720/720. |
| 5 | F3 | Deux « Demander un entretien » dans la section à 100 % | fait | Bouton sous la jauge supprimé (`.phrase__fin` retiré du balisage) ; reste celui du chapeau et l'en-tête. |
| 6 | F3 | « Appeler » sans numéro à 1024 | non fait | À 1024-1279 le numéro ne tient pas avec six liens et l'action (leçon d04) ; il est sur le bouton de la section finale. |
| 7 | F3 | « 23 », « 15 » disjoints | fait | Grands chiffres en `lining-nums proportional-nums` (la chasse tabulaire écartait le « 1 »). |
| 8 | F3 | Acquisition et levée de fonds sous 350 mots | non fait | Pas de matière au dossier (résumé, problèmes, déroulé) ; demande ajoutée à `client/a-demander-au-client.md`. |
| 9 | F1 | Notes d'auditeur visibles | fait | Voix du cabinet partout ; la mention « Chiffre déclaré par le cabinet. » exigée par le cahier passe en note discrète de 14 px sous le libellé FUSACQ. |
| 10 | F1 | « Le mandat » collé à la ligne « Client » | fait | Ligne « Client » retirée (le client devient le titre) ; 28 px au-dessus du corps sous 900 px ; capture 390. |
| 11 | F1 | 145 % épinglés pour une phrase, bas de fenêtre vide | fait en partie | Épinglage ramené à 100 vh (5 états, 3/5 à 50 %) et la section remplit la fenêtre, la phrase posée en bas (bas de phrase à 887/900). Pas de preuve par temps : le cahier l'interdit (« Aucune preuve ajoutée aux atouts »). |
| 12 | F1 | Aucune image ni preuve au premier écran (1440) | fait | Les trois associés (portrait, nom, rôle) montent à droite du titre à partir de 1280 px (y 99 à 305 à 1440) ; sous 1280 ils restent dans « Un moment clé » pour ne pas faire tomber les volets de 1024×768. |
| 13 | F2 | Chiffres elzéviriens | fait | `body { font-variant-numeric: lining-nums }`, compteurs en `lining-nums tabular-nums` ; jauge 1-5 alignée sur la capture. |
| 14 | F2 | « 23 transactions » / « 28 opérations » sans explication | fait | Le 23 garde son libellé complet (classement FUSACQ 2025) ; le lien dit « Notre registre : 28 opérations, toutes années confondues ». Aucune année inventée (leçon d12). |
| 15 | F2 | Titre et mandat redondants ; « d'où chacun partait » caché | fait en partie | Titre = le client, rubrique « Au départ » = première phrase du contexte, visible ; le reste replié (« Le contexte en détail »). L'enjeu n'est pas écrit en titre : il faudrait l'interpréter cas par cas, sans source. |
| 16 | F2 | Neuf biographies longues, sans sommaire | fait | Parcours résumé à deux phrases + `details` « Tout le parcours de … » ; ancres méthode, équipe, publications, bureaux ; portrait 160 px sous 600 px. /cabinet à 390 : 11 176 px. |
| 17 | F2 | « Ce qui aide à vous lire » après l'envoi | fait | Bloc déplacé avant le formulaire dans le DOM (≥ 900 px, place inchangée par la grille). |
| 18 | F2 | Titre sur trois lignes à 1024, avertissement qui domine | fait | h1 `clamp(2.125rem, 4vw, …)` à 900-1279 : 2 lignes mesurées ; avertissement en texte courant gras avec filet vert. |
| 19 | F2 | Sept fiches au même squelette, 205-232 mots | non fait | Durée, livrables, déclencheur, questions fréquentes : `null` au dossier ; rien inventé, demande ajoutée à `a-demander-au-client.md`. WARN page-pauvre maintenus (cahier : fiches peu documentées courtes). |
| 20 | F2 | « Action » grisée comme désactivée | fait | Temps inactifs en encre (`--c-texte`), l'actif en vert. |
| 21 | F2 | Cinq blocs verts d'affilée à 390 | fait | Sous 1024 en liste : texte clair, numéro vert sur la même ligne (colonne 2,75 rem). |
| 22 | F2 | Trois « Demander un entretien » à 5/5 | fait | Voir n° 5. |
| 23 | F3 | Frise « Où cela s'inscrit » toujours à 1/5 | fait | Transactions : cinq temps allumés ; Conseil financier : le premier contact seul (pas de source pour en dire plus). |
| 24 | F3 | Chapeau petit et gris, bouton flottant | fait | Chapeau en encre, `--t-m`, bouton dessous, aligné à gauche. |
| 25 | F3 | « Au registre » : quinze lignes | fait | Cinq lignes puis « Les N opérations de ce type au registre ». |
