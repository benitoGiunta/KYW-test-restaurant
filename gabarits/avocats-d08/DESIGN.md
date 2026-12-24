# Encre lente (gabarit avocats-d08)
## Concept Card
Idée : la question telle que le cabinet l'a publiée, la réponse écrite au rythme de la lecture, l'avocat du sujet nommé (sans lui prêter la réponse).
Métaphore : une feuille dans un bain d'encre qui monte. Verbe : encrer. Émotion : calme, on ne vous presse pas.
Signature : ligne d'encre horizontale (papier au-dessus, noir de seiche dessous) ; question Spectral 300 à 7vw à cheval (brou de noix au-dessus, encre claire dessous, deux calques coupés par clip-path) ; la ligne monte à chaque chapitre (50, 43, 36, 29, 22, 15 svh) puis la page est noire.
## Système
Palette : papier #F4F0E8, brou de noix #5A3B22, vert-de-gris #5F8A7E (traits et focus sur papier), noir de seiche #1B1714, encre claire #EDE6DA.
Vert-de-gris clair #8FB8AC sur noir (contraste des liens).
Typo (Google, auto-hébergée) : Spectral 300 / 300 italique / 500 (titres, phrases) ; Manrope 500, +0.04em (bandeau, sommaire). Tracking titres -0.01em.
Grille 12 colonnes, question sur 10, réponse sur 7. Radius 0. Imagerie : typographie (I7), portraits N/B petits en fin de page. Aucune texture.
Motion (phase 2, fait) : verbe « encrer ». `--delta` (@property, svh) décale la ligne d'encre et la coupe des deux calques.
- Ouverture de chaque page : l'encre monte du bas jusqu'à sa ligne en 1,1 s, en CSS seul (`encre-monte` sur `main > .seuil:first-child`), sans attendre le JS ; la réponse du ch. 1 s'écrit ensuite ligne à ligne (SplitText lines, clip-path de gauche à droite, ≤ 3,2 s), puis mention et lien.
- Ch. 2+ (accueil, matières), ≥ 900 px et chapitre ≤ 1 écran : pin +100 % scrub 0,6 ; l'encre monte de l'écart avec le chapitre précédent (7 svh accueil, 14 svh matières), la réponse s'écrit, la mention et le lien paraissent. < 900 px ou chapitre trop haut : même écriture à l'entrée (1,1 s), sans pin.
- Focus clavier dans un chapitre : tout est écrit. Reduced motion : aucune animation, paliers fixes. Texte jamais caché sans JS.
- Transition : l'encre (rideau seiche) monte sur la page, puis redescend et découvre la suivante.
- Survols (une famille, l'encre qui se trace ou monte) : nav = trait vert-de-gris tracé de gauche à droite (page courante tracée) ; liens `.lien` = soulignement qui monte en bande ; sommaire et accordéon = filet d'encre tracé ; bouton = encre qui monte du bas, pression 0,98.
- Repos : aucun mouvement (cahier : idle « aucune ») ; seule la 404 respire : l'encre s'approche de la phrase sans l'atteindre (5 s, alterné).
- Bureau ≥ 900 px : la mention et le lien passent en colonnes 10-12 à hauteur de la réponse, pour que le ch. 1 et son sommaire tiennent dans 1440 × 900.
## Wireframes
    Accueil ch.1            ch.2..6                 puis (tout noir)
    [bandeau Joindre]       [bandeau]               Situations (accordéon 9 matières)
    |  papier        |      |  papier     |         Équipe (portraits N/B petits)
    | Comment se     |      | QUESTION    |         Honoraires (texte)
    |~constituer~~~~~|      |~~~~~~~~~~~~~|         Pied cabinet + KYW (clair)
    | partie civile? |      | réponse     |
    | réponse 7/12   |      | Au cabinet… |
    | sommaire 1..6  |      | En parler   |
Matière : 3 chapitres (même composant) puis situations, autres questions, avocats. Avocats : chapitre d'ouverture puis fiches ancrées.
Honoraires, Rendez-vous, Contact, Mentions : en-tête à ligne d'encre (même composant Seuil), corps sur noir.
404 : la phrase ne s'encre pas.
## Test de généricité
Sans le nom, restent six questions et réponses publiées par le cabinet et l'avocat de chaque sujet.
