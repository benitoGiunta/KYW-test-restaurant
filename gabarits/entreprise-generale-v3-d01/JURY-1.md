# Jury 1 · entreprise-generale-v3-d01 (verdict calculé par le workflow)

- Verdict : **A_REVISER**
- Motifs : note stricte 6.75 < 7.2 ; 8 F0/F1 (dont 1 des règles v3) ; 10 F2 design/usabilité > 2
- Note stricte : 6.75 — design 6.5 · usabilité 7.5 · créativité 6.5 · contenu 6
- Lecture 5 s : que fait = entreprise générale à Malonne (construction, rénovation, aménagement) ; services = les six ;
  contact = 0479 25 26 16, « Demander un devis », menu Contact ; effort : aucun.
- Grille : services_visibles ok · hierarchie défaut · interaction_utile ok · pages_structurees ok · finition_pro défaut ·
  segment_equilibre défaut.
- Étalon : lecture « proche » (gabarit design 7 / créativité 6.5 ; étalon 7.5 / 7). Signature image fixe : tenue.
- Preuves : jury/p1/PREUVES.md, carte : jury/p1/CRITIQUE.md, mesures : jury/p1/controle.json.

## Verdict brut (JSON du workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.75 < 7.2","8 F0/F1 (dont 1 des règles v3)","10 F2 design/usabilité > 2"],"note_stricte":6.75,"notes":{"design":6.5,"usabilite":7.5,"creativite":6.5,"contenu":6},"grille":{"services_visibles":"ok","hierarchie":"defaut","interaction_utile":"ok","pages_structurees":"ok","finition_pro":"defaut","segment_equilibre":"defaut"},"etalon":{"lecture":"proche","gabarit":{"design":7,"creativite":6.5},"etalon":{"design":7.5,"creativite":7}},"signature_image_fixe":"tenue"}
```

## Corrections (30)

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F0 | contenu | FAQ « Et le permis ? » : engagement absent des données (services extensions, construction neuve ; fiches garage-piscine, maison à baie cintrée) : retirer. |
| 2 | F1 | contenu | Légendes du cadre d'accueil = première ligne « inclus », contredisent la photo (toiture EPDM / transformation-02 ; terrassement / neuf-01 ; grange / transformation-04). |
| 3 | F1 | contenu | Fiches : texte alternatif affiché en légende (R11). |
| 4 | F1 | contenu | FAQ « La TVA peut-elle être réduite ? » : information fiscale absente des données : retirer. |
| 5 | F2 | contenu | « Chantiers de ce type » montre d'autres types : filtrer par type ou renommer. |
| 6 | F2 | design | En-tête /realisations/ : paragraphe méta avec comptage : supprimer. |
| 7 | F3 | design | Vide colonne numéro accueil ; cartes orphelines « D'autres vues » ; fiche pierre sans photo en tête. |
| 8 | F3 | design | Annexe en brique foncée (5 vues gros œuvre) : Sequence conviendrait. |
| 9 | F3 | usabilité | Précédent / Suivant grisés sous deux cartes. |
| 10 | F0 | contenu | Survol Toiture : « Toiture plate, couverture EPDM » sur un pignon en isolation. |
| 11 | F0 | contenu | Survol Construction neuve : « Terrassement… » sous une façade en brique. |
| 12 | F1 | design | Fiches pierre et baie cintrée : aucune photo au premier écran. |
| 13 | F2 | design | Héros services : petite image portrait + aplat vide. |
| 14 | F2 | design | Pages service sans relief : photo de chantier dans le corps, déroulé en vraie séquence. |
| 15 | F2 | design | Salle de bain = photo au repos et première carte : ouvrir sur maison/extension/rénovation. |
| 16 | F2 | usabilité | Précédent / Suivant grisés : masquer quand rien ne défile. |
| 17 | F2 | contenu | Paragraphe de comptage de /realisations/ : supprimer, remonter la grille. |
| 18 | F2 | design | « Demander un devis » dans l'étape 1 de la séquence : retirer. |
| 19 | F2 | design | Équipe : trois lignes sans image : photo de l'équipe au travail. |
| 20 | F2 | design | Séquence des fiches : grands vides, resserrer, agrandir le cadre. |
| 21 | F2 | design | Photo de douche en vitrine, combles ternes : vues d'ensemble, éclaircir. |
| 22 | F3 | usabilité | Champs du formulaire peu visibles : renforcer la bordure. |
| 23 | F3 | design | « Étape 1 sur 3 », « 1/4 · En cours » : retirer les compteurs. |
| 24 | F3 | contenu | TVA et bloc en trois étapes répétés de page en page. |
| 25 | F3 | design | Filet rouge au repos sur la 5e ligne ; atténuation trop forte. |
| 26 | F3 | design | Vide colonne de droite accueil : remonter la zone. |
| 27 | F3 | usabilité | Filtres de /realisations/ : ordre des services, toiture/façade. |
| 28 | F1 | design | R8 finition amateur : site cru. |
| 29 | F2 | design | R2 hiérarchie : trop de texte, de titres ou d'images par écran. |
| 30 | F2 | contenu | R10 un segment domine la page. |
