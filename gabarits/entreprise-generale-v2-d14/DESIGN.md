# d14 « Vous avez » · entreprise générale (v2)

## Concept Card
- Idée : un propriétaire ne cherche pas « aménagements intérieurs », il a une salle de bain à refaire. Le site part de sa situation et répond avec le service, ses inclus et ses photos.
- Métaphore : la première phrase dite au téléphone, et l'artisan qui répond avec la bonne photo.
- Moment : la phrase géante « J'ai [une salle de bain à refaire]. » ; le trou se choisit dans la phrase, la page se recompose.
- Émotion : être compris tout de suite. Verbe de mouvement : compléter. Ton : direct, parlé, chaleureux (C3).

## Système
- Palette : fond lie-de-vin #4A1631 · zone recomposée #3A1026 (lie-de-vin profond) · texte #FBF0F5 · rose pâle #F4B3CF (soulignement du trou, fond des boutons avec texte #4A1631, jamais de texte courant) · texte secondaire #E3C3D2.
- Typo : Bricolage Grotesque (Google Fonts, variable opsz 12-96 / wght 400-800, un seul woff2 latin). Phrase 800, situations 600, texte 400 opsz 14. Interlettrage -0,03em sur la phrase et les grands titres seulement (rien sous 24 px).
- Grille : phrase sur 11/12 ; réponse 7 colonnes photos + 5 colonnes service. Largeur 78rem.
- Radius : 0 pour les photos, 4 px pour les boutons et champs. Aucune ombre, aucune texture.
- Motion (code M1, aucun moteur ; phase 2) :
  - Trait du trou tracé à l'arrivée (640 ms, `background-size` 0 → 100 %). Sans interaction après 4 s, le chevron fait signe deux fois, puis plus rien (mouvement au repos : rien d'autre).
  - Ouverture : la liste se déroule sous le début du trou (`--retrait` mesuré, bureau ; pleine largeur sous 1024 px), options en cascade (320 ms, +40 ms chacune, `clip-path`), défilement « nearest » pour la garder entière à l'écran.
  - Survol, focus, choix d'une option : trait rose qui se trace sous le libellé ; focus clavier = libellé rose ; option choisie = trait plein + carré.
  - Choix : chaque bloc de mots du trou est une fenêtre (`.mot`, `clip-path`) ; l'ancien contenu sort par le haut (120 ms, WAAPI), le nouveau entre par le bas (280 ms, +30 ms par bloc). La réponse entre en fondu (200 ms), ses photos à +60 ms, le trait de l'inclus de tête se trace (460 ms).
  - Focus du trou (multiligne) : trait blanc épais sur chaque ligne et chevron blanc, pas de contour en escalier.
  - Mobile : lien « Notre réponse : <service> » sous le bouton (masqué dès 1024 px), mis à jour au choix, ancre vers la réponse ; photos de la réponse en rangée au doigt.
  - Survol : photos des services et des vignettes à 1,035 dans leur cadre, titre souligné rose ; boutons enfoncés d'1 px à l'appui.
  - Reduced motion : mot changé sans rouler, liste ouverte sans animation, réponse sans fondu, trait plein dès l'arrivée.

## Wireframes
```
Accueil
[Entreprise Depasse      Réalisations Services Entreprise Zone | tél | Préparer ma demande]
 Entreprise générale à Malonne
 J'ai une salle de
 bain à refaire ▾.           (ouvert : liste des 5 situations en grand, sous la phrase)
 [Préparer ma demande]  Choisissez dans la phrase…
 ---------------- zone recomposée (#3A1026) -------------------
 [ photo 480      ][vignette]   Aménagements intérieurs
                   [vignette]   inclus (celui de la situation en tête)
                                [Préparer ma demande] voir le service / la réalisation
 Liens : les cinq réponses
 ---- Six services (liste à filets, vignette + nom + résumé)
 ---- Réalisations : 6 vignettes ≤ 320 px légendées
 ---- Zone | Horaires
 ---- Eric Depasse : 0479… (grand)
 [pied entreprise][pied KYW]

Index réalisations   Fiche                      Service
Je cherche [une ext.]. Ici : [titre].           J'ai [inclus].
grille du type choisi  texte                    résumé | inclus + capacité
                       photos en rangée légend. photos liées (titre de réalisation)
                       [Préparer ma demande]    FAQ

Devis                 Entreprise                  Zone                 404
J'ai une …à refaire.  Vous voulez savoir […].     Mon projet est […].  J'ai [perdu la page].
formulaire | contact  réponse (équipe, dates,     réponse FAQ, adresse trois issues
méthode               capacités), engagements     horaires
```

## Test de généricité
Les cinq situations sont des inclus du client ; un autre artisan en aurait d'autres. Sans le trou dans la phrase, la page perd son mécanisme d'entrée.

## Consignes de construction et façon de les tenir
1. 25 ans : écrit seulement sur /entreprise/, rattaché à Eric Depasse ; l'entreprise a débuté en 2010.
2. Pas de « Devis gratuit » sur un bouton ; gratuité une fois par page au plus (méthode sur /devis/, FAQ sur /services/ ; aucune méthode sur les pages service).
3. Aucun délai, visite offerte, garantie ni aide : rien d'écrit.
4. Réalisations sans commune, année, surface, durée, budget : rien d'affiché, aucun chantier situé.
5. Chaque photo légendée par son sujet (actifs.json) ; voisinage de réalisations différentes : titre de la réalisation sur chacune.
6. Statut lu dans actifs.json (`phase`).
7. Longueurs cibles non gonflées.
8. Intérieurs : 480 px au plus (grenier 360, mur 640).
9. Aucun visage ni silhouette : Personne.astro sans photo.
10. Aucun compteur, note, étoile, icône d'outil.
11. annexe-05 et neuf-01 : vignettes de 320 px au plus sur l'accueil (toutes les vignettes de l'accueil sont bornées).
12 et 13. Cinq situations = inclus réels, photos du service de la situation (src/data/situations.ts).
14. Ni écran partagé, ni panneau latéral, ni cartes empilées, ni épinglage.
15. Trou : role="button" avec aria-haspopup="listbox", aria-expanded, options aux flèches, Entrée, Échap ; zone en aria-live. (Un span, pas un <button>, pour que le groupe passe à la ligne dans la phrase.)
16. Les cinq réponses sont dans le HTML (toutes affichées sans JS) et suivies de liens d'ancre.
17. Photos par situation : voir situations.ts.
18. Texte clair sur lie-de-vin (#4A1631 et profond #3A1026) ; rose : soulignement et fond de bouton ; aucun framboise.
19. « Préparer ma demande » visible sans défiler à 1440×900 et 390×844.

Écart assumé avec le cahier : le sous-titre dit « voici le service… » au lieu de « la page montre… » (pas de texte qui parle du site).
