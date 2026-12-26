# Révision finale 2 · entreprise-generale-v3-d15 (26/12/2026)

Entrée : verdict calculé du jury final (`JURY-final2.md`, A_REVISER, note stricte 6,6, 4 F0/F1, 7 F2 design/usabilité),
`jury/final/PREUVES.md`, `jury/final/CRITIQUE.md`. Sortie : 0 FAIL au contrôle (`qa/controle-revision.json`).

## Arbitrages
- **F3 23 (bouton devis sous les trois étapes) contre R5** : R5 et `Deroule.astro` posent l'appel sur l'étape de premier
  échange. La règle v3 l'emporte : non appliqué, sur l'accueil comme sur les nouvelles pages service.
- **F2 20 (séquence fouilles → fini comme moment signature dès l'accueil) contre R3** : la signature majeure est le panneau
  collant (cahier `signature_majeure`) ; une seconde scène majeure sur l'accueil enfreindrait R3. L'intention est reprise
  dans le panneau : il s'ouvre sur la paire fouilles + dalle (Construction neuve) et descend jusqu'aux abords finis, une
  paire par service dans un cadre collant. La séquence reste sur les fiches.
- **F2 16 (héros d'accueil « boue et bétonnière »)** : le mur en blocs en élévation est l'ouverture du cahier (concept
  « Ce qui ne se voit plus ») ; conservé, à côté de la piscine finie du même chantier.
- **F2 17, F2 18 (faits par chantier, bloc fondateur)** : commune, année, durée, surface, année de création et photo du
  fondateur sont absentes du dossier ; rien n'est inventé ni marqué « illustratif ». Ajouté à
  `data/portfolio-entreprise-generale-v3/client/a-demander-au-client.md`.
- **F2 19, F3 9 (envoi réel)** : maquette sans serveur ; formulaire en messagerie avec « Copier le message » (défaut commun 4).
- **F2 15 (héros de fiche petits)** : la photo de tête de combles-amenages est plafonnée à 600 px (`largeur_max`, et floue) :
  pas de héros large possible. Non traité dans cette passe (voir plus bas).

## Corrections
| # | Niv. | Fait | Ce qui a été fait / pourquoi | Preuve |
| --- | --- | --- | --- | --- |
| 1 | F1 | fait | Déroulé propre à chaque page service (`ETAPES_SERVICE`, trois étapes rédigées pour le service à partir des conseils et de la méthode, sans délai ni prix), appel pré-rempli sur Échange ; il remplace le bouton seul de la section finale (pas d'appel en plus). | « Le chantier, étape par étape » dans les 6 pages (grep dist) ; page-pauvre disparu de /services/renovation/ et /services/toiture-facade/ |
| 2 | F1 | fait | annexe-02 : « gros œuvre terminé » retiré du sujet au chargement (alt sur /services/, /services/extensions/, fiche annexe brique) ; légende « Annexe en brique, avant la pose des menuiseries ». | grep « gros œuvre terminé » dans dist : 0 ; mesure des alt : 0 (6 avant) |
| 12, 6 | F1, F2 | fait | Menu mobile : les six services sont une sous-liste de « Services » (EnTete.astro). | capture du menu à 390 ; script : sous-liste rattachée à « Services » |
| 13, 26 | F1, F2 | fait | Panneau : cadre collant (≥ 900 px), une paire par service en fondu, nom du service sous la paire ; le service est choisi par la course de la colonne (6 × 40 svh) ; liste et paire toujours d'accord. | 0 écart à 1440×900 (20 pas), 1366×768 (17), 1280×720 (16), réduit (20) ; 6 services montrés ; capture 1366 |
| 3 | F2 | fait | `sizes` calculés pour le cover (héros, panneau, pages service) ; Photo.astro plafonne la boîte à `largeur_max`. | images agrandies au-delà du fichier servi : 0 (avant : transformation-03 576/500, garage-piscine-04, renovation-01) |
| 4 | F2 | fait | Séquence annexe bois (annexe-01, annexe-08 floues) retirée ; neuf-05 remplacée par neuf-02 (nette, même chantier) ; boîte des photos floues plafonnée à 480 px. | floues > 500 px : plus de neuf-05, annexe-01, annexe-08 (1259 px avant). Reste renovation-01/-03 en vignette cover 531-643 px (seules photos des combles) |
| 5, 21 | F2, F3 | fait | Légendes des pages service = type de chantier et étape (`LEGENDES_SERVICE`) ; description gardée en alt. | dist des 6 pages |
| 7 | F2 | fait | Section « Avant les finitions » de l'annexe bois retirée avec la séquence. | dist |
| 14 | F2 | fait | Accueil : une paire à l'écran à la fois au lieu de douze photos en colonne ; à 390 liste compacte (vignette, nom lié, résumé). | 390 : six services entre y = 856 et 1 745 (avant : deux dans les deux premiers écrans) |
| 8 | F3 | fait | « Demander un devis » pré-rempli (`?travaux=`) dans la ligne active. | capture 1366 |
| 22 | F3 | fait | Sous 900 px, « Voir le service » retiré : le nom fléché est le seul lien. | dist |
| 24 | F3 | fait (panneau) | Noms de catégorie du panneau à 16 px, couleur du texte. 404 non touchée. | capture 1366 |
| 11 | F3 | fait | garage-piscine-04 (ouvriers) retirée de la fiche garage et piscine. | mesure : plus présente |
| 15 | F2 | non fait | Héros de fiche large et carte unique pleine largeur : refonte de `realisations/[slug].astro` non faite dans le plafond de réponses ; combles limité par `largeur_max` 600. | — |
| 16 | F2 | non fait | Redresser l'exposition des combles (table EXPOSEE) : non fait ; photos nettes demandées au client. | — |
| 17, 18 | F2 | non fait | Données absentes (voir Arbitrages). | a-demander-au-client.md |
| 19, 9 | F2, F3 | non fait | Maquette sans envoi serveur. | — |
| 20 | F2 | non fait | R3 (voir Arbitrages). | — |
| 23 | F3 | non fait | R5 (voir Arbitrages). | — |
| 10 | F3 | non fait | Ouverture en deux photos (révision 2) gardée ; nom sur deux lignes à 390 non traité. | — |
| 25 | F3 | partiel | Pages service au-dessus du seuil grâce au déroulé ; restent /realisations/ (122), annexe-bois (244, séquence retirée), terrasses (243). | WARN page-pauvre |

## Contrôle final
`scripts/build-site.mjs gabarits/entreprise-generale-v3-d15`, `elaguer-dist.sh`, `controle-gabarit.mjs` :
**0 FAIL, 4 WARN** (epinglage-trop-long 240 vh, contenu changeant tous les 40 vh ; page-pauvre ×3).
Un premier contrôle a donné 23 FAIL : un remplacement par script avait supprimé les actions de l'en-tête (la ligne
`liens.map` existe deux fois) ; bloc repris du socle v3, puis course du panneau ramenée de 270 à 240 vh.
apercu.png non recopié : le haut de l'accueil n'a pas changé.
