# JURY-2 · entreprise-generale-v3-d08 (verdict calculé par le workflow, passe p2)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.35 < 7.2","6 F0/F1 (dont 1 des règles v3)","7 F2 design/usabilité > 2"],"note_stricte":6.35,"notes":{"design":6,"usabilite":7,"creativite":6.5,"contenu":5.5},"lecture_5s":{"que_fait":"Entreprise générale à Malonne : elle construit, rénove et aménage.","services":"Construction neuve et gros œuvre, extensions et annexes, rénovation et transformations, toiture-isolation-façade, aménagements intérieurs, aménagements extérieurs.","contact":"0479 25 26 16 et bouton « Demander un devis » dans l'en-tête.","effort":[]},"grille":{"services_visibles":"ok","hierarchie":"defaut","interaction_utile":"ok","pages_structurees":"ok","finition_pro":"defaut","segment_equilibre":"ok"},"etalon":{"lecture":"en_dessous","gabarit":{"design":6.5,"creativite":7},"etalon":{"design":8,"creativite":8}},"signature_image_fixe":"tenue"}
```

Verdict : **A_REVISER** — note stricte 6,35 (< 7,2) ; 6 F0/F1 (dont 1 des règles v3) ; 7 F2 design/usabilité (> 2).
Notes : design 6 · usabilité 7 · créativité 6,5 · contenu 5,5. Étalon : en dessous (gabarit 6,5 / 7 contre 8 / 8).

## Corrections (recopiées du verdict)

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F0 | contenu | /services/ (services.astro l. 64) : « Entreprise Depasse vous rappelle pour en parler et préparer le devis. » Promesse inventée. Retirer. |
| 2 | F2 | design | Photos plus larges que leur largeur utile à 1440 (transformation-03, sanitaire-08, renovation-02/-05, neuf-01, sanitaire-04). |
| 3 | F2 | design | /services/ : photos de cartes plus étroites que leur colonne, bande blanche à droite. |
| 4 | F2 | contenu | Pages sous la longueur du cahier (fiches 162-212, services 169-238, index 135). Ne rien inventer. |
| 5 | F3 | design | 1366×768 / 1280×720 : ouvrir un repère fait défiler, h1 sous l'en-tête. |
| 6 | F3 | design | Terrasse rallumée peu distincte du trait. |
| 7 | F3 | usabilite | Deux « Demander un devis » pleins au premier écran. |
| 8 | F3 | contenu | Étape Devis : « chiffrage poste par poste » plus précis que les données. |
| 9 | F0 | contenu | Fiches : « Le travail relève de extensions / de aménagements… » ; « garages » sur l'annexe. Supprimer la phrase. |
| 10 | F1 | design | Fiche annexe-bois-terrasse : héros = dessin au trait ; mettre la photo en héros, trait en option. |
| 11 | F1 | contenu | Services extensions, toiture-facade, extérieur : même dessin d'annexe en seul visuel ; vraie photo propre à chaque service. |
| 12 | F1 | design | Accueil en mouvement réduit : photo + dessin en vignettes, cartouche ouvert d'office ; photo seule, cartouche fermé. |
| 13 | F2 | design | interaction-zones : trait grossier, fenêtres flottantes, photo délavée. Redessiner ou surligner sur la photo. |
| 14 | F2 | usabilite | Repères « + » sans nom, bouton obscur, 3 services sur 6, cartouche sous la flottaison. |
| 15 | F2 | design | Accueil 1366 : appels flottants non alignés, devis en double, titre « ce que nous construisons ». |
| 16 | F2 | contenu | « Capacités enregistrées pour ces travaux » + liste brute. Retirer ou fondre. |
| 17 | F2 | contenu | Bloc Échange/Devis/Chantier, FAQ et phrase Eric Depasse identiques partout. |
| 18 | F2 | contenu | Fiches : « Le projet » en une ligne, photos sans légende. |
| 19 | F2 | design | Fiche combles : héros sur 40 % de la largeur, photos sombres. |
| 20 | F3 | design | Bande pâle au bord de la photo de salle de bain. |
| 21 | F3 | design | Suite de chantier : un écran par étape, « Autres vues » à une vignette. |
| 22 | F3 | contenu | Libellés des cartes de carrousel ≠ libellés de l'index. Unifier. |
| 23 | F1 | design | R8 finition amateur : site cru (CRITIQUE.md). |
| 24 | F2 | design | R2 hiérarchie : trop de texte, titres ou images par écran (CRITIQUE.md). |

Preuves : `jury/p2/PREUVES.md`, carte : `jury/p2/CRITIQUE.md`, contrôle : `jury/p2/controle.json` (0 FAIL, 17 WARN).
