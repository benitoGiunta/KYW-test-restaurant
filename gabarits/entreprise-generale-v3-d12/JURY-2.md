# Jury 2 — entreprise-generale-v3-d12 (verdict calculé par le workflow)

Verdict : **A_REVISER**
Note stricte : **6.45** (design 6, usabilité 7.5, créativité 6, contenu 6)

Motifs :
- note stricte 6.45 < 7.2
- 4 F0/F1 (dont 1 des règles v3)
- 13 F2 design/usabilité > 2

Lecture en 5 s :
- que fait : Entreprise générale à Malonne depuis 2010 : construction, rénovation et aménagements, du gros œuvre à la terrasse.
- services : Construction neuve et gros œuvre, extensions et annexes, rénovation et transformations, toiture, isolation et façade, aménagements intérieurs, aménagements extérieurs.
- contact : 0479 25 26 16 et bouton « Demander un devis », dans l'en-tête et dans le héros.
- effort : aucun.

Grille : services_visibles ok · hiérarchie ok · interaction_utile ok · pages_structurees ok · finition_pro **défaut** · segment_equilibre ok.
Étalon : en dessous (gabarit design 6.5 / créativité 6 ; étalon 8 / 6.5). Signature image fixe : **non tenue**.

## Corrections (ordre du verdict)

1. F1 design — Signature non tenue : la révision 1 a supprimé la bande de service qui s'agrandit au centre (concept.signature, v3.signature majeure, composant BandesServices, consignes). Aux positions 0, 50 et 100 %, aucune bande ne change ; seul le survol modifie le filet, la photo et le lien. La rétablir sans cacher le résumé ni le lien (par exemple la photo seule qui grandit).
2. F2 design — Les six services sont listés deux fois de suite sur l'accueil (index dans l'aplat bleu du héros, puis les six bandes).
3. F2 design — Premier écran à 390 sans photo (elle commence à y=812 sur 844) et presque sans photo à 768. Le cahier demandait la photo en 4:5 puis le bloc bleu dessous. La photo mobile fait 390x557, car aspect-ratio 3/2 est sans effet face à height.
4. F2 design — Sous 900 px, les bandes de service ont un voile bleu lourd (0,86 à 0,74 sur plus de la moitié de la hauteur) : les photos se lisent mal.
5. F2 design — Séquences (grange sur l'accueil, fiches) à 1440 : une grande colonne blanche avec un seul mot par étape et des étapes inactives très pâles.
6. F2 technique — Photos servies trop petites pour leur cadre (object-fit cover, sizes choisi sur la largeur) : séquences garage-piscine x1,5 à x1,66 et transformation-02 x1,48 à 1440 et 1024 ; à 390, terrasse-03 x1,98, bandes et en-têtes x1,3 à x1,55.
7. F3 usabilité — /services/renovation/ : « Des chantiers de ce type » montre « Combles aménagés », étiqueté Aménagement intérieur.
8. F3 design — Galerie des combles en petites vignettes sombres avec un grand vide à droite ; coordonnées de /contact/ très espacées à 1440 et 1024.
9. F3 contenu — 14 pages services et fiches sous 250 mots (WARN page-pauvre), toutes au-dessus de 100.
10. F1 design — planche-accueil-normal-pleine.jpg : le voile bleu couvre les six photos de service (extérieurs, intérieurs et rénovation presque illisibles). Limiter le dégradé à la zone de texte, laisser au moins 60 % de la photo sans teinte et recadrer sur l'ouvrage.
11. F1 design — planche-realisations-salle-de-bain-sous-toiture-normal-pleine.jpg : le héros ne montre qu'un coin de baignoire et un mur sous un voile. Prendre la vue d'ensemble sous toiture (3e photo de « En images ») avec un point focal réglé, et revoir de même les autres héros.
12. F2 design — accueil-haut-1366x768.jpg et planche-accueil-normal-pleine.jpg : la photo du héros est molle et ne montre qu'une terrasse (lecture « aménagement de jardin ») ; à 390 et 360 aucune photo au premier écran. Prendre une photo nette de bâtiment (annexe bardée bois ou maison en brique) et la remonter sur mobile.
13. F2 usabilité — accueil-haut-1366x768.jpg : les six noms de services du héros ne ressemblent pas à des liens. Ajouter flèche ou soulignement et un survol animé.
14. F2 design — planche-contact-normal-pleine.jpg : à 1440 et 1024, « Nous joindre » est étiré sur la hauteur du formulaire, avec de grands vides entre les lignes. Empiler les coordonnées en haut.
15. F2 design — planche-accueil-normal-pleine.jpg et planche-realisations-batiment-en-pierre-normal-pleine.jpg : les étapes inactives sont si pâles que « Voir le chantier » et « Demander un devis » paraissent désactivés. Garder les boutons à pleine opacité et sortir le devis de l'étape « Au départ ».
16. F2 design — accueil-etapes-grange-1440.jpg : le cadre photo change de taille et de place d'une étape à l'autre (portrait, paysage, portrait). Imposer un cadre fixe au même cadrage.
17. F2 contenu — accueil-etapes-grange-1440.jpg : sur l'accueil, les trois étapes n'ont qu'un titre. Ajouter une phrase par étape disant ce qui a été fait.
18. F2 contenu — planche-services-extensions-normal-pleine.jpg et planche-services-interieur-normal-pleine.jpg : « De l'échange au chantier » est identique partout, « Pour quels projets » se réduit à « Annexes, Garages » et la FAQ a une seule question. Ajouter du contenu propre à chaque métier.
19. F2 usabilité — planche-realisations-normal-pleine.jpg : sept filtres s'empilent et prennent presque un écran à 390 et 360. Passer en rangée défilante ou en liste déroulante.
20. F2 design — planche-services-renovation-normal-pleine.jpg : « Bon à savoir » et « Des chantiers de ce type » laissent un tiers à la moitié de la largeur vide à 1440. Faire remplir la grille.
21. F2 design — planche-realisations-normal-pleine.jpg : une annexe inachevée (étais rouges, baies vides) est mise en grand, et deux des trois grandes vignettes sont des extensions. Mettre en avant des ouvrages finis et variés.
22. F2 usabilité — controle.json (formulaires) : l'envoi ne fait que préparer un e-mail, la demande se perd sans messagerie configurée. Prévoir un envoi direct.
23. F3 design — accueil-haut-1366x768.jpg : « œuvre » reste seul en 2e ligne et désaligne les colonnes ; le filet sous le H1 touche le bord droit mais pas le gauche.
24. F3 design — planche-accueil-normal-pleine.jpg : à 768, la liste des services n'occupe que la moitié gauche du bloc bleu. Passer à deux ou trois colonnes.
25. F3 design — planche-realisations-batiment-en-pierre-normal-pleine.jpg : titre de héros aligné à droite à 1440 et 1024, à gauche ailleurs. Aligner à gauche.
26. F1 design — R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs) (CRITIQUE.md).

Preuves : `jury/p2/PREUVES.md`, carte du critique : `jury/p2/CRITIQUE.md`, contrôle : `jury/p2/controle.json`.
