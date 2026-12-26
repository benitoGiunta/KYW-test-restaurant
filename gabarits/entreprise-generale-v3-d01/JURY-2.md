# Jury 2 · entreprise-generale-v3-d01 (verdict calculé par le workflow)

- Verdict : **A_REVISER**
- Motifs : note stricte 6.8 < 7.2 ; 6 F0/F1 (dont 1 des règles v3) ; 5 F2 design/usabilité > 2
- Note stricte : 6.8 — design 6.5 · usabilité 7.5 · créativité 6.5 · contenu 6.5
- Lecture 5 s : que fait = entreprise générale à Malonne pour tous les travaux, « un seul numéro », du gros œuvre à la
  salle de bain, avec devis gratuit ; services = construction neuve et gros œuvre, extensions et annexes, rénovation et
  transformations, toiture, isolation et façade, aménagements intérieurs, aménagements extérieurs (Construire, Rénover,
  Aménager) ; contact = 0479 25 26 16 en grand (lun.-ven. 08:00-19:00) et « Demander un devis » ; effort : aucun.
- Grille : services_visibles ok · hierarchie défaut · interaction_utile ok · pages_structurees ok · finition_pro défaut ·
  segment_equilibre ok.
- Étalon : lecture « en dessous » (gabarit design 6.5 / créativité 6 ; étalon 7.5 / 7). Signature image fixe : tenue.
- Preuves : jury/p2/PREUVES.md, carte : jury/p2/CRITIQUE.md, mesures : jury/p2/controle.json.

## Verdict brut (JSON du workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.8 < 7.2","6 F0/F1 (dont 1 des règles v3)","5 F2 design/usabilité > 2"],"note_stricte":6.8,"notes":{"design":6.5,"usabilite":7.5,"creativite":6.5,"contenu":6.5},"grille":{"services_visibles":"ok","hierarchie":"defaut","interaction_utile":"ok","pages_structurees":"ok","finition_pro":"defaut","segment_equilibre":"ok"},"etalon":{"lecture":"en_dessous","gabarit":{"design":6.5,"creativite":6},"etalon":{"design":7.5,"creativite":7}},"signature_image_fixe":"tenue"}
```

## Corrections (19)

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F1 | design | Photos floues par agrandissement : `sizes="(min-width: 900px) 360px, 50vw"` figé même pour les grandes images (fichier de 480 px agrandi 1,2 à 2,7 fois, 54 cas à 1440). Pire cas annexe-03 en 1280x520 depuis 480x300 (/realisations/annexe-brique-foncee/). Aussi fiches, index des réalisations, cadre d'accueil. |
| 2 | F1 | design | Consigne de construction non tenue, actifs flous affichés en grand : annexe-01 et annexe-08 en 632x520 (fiche annexe bois), neuf-05 en 544x630 (maison brique), renovation-01/02/05 et sanitaire-06 en 416x520. |
| 3 | F2 | design | largeur_max dépassée : renovation-02 et -05 à 416 px pour 200 px max (combles) ; transformation-01 et -03 à 544 px pour 500 px max (bâtiment en pierre). |
| 4 | F2 | contenu | /services/ : « Un seul interlocuteur, de la première dalle au dernier joint » : engagement absent des données. |
| 5 | F3 | design | « Dans la même famille » : une seule carte avec un grand vide à droite (fiches annexes et combles). |
| 6 | F1 | design | Fiches réalisation : photo de tête ~1/4 de la largeur en 1440, moitié vide en 768 : la passer en grand. |
| 7 | F1 | contenu | Maison brique baie cintrée (et autres fiches) : même information dite quatre fois (accroche, paragraphe, « Ce qui a été travaillé », étapes) : garder un paragraphe court et les étapes. |
| 8 | F1 | design | /services/ : mur de texte sombre sans image, prestations collées par des points-virgules : une photo par métier et une ligne courte. |
| 9 | F2 | contenu | Pages service : bloc « De l'appel au chantier » identique sur les six pages, peu de matière propre (page-pauvre) : contenu propre au métier. |
| 10 | F2 | design | Pages service : seconde photo de « Ce que nous faisons » petite et orpheline ; même photo sur rénovation et toiture-façade : agrandir et différencier. |
| 11 | F2 | design | Accueil « Une petite équipe » : tas de sable et ouvrier de dos, grand vide en 1440 : photo lisible et section recomposée. |
| 12 | F2 | usabilite | Contact et formulaire d'accueil : « Préparer l'e-mail de ma demande » : envoi direct avec confirmation. |
| 13 | F3 | contenu | Combles aménagés : « En cours de chantier » répété sous chaque vignette, « parquet posé » face à des sols bruts. |
| 14 | F3 | design | Accueil en 768 et 390 : vignettes des services trop petites : agrandir ou retirer. |
| 15 | F3 | usabilite | /realisations/ : cinq filtres pour six métiers, rien pour toiture, isolation et façade. |
| 16 | F3 | contenu | Pied de page : « 8 h – 19 h » rejeté à droite et dans un autre format que « 08:00-19:00 ». |
| 17 | F3 | design | Bâtiment en pierre en 1440 : long défilement pour trois textes brefs : resserrer les étapes. |
| 18 | F1 | design | R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs). |
| 19 | F2 | design | R2 hiérarchie : trop de texte, de titres ou d'images par écran. |
