# Jury final 3 — entreprise-generale-v3-d07 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 7 < 7.2","2 F0/F1 (dont 1 des règles v3)","5 F2 design/usabilité > 2"],"note_stricte":7,"notes":{"design":7,"usabilite":7,"creativite":7,"contenu":7},"lecture_5s":{"que_fait":"Entreprise générale à Malonne : construction, rénovation et aménagements, avec devis gratuit.","services":"Rénovation et transformations ; toiture, isolation et façade ; construction neuve et gros œuvre ; extensions et annexes ; aménagements intérieurs ; aménagements extérieurs.","contact":"0479 25 26 16 et bouton « Demander un devis » dans l'en-tête, plus la page Contact.","effort":[]},"grille":{"services_visibles":"ok","hierarchie":"ok","interaction_utile":"ok","pages_structurees":"ok","finition_pro":"defaut","segment_equilibre":"ok"},"etalon":{"lecture":"en_dessous","gabarit":{"design":6.5,"creativite":7},"etalon":{"design":8,"creativite":8}},"signature_image_fixe":"tenue"}
```

Verdict : **A_REVISER** — note stricte 7 < 7,2 ; 2 F0/F1 (dont 1 des règles v3, R8) ; 5 F2 design/usabilité > 2.

## Corrections (dans l'ordre du verdict)

1. F2 contenu — « À la fin du chantier » décrit des états vus sur des photos en_cours (combles : seule renovation-03 est « fini » ; terrasses : caniveau et membrane de terrasse-07, en_cours). Intituler « Sur les dernières photos » ou retirer ces détails (src/data/travaux.ts).
2. F2 usabilité — /realisations/ à 390 et 360 : sept filtres empilés sur sept lignes (bande défilante annoncée sans effet) ; première carte à y 808-811 sur 844.
3. F3 design — Fiche combles : photos de tête sombres et floues montrées en grand (limite des sources).
4. F3 design — Accueil 1366×768 : bas du panneau de service 30 px sous la fenêtre au chargement.
5. F3 design — Pages service à deux chantiers : troisième colonne vide dans « Chantiers où ces travaux figurent ».
6. F3 technique — Images au-delà de largeur_max : garage-piscine-04 646 > 600 (1440), sanitaire-04 et terrasse-07 721 > 700 (768).
7. F3 contenu — « Réalisations voisines » complétées par d'autres services.
8. F3 usabilité — Formulaire : envoi à terminer dans la messagerie (limite du socle).
9. F3 contenu — 12 pages sous le seuil de mots (WARN page-pauvre).
10. F1 design — Accueil 1366×768 et survol 1366 : ~130 px vides entre sous-titre et composition, maison et carte coupées en bas. Remonter la grille et borner sa hauteur à la fenêtre (maison entière, liste, carte, « Voir ce service » à 1366×768 et 1440×900).
11. F2 technique — Accueil réduit : « Aménagements extérieurs » surligné alors que carte et mur sont ceux de la rénovation ; départ différent à 1440 et 1024. Un seul état actif, même départ partout.
12. F2 usabilité — /services/ à 1440 et 1024 : aucun métier nommé en entier au premier écran. Réduire l'en-tête et le ratio des photos, ou nom au-dessus de la photo.
13. F2 design — Carte de survol 1440 : photo en bande verticale. Paysage ou moitié de carte ; meilleure photo pour les extérieurs.
14. F2 design — Mini-dessins de 40-90 px illisibles (services, contact, réalisations). Agrandir et simplifier (partie active en aplat) ou retirer.
15. F2 contenu — Fiches de 188 à 246 mots, index 128 ; « Échange, Devis, Chantier » identiques partout : contrainte et solution par chantier (faits du client seuls), étapes adaptées à chaque métier.
16. F2 contenu — Photos sombres ou de chantiers non finis présentées comme réalisations (combles, accueil) : exposition, cadrage, photos de chantiers terminés à demander.
17. F2 design — Contact 1440 et « Pour quels projets » : formulaire étroit, grand blanc à droite, filets pleine largeur sous un texte en tiers de page. Deux colonnes ou largeur bornée.
18. F3 créativité — Dessin de la page service : petite illustration fixe ; l'afficher grand avec les prestations repérées.
19. F3 usabilité — Filtres de /realisations/ empilés à 390 et 360 : rangée défilante ou liste déroulante.
20. F3 usabilité — « Demander un devis » répété (en-tête, héros, étape Échange, bas de page) : retirer celui de l'étape.
21. F1 design — R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs) (CRITIQUE.md).
