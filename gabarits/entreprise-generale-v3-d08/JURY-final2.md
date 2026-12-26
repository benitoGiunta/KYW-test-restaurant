# Jury final 2 — entreprise-generale-v3-d08 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.2 < 7.2","8 F0/F1 (dont 2 des règles v3)","8 F2 design/usabilité > 2"],"note_stricte":6.2,"notes":{"design":6,"usabilite":6,"creativite":7,"contenu":6},"etalon":{"lecture":"en_dessous","gabarit":{"design":6.5,"creativite":7},"etalon":{"design":8,"creativite":7.5}},"signature_image_fixe":"tenue","grille":{"services_visibles":"ok","hierarchie":"ok","interaction_utile":"ok","pages_structurees":"defaut","finition_pro":"defaut","segment_equilibre":"ok"}}
```

- Verdict : **A_REVISER** — note stricte 6.2 (seuil 7.2).
- Motifs : note stricte 6.2 < 7.2 ; 8 F0/F1 (dont 2 des règles v3) ; 8 F2 design/usabilité > 2.
- Notes : design 6, usabilité 6, créativité 7, contenu 6. Étalon : en dessous (gabarit design 6.5 / créativité 7 ; étalon 8 / 7.5).
- Lecture 5 s : que fait = entreprise générale à Malonne (construire, rénover, aménager) ; services = six services en trois groupes ; contact = 0479 25 26 16 et « Demander un devis » ; effort : aucun.

## Corrections (dans l'ordre du verdict)

| # | Niveau | Nature | Quoi |
| --- | --- | --- | --- |
| 1 | F0 | usabilité | Fiches pierre et brique à 1024 : colonne latérale « Le projet / Les travaux réalisés » écrasée (une lettre par ligne à 1024x1366, débordement) ; colonne latérale seulement ≥ 260 px, sinon texte sous les photos. |
| 2 | F2 | usabilité | Accueil 1366x768 : le clic sur la légende ouvre le panneau sous la flottaison sans défiler. |
| 3 | F2 | créativité | Pages service sans variante de signature (photo et trait de la seule partie concernée). |
| 4 | F2 | contenu | Fiches et pages service sous la longueur du cahier (16 WARN page-pauvre), sans rien inventer. |
| 5 | F3 | contenu | Page extensions : retirer « récents ». |
| 6 | F3 | design | Accueil : clic légende remonte le titre ; clic repère passe le h1 sous l'en-tête ; terrasse rallumée peu distincte. |
| 7 | F3 | technique | garage-piscine-04 et renovation-03 affichées au-delà de leur source. |
| 8 | F0 | technique | Même défaut que 1 (colonne 1024) : empiler jusqu'à 1199 px, puis colonne minmax(280px, 1fr) ; tester 900, 1024, 1100, 1180. |
| 9 | F1 | contenu | Filtre « Toiture, isolation et façade » absent ; rattacher chaque chantier à tous ses services ; ordre des six services. |
| 10 | F1 | créativité | Fiche annexe : « L'annexe au trait » sans correspondance ; repères nommés et mise en couleur par zone. |
| 11 | F1 | contenu | Fiches terrasses, salle de bain, combles : « Le projet » d'une ligne, « Les travaux réalisés » recopie l'accroche du service. |
| 12 | F1 | contenu | « Bon à savoir » recopié sur fiches et pages service. |
| 13 | F2 | design | Combles : « En photos » en vignettes minuscules. |
| 14 | F2 | design | Salle de bain : « Autres chantiers » à un seul élément. |
| 15 | F2 | usabilité | Clic sur un repère fait défiler la page (1366x768). |
| 16 | F2 | usabilité | Repères « + » muets, déclencheur qui ressemble à une légende. |
| 17 | F2 | contenu | Panneau de zone liste le catalogue au lieu des travaux du chantier. |
| 18 | F2 | design | « Le déroulé » des pages service : quatre boîtes grises égales. |
| 19 | F2 | design | Photos des héros intérieur, combles, salle de bain à recadrer / choisir. |
| 20 | F2 | design | Accueil : après le héros, petites vignettes, tableau, formulaire, sans grand visuel ni visage. |
| 21 | F3 | design | 404 à 390 : liens à droite de l'intertitre. |
| 22 | F3 | contenu | Titre d'accueil « construire, rénover, aménager ». |
| 23 | F1 | design | R6 pages intérieures sans structure. |
| 24 | F1 | design | R8 finition amateur. |

Preuves et carte : `jury/final/PREUVES.md`, `jury/final/CRITIQUE.md`. Traitement : `REVISION-final2.md`.
