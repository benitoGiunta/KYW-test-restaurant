# d13 « Une question à la fois » · rapport

Concept : la demande de devis est l'accueil ; une question, sept réponses en blocs pleins, puis les services dessous.

## Contrôle (controle-gabarit, `qa/controle-build.json`, 26/12/2026)
20 pages, 0 FAIL, 17 WARN.
- `page-pauvre` (14) : 8 fiches (182 à 235 mots) et 6 services (205 à 244 mots) ; rien n'est gonflé.
- `contraste` (1, construction neuve à 1440) : ligne « Vu sur Garage et piscine » mesurée en partie sous l'en-tête
  collant ; au navigateur elle est sur crème #fbf8f1 (ratio ≈ 8:1). Faux positif.
- `cliche-metier` (1) : « devis gratuit » vient des données du dossier (méthode, FAQ).
- `phrases-copiees-accueil` (1, /services/) : la liste des services reprend celle de l'accueil, demandé par le cahier.

## QA phase 3
Captures (20 pages, 800 fichiers, 1440 à 360, normal et réduit). Planches regardées : accueil, contact, réalisations,
fiche combles, service construction neuve ; aucune composition cassée. Deux corrections : FAIL contraste levé (marge
au-dessus de la liste des postes des pages service) ; espaces perdues dans la note de fin de fiche (« choisi.Ou »,
« voix :0479 »). Les captures datent d'avant ces deux retouches. `apercu.png` : accueil 1440×900.

## Leçons structurelles
Un texte qui tombe à moitié sous l'en-tête collant à une position de défilement multiple de la hauteur d'écran fait un
faux `contraste` de controle-gabarit (fond mesuré = en-tête).
