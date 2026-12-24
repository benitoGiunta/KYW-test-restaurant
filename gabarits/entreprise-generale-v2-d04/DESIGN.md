# d04 · Le nom en façade

## Concept Card
- Idée : une petite entreprise porte son nom comme une enseigne, au-dessus de ce qu'elle construit.
- Métaphore : l'enseigne posée sur la façade. Verbe de mouvement : graviter.
- Moment mémorable (phase 2) : section « Annexes et garages », six détails en orbite autour du titre coupé.
- Ton : affirmé, chaleureux, net. Codes P2 T3 S2 M2 I1 C1. Étalon : nom pleine largeur (constructiondesourdy).

## Système
- Palette : fond #F3EFE8, bois #6E4A2E, crème #F6EEE2, encre #1A1714, gris #5F5A53, collage #E4DDD2. Jamais de blanc pur.
- Typo (Google Fonts, latin, une graisse par fichier) : Archivo 800 largeur 125 (« Archivo Expanded ») pour nom et titres ; Archivo 400 et 500 pour le texte.
- Grille : marges 24 px, enveloppe 90rem ; cartes 5 face au titre 7 ; sections 160 px en bureau.
- Rayon : 0 (photos, boutons, champs) ; 999 px (cartouches). Aucune texture, aucune ombre.
- Motion (code M2) : GSAP + ScrollTrigger sur le seul collage (graviter) ; ailleurs, survols. Reduced motion : état statique.

## Wireframes
Accueil (1440)                          Accueil (390)
| [plaque en-tête posée sur la photo] | | en-tête 64 |
| PHOTO annexe (~62 %)  [cartouche]   | | PHOTO 4/3  |
| D E P A S S E        (bois ~38 %)   | | DEPASSE    |
| accroche / sous-titre     [bouton]  | | accroche, sous-titre, bouton |
| collage : 3 détails                 | | Annexes et garages |
|  Annexes   (lien)     et garages    | | bande défilable -> |
| collage : 3 détails                 | | titre, photo |
| titre+photo (7, collant) | 01..06 (5)| | cartes empilées |
| 3 photos à cartouche                | | 3 photos |
| cinq engagements en ligne           | | liste |
| devis court + téléphone             | | devis |
| pied : ENTREPRISE DEPASSE           | | pied |

- /realisations/ : photo annexe (en cours, légendée) / enseigne / grille de 9 / appel.
- /realisations/[slug]/ : photo pleine largeur (si assez grande, sinon dans le collage) / enseigne au titre / photos autour du texte / appel.
- /services/[id]/ : enseigne au service / photo collante face aux cartes des inclus / capacités BCE / photos / appel.
- /devis/ : enseigne « Votre projet » / contact (4) + formulaire 2 colonnes (8) / méthode.
- /entreprise/ : enseigne « Depasse » / faits en colonnes / équipe / engagements / registre / appel.
- /zone/ : enseigne « Malonne » / zones / travaux / adresse, horaires / appel.
- /404 : enseigne « Introuvable » / services.

## Test de généricité
Le nom réel, les deux annexes et leurs matières font la page : un autre nom et d'autres photos donnent un autre site.

## Consignes de construction : tenue
- 25 ans : seulement sur /entreprise/, rattachés à Eric Depasse.
- Pas de « Devis gratuit » en bouton ; la gratuité vient de la seule étape de méthode (/devis/). Aucun délai, visite ou aide promis.
- Ni commune, année, surface, durée, budget de chantier.
- Légendes = sujet d'actifs.json, « en cours » selon la phase ; chaque photo voisine porte le titre de sa réalisation.
- Intérieurs sous 640 px ; largeur_max respectée (photo d'ouverture plafonnée à 1400 px, bords bois au-delà).
- Ni visage ni avatar ; ni compteur, ni étoile, ni icône d'outil.
- h1 = nom + « extensions et annexes à Malonne » ; bouton visible à 1440×900 et 390×844.
- Collage : photos des deux annexes seulement, cartouches tirés des sujets ; neuf-01 absent de l'accueil.
- Fond grège, bandeau uni, photo en haut pleine largeur sans coins arrondis, nom en bas.

## Mouvement (phase 2)
- Signature : orbite épinglée 100 vh (85 % d'orbite, 15 % de lecture), pile dans l'écart du titre à 0 %, courbe hors de la ligne du titre, moitiés ±4 vw, parallaxe ±60 px bornée, souffle de 4 px au repos. 390 : bande en arc au doigt, moitiés qui s'écartent avec le geste.
- Rôles : boutons = encre qui monte du bas ; liens = soulignement qui s'épaissit ; photos liées = rapprochement 1,04 ; cartes = carte active (fond crème, filet bois). Carte inactive sans baisse d'opacité (contraste conservé), décision qui remplace « pleine opacité ».
- Pas d'intro au premier écran (photo LCP et nom ajusté suffisent) ; entrées « monte » seulement sur trio, engagements et devis court.
