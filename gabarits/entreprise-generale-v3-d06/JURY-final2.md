# Jury final 2 — entreprise-generale-v3-d06 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 7.1 < 7.2","4 F0/F1 (dont 1 des règles v3)","6 F2 design/usabilité > 2"],"note_stricte":7.1,"notes":{"design":7,"usabilite":7.5,"creativite":7,"contenu":6.5},"lecture_5s":{"que_fait":"Entreprise générale à Malonne : construction, rénovation et aménagements, du gros œuvre aux finitions.","services":"Rénovation et transformations ; toiture, isolation et façade ; construction neuve et gros œuvre ; extensions et annexes ; aménagements intérieurs ; aménagements extérieurs.","contact":"0479 25 26 16 (en-tête et sous le titre), bouton « Demander un devis », entrée Contact.","effort":[]},"grille":{"services_visibles":"ok","hierarchie":"ok","interaction_utile":"ok","pages_structurees":"ok","finition_pro":"defaut","segment_equilibre":"ok"},"etalon":{"lecture":"en_dessous","gabarit":{"design":7,"creativite":6.5},"etalon":{"design":8.5,"creativite":8}},"signature_image_fixe":"tenue"}
```

- **Verdict** : A_REVISER
- **Motifs** : note stricte 7.1 < 7.2 ; 4 F0/F1 (dont 1 des règles v3) ; 6 F2 design/usabilité > 2
- **Note stricte** : 7.1 (design 7, usabilité 7.5, créativité 7, contenu 6.5)
- **Grille** : finition_pro en défaut (R8) ; le reste ok
- **Étalon** : en dessous (gabarit design 7 / créativité 6.5 ; étalon 8.5 / 8)

## Corrections (dans l'ordre du verdict)

| # | Niveau | Nature | Quoi |
| --- | --- | --- | --- |
| 1 | F1 | design | Galeries « En photos » minuscules dans une grille large, grands vides : combles-amenages (320 et 200 px à 1440) et annexe-bois-terrasse (~320 px). Défaut commun 3 de la revue, non traité. |
| 2 | F2 | design | Vignette et photo de Rénovation et transformations sur /services/ (transformation-07) : pièce en chantier, cartons et câbles au sol. |
| 3 | F2 | contenu | « Eric Depasse » deux fois à l'accueil (h2 et paragraphe) ; « dirigeant une fois par page » non tenu (R2). |
| 4 | F3 | design | Accueil : photo d'équipe garage-piscine-04 affichée à 666x416 pour une largeur_max de 600. |
| 5 | F3 | design | renovation-03 sombre et molle en carte de réalisation (412x514 sur /realisations/). |
| 6 | F3 | design | Fiche garage-et-piscine : galerie 2x2 aux cadres inégaux, sans ordre lisible des étapes (R5). |
| 7 | F3 | usabilite | Formulaire mailto : aucune réception simulée ; décision sur le socle en attente. |
| 8 | F3 | contenu | 10 pages sous le seuil de mots (WARN page-pauvre) : données nulles au dossier. |
| 9 | F1 | contenu | Fiches chantier (181 à 222 mots) : liste de travaux puis conseils génériques, sans histoire. Ajouter commune, année, durée, état de départ, difficulté, solution, résultat. |
| 10 | F1 | design | Photos faibles (terrasse voilée, combles et terrasses ternes, gros plan de lames pour la toiture, pièce avec gravats, héros banal). Retoucher lumière et netteté ; vues finies et larges pour les héros. |
| 11 | F2 | design | Galeries « En photos » bancales (dernière image orpheline et plus petite ; bâtiment en pierre : deux tailles, une légende, pas d'« après »). Grille à ratio unique, dernière image étendue, légendes Avant / Pendant / Après. |
| 12 | F2 | contenu | Questions hors sujet (« Faut-il un permis ? » sur maison neuve ; Aménagements intérieurs parle d'annexe). Réponses propres ou retrait du bloc. |
| 13 | F2 | design | Vides à 1440 : « Le chantier » dans le tiers gauche ; « Chantiers de ce métier » à deux cartes laisse un tiers vide. |
| 14 | F2 | usabilite | Accueil à 390/360 : services d'aménagement au 3e écran (grandes photos intercalées). |
| 15 | F2 | technique | Aplats 1440x900 et 1280x720, 4e position : bandeau « Aménager » pâlit jusqu'à l'illisible ; à 1280x720, 3e position, coupe « Demander un devis ». |
| 16 | F2 | usabilite | « Préparer l'e-mail » laisse l'envoi au visiteur. Envoyer réellement, avec accusé de réception. |
| 17 | F2 | usabilite | /realisations/ : pas de filtre « Toiture, isolation et façade » ; libellés de métier différents (« Extension » / « Extensions et annexes »). |
| 18 | F2 | contenu | Section Eric Depasse : cinq valeurs abstraites ; faits vérifiables ou avis. |
| 19 | F3 | design | Accueil 1366x768 : « Rénover » a grands titres et descriptions, les quatre autres deux lignes serrées ; H2 de service concurrencent le H1. |
| 20 | F1 | design | R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs). |
