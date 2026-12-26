# JURY final3 — entreprise-generale-v3-d04 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.6 < 7.2","4 F0/F1 (dont 1 des règles v3)","7 F2 design/usabilité > 2"],"note_stricte":6.6,"notes":{"design":6,"usabilite":7.5,"creativite":6.5,"contenu":6.5},"grille":{"services_visibles":"ok","hierarchie":"defaut","interaction_utile":"ok","pages_structurees":"ok","finition_pro":"defaut","segment_equilibre":"ok"},"etalon":{"lecture":"en_dessous","gabarit":{"design":6.5,"creativite":6.5},"etalon":{"design":8,"creativite":7}},"signature_image_fixe":"tenue"}
```

- Verdict : **A_REVISER** — note stricte 6.6 < 7.2 ; 4 F0/F1 (dont 1 des règles v3) ; 7 F2 design/usabilité > 2.
- Notes : design 6, usabilité 7.5, créativité 6.5, contenu 6.5. Étalon : en dessous (gabarit 6.5/6.5, étalon 8/7).
- Lecture 5 s : que fait = DEPASSE, entreprise générale à Malonne (construit, rénove, aménage des maisons) ; services = six métiers listés ; contact = 0479 25 26 16 et « Demander un devis » dans l'en-tête ; effort : aucun.
- Grille : hiérarchie en défaut, finition pro en défaut ; le reste ok. Signature image fixe : tenue.

## Corrections (copie du verdict)

| # | Niveau | Nature | Quoi |
| --- | --- | --- | --- |
| 1 | F0 | contenu | Fiche combles (renovation-02) : « Une pièce gagnée » / « Une pièce de plus sous la toiture, qui n'existait pas avant les travaux » sans source (src/data/chantiers.ts l. 32 et 65). |
| 2 | F2 | contenu | Fiche combles : « Murs enduits et parquet stratifié finissent les pièces » alors que les photos sont majoritairement en_cours. |
| 3 | F2 | contenu | Accueil, « L'entreprise » : « Eric Depasse » trois fois (R2) et redite. |
| 4 | F2 | design | Consigne 1 / premier_ecran non suivis à la lettre (retraits demandés par des jurys précédents : cahier à amender). |
| 5 | F3 | design | Section « engagements : cinq titres en une ligne » remplacée par « L'entreprise ». |
| 6 | F3 | design | Pages service à 1440 : moitié droite de « Pour quels projets » vide (toiture) ; galerie combles en vignettes 200 px. |
| 7 | F3 | technique | Aménagements intérieurs à 768 : sanitaire-04 à 721 px pour un plafond de 700. |
| 8 | F3 | technique | 13 pages sous le seuil de mots (WARN page-pauvre). |
| 9 | F1 | contenu | Couverture de la rénovation (bâtiment en pierre) : isolant et bâche ; mettre la façade finie en héros et vignette, isolation dans « pendant les travaux ». |
| 10 | F1 | design | Service toiture-façade : moitié droite de « Pour quels projets » vide (1440 et 1024). |
| 11 | F2 | design | Galeries combles / annexe bois / bâtiment en pierre : petites vignettes calées à gauche ; paires en deux colonnes pleine largeur. |
| 12 | F2 | usabilite | Contact : H1 « Entreprise Depasse » ; faire de « Demander un devis » le titre unique, raccourcir le bandeau. |
| 13 | F2 | design | Fiche combles : bloc brun, deux photos sombres, tiers droit vide, lien « Service » collé en bas. |
| 14 | F2 | contenu | Bâtiment en pierre : « Avant et pendant les travaux » montre l'avant et le fini. |
| 15 | F2 | contenu | Services : « Comment se passe le chantier » identique partout, 3e étape recopie la liste. |
| 16 | F2 | design | Accueil 1366×768 / 1280×720 : bande des services coupe la maison, panneau du nom masque le tiers gauche. |
| 17 | F2 | creativite | Séquence coffrage → façade enfouie dans une fiche ; la montrer à l'accueil. |
| 18 | F2 | usabilite | Contact : « il reste à l'envoyer » (messagerie) ; envoyer depuis le formulaire + confirmation. |
| 19 | F2 | contenu | Fiches réalisations 168-200 mots, sans commune, année, durée, contrainte. |
| 20 | F3 | usabilite | Menu 390 : lister les six métiers sous « Services ». |
| 21 | F3 | design | Accueil 1440 : moitié gauche de l'en-tête vide, nom au défilement seulement. |
| 22 | F3 | contenu | Photos d'intérieur sombres et basse définition. |
| 23 | F3 | design | Garage et piscine (768) : « Les fondations » plus étroite. |
| 24 | F3 | contenu | 404 : « Pas d'enseigne ici » → « Page introuvable ». |
| 25 | F1 | design | R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs). |
| 26 | F2 | design | R2 hiérarchie : trop de texte, de titres ou d'images par écran. |

Preuves et carte du critique : `jury/final2/PREUVES.md`, `jury/final2/CRITIQUE.md`. Révision : `REVISION-final3.md`.
