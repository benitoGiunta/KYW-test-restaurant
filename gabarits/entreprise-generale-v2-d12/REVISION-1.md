# Révision 1 · entreprise-generale-v2-d12

Verdict recopié dans `JURY-1.md`. Build : `pnpm build:site gabarits/entreprise-generale-v2-d12`. Contrôle :
`qa/controle-revision.json` → **0 FAIL**, 22 WARN (page-pauvre 17, cliche-metier 3, phrases-copiees-accueil 2).
Preuves : captures ciblées 1440×900, 1024×768, 390×844 (normal) et accueil en mouvement réduit, scroll 0 / 0,5 / 1,2
écran, survol d'une carte ; mesures `h1bas`, boîte de l'image, `clip-path` (journal `.logs/entreprise-generale-v2-d12-rev1-preuves.log`).

| # | Niv. | Fait ? | Ce qui a changé · preuve |
|---|---|---|---|
| 1 | F0 | fait | /entreprise/ : méthode titrée « Échange, devis, chantier » (les trois étapes réelles). grep : plus de « visite » ni « tour de fin ». |
| 8 | F1 | fait | `Seuil` : les deux moitiés du h1 se suivent (rangées 1 et 2), la photo dessous ; `--corps` 5,6vw ≥ 768 ; cadre borné à `100svh − 22rem`. Mesure : bas du h1 322 px et bas de la photo ≤ 835 px à 1440×900 ; 265 / 697 px à 1024×768, sur les 4 pages citées. |
| 9 | F1 | fait | Accueil bureau : titre en haut d'un seul tenant, façade dessous qui part à 72 % de la largeur (ancrée à gauche, `inset(0 28% 0 0)`), 1440×511 px de cadre, maison entière lisible ; s'ouvre au cadre (o = 1 à 1,2 écran). 1024 : 1024×438 au départ. |
| 10 | F1 | fait | /realisations/ : cartes en deux colonnes (`.cartes`), photo 4/3 pleine colonne, nom complet dessous ; plus de titre coupé. |
| 11 | F1 | fait | Accueil « Sur d'autres chantiers » : 8 cartes photo (4 colonnes ≥ 1100, 2 ≥ 700), légende courte (type) pour ne pas recopier celles de l'index. |
| 2 | F2 | fait | Remplacé par les cartes : au survol, la fenêtre (inset 6 % haut et droite) s'ouvre à toute la largeur de la carte. Capture `realisations-1440-survol`. |
| 3, 12 | F2 | fait en partie | Fiches et services : photo dans la colonne 7, texte du projet (type, état, texte) ou du service (résumé, bouton) dans la colonne 5 à côté ; format unique sur toutes les fiches. Les photos restent à leur `largeur_max` (500 à 700 px pour salle de bain, combles, grange) : il reste un espace entre la photo étroite et la colonne de texte ; les photos sombres (carrelage noir, combles « faible lumière ») sont celles du dossier. |
| 13 | F2 | fait en partie | Galerie alignée sur la grille (`margin-inline: 0`), même format 4/3 ; les photos de 200 px de large (combles) ne peuvent pas être agrandies au-delà de `largeur_max`. |
| 14 | F2 | fait | Voile outremer supprimé ; le titre a sa rangée réservée, jamais sur la toiture ; l'accroche n'a plus de fondu (rangée du bas, nette) — `gsap.ts` ne la masque plus. |
| 15 | F2 | fait en partie | Titre « Eric Depasse / chaque jour sur le chantier » (donnée de la méthode), chapeau sans redite du nom. Aucune photo d'Eric ni de l'équipe au dossier : demandée dans `a-demander-au-client.md`. |
| 16 | F2 | fait en partie | « Cinq choses que nous tenons » retiré de l'accueil ; chaque fiche raconte « Le chantier, étape par étape » (photos triées avant / pendant / terminé, numérotées 01, 02…). La maison cintrée garde sa séquence à l'accueil. |
| 17 | F2 | fait | /entreprise/ : le bloc « Ce qui est enregistré » devient une phrase (capacités BCE couvertes par le site, TVA au pied) ; TVA retirée de la fiche (déjà au pied). Services : « Entreprise enregistrée pour ce métier : … ». |
| 18 | F2 | fait en partie | Bloc d'étapes retiré des services (gardé sur l'entreprise et le devis) ; une phrase de zone réelle ajoutée par service. Commune, année, contrainte, solution : `null` pour les 9 chantiers, non inventées, demandées au client. |
| 19 | F2 | fait en partie | `vignette()` n'ouvre jamais sur une photo « avant travaux » : la grange s'ouvre sur « Grange rénovée » (transformation-03) ; avant puis pendant suivent dans « étape par étape ». Pas d'avant/après au même point de vue au dossier. |
| 20 | F2 | fait | /devis/ : « Votre / projet » d'un seul tenant, feuille dans la colonne 7 sans retrait, téléphone, courriel et étapes dans la colonne 5. |
| 21 | F2 | fait | Accueil « Parlons de votre maison » : téléphone, bouton devis, liens ; courriel, adresse et horaires laissés au pied seul. |
| 22 | F2 | fait | Accueil 390 : façade pleine largeur (départ à 80 %), légende juste dessous, puis accroche et bouton. |
| 23 | F2 | fait | /zone/ : titre « Où nous / construisons » (plus de doublon « et environs ») ; schéma SVG sans échelle (Brabant wallon, Hainaut, Namur, point Malonne ; étiquettes avec halo, 22 u ≥ 12 px à 390). |
| 7 | F3 | fait | « Le point de départ » → « Notre adresse ». |
| 4, 24 | F3 | fait | 404 : cadre vide retiré (variante `vide` = titre seul). |
| 25 | F3 | fait | 404 : `body` en colonne flexible, `#main` remplit la fenêtre (hauteur de page = 768 à 1024×768). |
| 26 | F3 | fait | Légendes ≥ 15 px partout, `#D3DCF8` sur nuit. |
| 5, 6 | F3 | fait par 9 et 22 | Départ de l'accueil sur la maison entière (brique, toiture, baie) ; à 390 la pleine largeur est atteinte avant la sortie de l'image. |

Non revu en image (budget de réponses) : planches 1024/390 des pages devis, zone, entreprise ; seules leurs mesures
(bas du h1, débordement 0) ont été relevées. À regarder par la passe de jury suivante.
