# Jury final 3 — entreprise-generale-v3-d08 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.2 < 7.2","8 F0/F1 (dont 1 des règles v3)","10 F2 design/usabilité > 2"],"note_stricte":6.2,"notes":{"design":6,"usabilite":6.5,"creativite":6.5,"contenu":5.5},"lecture_5s":{"que_fait":"Entreprise générale à Malonne : construction, rénovation et aménagement.","services":"Construction neuve et gros œuvre ; extensions et annexes ; rénovation et transformations ; toiture, isolation et façade ; aménagements intérieurs ; aménagements extérieurs.","contact":"0479 25 26 16 dans l'en-tête et boutons « Demander un devis ».","effort":[]},"grille":{"services_visibles":"ok","hierarchie":"defaut","interaction_utile":"defaut","pages_structurees":"ok","finition_pro":"defaut","segment_equilibre":"ok"},"etalon":{"lecture":"en_dessous","gabarit":{"design":6.5,"creativite":7},"etalon":{"design":8,"creativite":7.5}},"signature_image_fixe":"tenue"}
```

- Verdict : **A_REVISER** — note stricte 6.2 (seuil 7.2).
- Motifs : note stricte 6.2 < 7.2 ; 8 F0/F1 (dont 1 des règles v3) ; 10 F2 design/usabilité > 2.
- Notes : design 6, usabilité 6,5, créativité 6,5, contenu 5,5. Étalon : en dessous (gabarit design 6,5 / créativité 7 ; étalon 8 / 7,5). Signature image fixe : tenue.
- Grille : services visibles ok ; hiérarchie défaut ; interaction utile défaut ; pages structurées ok ; finition pro défaut ; segment équilibré ok.
- Lecture 5 s : que fait = entreprise générale à Malonne (construction, rénovation, aménagement) ; services = les six services ; contact = 0479 25 26 16 dans l'en-tête et « Demander un devis » ; effort : aucun.

## Corrections (dans l'ordre du verdict)

| # | Niveau | Nature | Quoi |
| --- | --- | --- | --- |
| 1 | F1 | contenu | Fiches « Les travaux réalisés » : annexe bois (« Annexe bardée… » sous Aménagements extérieurs), garage-piscine (ligne de catalogue terrasse), maison en brique (ligne de catalogue maçonnerie), combles (même paragraphe de légendes sous deux services). N'écrire que les ouvrages vus, sous le bon service, sans doublon. |
| 2 | F2 | design | Fiche garage et piscine, séquence : garage-piscine-04 (720×405, lmax 600) en cover dans un cadre 650×630, floue. Cadre au ratio de la source, borné à lmax. |
| 3 | F2 | design | Fiche combles, « En photos » : vignettes minuscules dans de grands aplats. Retirer ou intégrer au texte. |
| 4 | F2 | design | /services/ à 900 px : mots coupés dans les listes en deux colonnes. Une colonne sous 1024. |
| 5 | F2 | usabilite | Accueil 1366×768 : panneau de zone à 731 px, sous la flottaison, sans défilement (R4). |
| 6 | F2 | contenu | Accueil : section garanties (BCE, capacités entrepreneuriales) absente. |
| 7 | F2 | contenu | Accueil : « Eric Depasse » / « Eric » trois fois dans la même section (R2). |
| 8 | F2 | contenu | Pages service extensions, toiture-façade, extérieur : « La partie … est revenue en photo dans le trait » décrit le procédé. |
| 9 | F3 | design | Accueil 1440×900 : le clic sur le bouton de la photo remonte le titre de ~64 px. |
| 10 | F3 | technique | transformation-03 à 627 px pour lmax 500 (rénovation, toiture-façade). |
| 11 | F3 | contenu | 14 WARN page-pauvre ; à laisser sans donnée nouvelle. |
| 12 | F0 | contenu | Combles : deux services portent le même paragraphe de légendes (même procédé sur la salle de bain) ; annexe bois : Aménagements extérieurs décrit par « Annexe bardée… ». Une phrase propre par service et par chantier. |
| 13 | F1 | technique | /services/ à 900 : mots coupés ; une colonne sous ~1100 px, pas de coupure dans les mots. |
| 14 | F1 | usabilite | Zones à 1366×768 : panneau coupé sous l'écran ; le poser sur l'image ou borner la hauteur de l'image. |
| 15 | F1 | contenu | Pages service : phrase de procédé ; écrire « Sur ce chantier, nous avons posé… » ; renommer « L'annexe au trait : une partie par service ». |
| 16 | F1 | contenu | Vignette « Combles aménagés » presque noire (réalisations, rénovation, intérieur). |
| 17 | F1 | design | Combles, « En photos » : reprendre la grille pleine largeur de la fiche salle de bain. |
| 18 | F2 | usabilite | Accueil : trois « + » sans nom ; « chaque partie » ne couvre que 3 des 6 services. |
| 19 | F2 | contenu | H1 « ce que nous construisons » ; proposer « Construire, rénover, aménager à Malonne ». |
| 20 | F2 | design | Passage au trait : maison voisine en trois rectangles, preuve photo presque disparue. |
| 21 | F2 | contenu | La même annexe sert au héros, aux trois pages service, à leurs chantiers et à la liste ; illustrer toiture et extérieur avec d'autres chantiers. |
| 22 | F2 | usabilite | Réalisations à 390/360 : sept filtres empilés ; rangée défilante ou liste déroulante. |
| 23 | F2 | design | Accueil 390/360 : pastille « Voir quel service… » sur le haut de la photo ; la placer sous l'image. |
| 24 | F2 | usabilite | Formulaire : prépare seulement un e-mail ; « Copier ma demande » et numéro à côté du bouton. |
| 25 | F2 | contenu | /services/ : sommaire puis titres identiques ; « Annexes et garages » puis puces « Annexes », « Garages ». |
| 26 | F3 | contenu | Accueil : « devis gratuit, clair et détaillé » répété, « présent chaque jour » répété. |
| 27 | F3 | design | Confirmation d'envoi : cadre noir de focus sur le titre. |
| 28 | F3 | design | Garage et piscine : grands vides dans la séquence à 1440 et 1024. |
| 29 | F3 | contenu | 404 : « Rien à décalquer ici » → « Page introuvable ». |
| 30 | F1 | design | R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs). |
| 31 | F2 | design | R2 hiérarchie : trop de texte, de titres ou d'images par écran. |
| 32 | F2 | creativite | R4 interaction sans bénéfice ou mal placée. |
