# Jury final 2 · entreprise-generale-v3-d11 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.65 < 7.2","5 F0/F1","8 F2 design/usabilité > 2"],"note_stricte":6.65,"notes":{"design":6.5,"usabilite":7,"creativite":6.5,"contenu":6.5},"lecture_5s":{"que_fait":"Entreprise générale à Malonne : construction, rénovation et aménagements, de Malonne au Brabant wallon.","services":"Construction neuve et gros œuvre ; extensions et annexes ; rénovation et transformations ; toiture, isolation et façade ; aménagements intérieurs ; aménagements extérieurs.","contact":"0479 25 26 16, info@entreprise-depasse.be, bouton « Demander un devis ».","effort":[]},"grille":{"services_visibles":"ok","hierarchie":"defaut","interaction_utile":"ok","pages_structurees":"ok","finition_pro":"ok","segment_equilibre":"ok"},"etalon":{"lecture":"en_dessous","gabarit":{"design":7,"creativite":6.5},"etalon":{"design":8,"creativite":7.5}},"signature_image_fixe":"tenue"}
```

Verdict : **A_REVISER**. Motifs : note stricte 6,65 < 7,2 ; 5 F0/F1 ; 8 F2 design/usabilité > 2.
Notes : design 6,5 · usabilité 7 · créativité 6,5 · contenu 6,5. Étalon : en dessous (gabarit 7 / 6,5 ; étalon 8 / 7,5).
Signature en image fixe : tenue. Grille : hiérarchie en défaut, le reste ok.

## Corrections (recopiées du verdict calculé)

1. F1 usabilité : formulaire de / et /contact/ « Votre e-mail est prêt : il reste à l'envoyer » (socle Formulaire.astro, décision de la session mère attendue).
2. F2 design : carte unique « Dans le même service » à colonne de texte vide aux deux tiers (combles, maison-brique, garage, 1024-1440) ; « Autres vues » du garage, tiers de rangée vide ; à 768, photos verticales de la suite par étapes (bâtiment en pierre), tiers de bande nuit.
3. F2 design : photos agrandies et molles (sizes calculé sur la largeur pour un cadrage cover) : têtes de fiches à 1024 x1,25 à x1,64, services à 1024 x1,27 à x1,31, héros d'accueil à 768 x1,32.
4. F3 usabilité : /realisations/ à 390 et 360, « Rénover » et « Aménager » hors écran.
5. F3 usabilité : registre en cartes à filtres au lieu du tableau (arbitrage du jury 1).
6. F3 design : BCE absent de la case bleu nuit (arbitrage du jury 1).
7. F3 contenu : « Choisissez un verbe ou un service » ; légendes descriptives ; « Combles aménagés » sur Rénovation ; longueurs sous le cahier.
8. F1 usabilité : services sans affordance (survol identique au repos) : ligne entière cliquable, flèche au repos, fond ou photo au survol.
9. F1 design : héros d'accueil (terre, blocs nus, pavage sous ciel gris) : ouvrages finis et forts.
10. F1 usabilité : envoyer réellement depuis le formulaire.
11. F1 contenu : annexe-bois-terrasse (125 mots) : commune, besoin, contrainte, solution, résultat, durée ; retirer « Autres travaux du même service ».
12. F2 design : carte « Dans le même service » à 1440 et 1024 : centrer et agrandir le texte, ou carte verticale.
13. F2 technique : carré sombre parasite, carte « Combles aménagés » (salle de bain sous toiture, 1440).
14. F2 design : suite par étapes du garage : image ~560 px en haut, reste vide ; agrandir, centrer, raccourcir la course.
15. F2 design : navigation de l'accueil flottante, ~300 px de vide à droite.
16. F2 design : fiches, retirer le surtitre « Construire / Aménager », lien de service courant à côté du H1, raccourcir les « Pendant : ».
17. F2 usabilité : 11 boutons de filtre pour 9 chantiers ; une seule rangée (les trois verbes).
18. F2 contenu : phrases de devis et FAQ identiques d'un service à l'autre ; réponses propres à chaque métier.
19. F2 créativité : grange avant/après en moment signature (comparaison dans le cartouche, reprise sur l'accueil).
20. F3 design : orphelins 2 + 1 à 768 (services extérieur, construction neuve) ; « Autres vues » tiers vide à 1440.
21. F3 usabilité : puce « Construction neuve et gros o… » coupée à 390 / 360.
22. F3 design : accueil à 390 / 360, premier écran sans photo.
23. F2 design : R2 hiérarchie, trop de texte, de titres ou d'images par écran (CRITIQUE.md).
