# Révision 1 · entreprise-generale-v3-d07 « Maison en coupe » (verdict JURY-1, A_REVISER, 6,65)

## Arbitrages
- R3 (signature majeure une fois) contre l'écho « Vos travaux » : la seconde coupe est retirée de l'accueil (plus de
  coupe en fin de page) ; le bloc garde un appel et nomme le service seulement après un choix explicite (F1).
- R2 contre la redite du panneau : à ≥ 900 px le nom du service reste dans la liste (plus grand texte du bloc, R1) et
  sort du panneau (gardé pour les lecteurs d'écran) ; le bouton « Devis pour ces travaux » du panneau est retiré : il
  reste un primaire (« Demander un devis ») et un secondaire (« Nos services ») dans le héros, plus l'en-tête.
- Consigne du cahier « photos floues jamais en grand » (nettete: floue d'actifs.json) avant la demande du critique
  « éclaircir » : les vues floues ou à largeur_max ≤ 320 px passent en vignettes de 240 px au plus, jamais en tête.
- Formulaire « envoyer réellement » (F2 technique) : non fait. Le Formulaire est un composant du socle (garantie :
  pas de version maison) et aucun service d'envoi n'existe pour une maquette ; à traiter au socle.
- « Comment se passe le chantier » avec ce que le client fournit et reçoit (F2) : non fait, ces données sont `null`
  au dossier (rien n'est inventé) ; ajouté à la liste des demandes au client à faire en production.

## Corrections
| # | Niveau | Correction | Fait | Preuve |
|---|---|---|---|---|
| 1 | F1 contenu | Photos floues en grand, renovation-02/05 > largeur_max, tête terrasses | fait | mesure 1440 : terrasses tête terrasse-05 (pierre bleue) 700 px, terrasse-01 240 ; combles toutes ≤ 240 (renovation-02/05 200) ; annexe-01/08 240 ; neuf-05 et sanitaire-06 240 ; couvertures de cartes : première vue nette (`data/nettete.ts`) |
| 2 | F2 design | R3 seconde coupe « Vos travaux » | fait (retirée) | `index.astro` : plus de `<Maison>` dans `.accueil-devis` |
| 3 | F2 design | /contact/ coupe miniature à côté du champ | non fait | manque de réponses (plafond) ; reste au tour suivant |
| 4 | F3 usab. | Bas de coupe à 1366×768, panneau à 1280×720 | fait | coupe bornée à 100svh − 17,5 rem : bas 735/768, 699/720 ; 1280×720 désormais épinglé (colonne qui tient) |
| 5, 15 | F3/F2 usab. | Zones en pastilles | fait | une ligne de texte « Zone d'intervention : … » |
| 6, 14 | F3/F2 contenu | Conseils génériques | fait en partie | repères réduits à une liste courte (première phrase) ; le conseil propre à la fiche reste ; récit demande/solution/résultat : données absentes |
| 7 | F3 technique | page-pauvre, sanitaire-04, toucher de la dalle | non fait | WARN ; dalle non retouchée |
| 8 | F1 usab. | « Vos travaux » nomme un service non choisi | fait | après défilement à 1440/1366/1280 : « Une partie de la maison, ou plusieurs ? », devis sans `?type=` ; « Votre choix : … » seulement sur survol, focus, toucher |
| 9 | F1 usab. | 390 : résultat du toucher hors écran | fait | panneau remonté juste sous la coupe, texte avant photo (flex), défilement calé sur le texte : toiture nom 632-657, lien 800/844 ; extérieurs nom 546-571, lien 714/844 |
| 10, 23 | F1 design / R12 | Six services au premier écran à 1366×768 | fait | liste avant le panneau, index compact dès 900 px : 6/6 noms dans l'écran à 1440×900, 1366×768 et 1280×720 au chargement |
| 11, 25 | F1 design / R2 | Titre écrit deux fois, trois appels au devis | fait | nom du panneau masqué ≥ 900 px, bouton de panneau retiré : 2 liens « devis » dans l'écran (en-tête, héros) |
| 12 | F1 contenu | « Réalisations de ce service » sur toiture/extérieur, filtre sans Toiture | fait | retitré « Chantiers où ces travaux figurent » ; filtre par services des photos (`data-services`) : bouton Toiture, 2 cartes |
| 13 | F2 design | Fiches combles / garage sombres, héros étroit | fait en partie | combles : vues sombres et floues en vignettes ; garage inchangé |
| 16 | F2 design | /services/ sans photo | non fait | plafond de réponses |
| 17 | F2 design | Grilles orphelines | fait | accueil 3 + 3, index 3 × 3 (≥ 900 px) |
| 18 | F2 design | Déroulé maigre | non fait | données client/fourni absentes |
| 19 | F2 technique | Envoi réel du formulaire | non fait | socle (voir Arbitrages) |
| 20 | F3 design | /contact/ sans relief | non fait | — |
| 21 | F3 design | Bouton de filtre actif sable | fait | fond = teinte du service (toiture rgb(169,191,168)), ardoise en texte blanc |
| 22 | F3 usab. | Menu 390 sans services | non fait | — |
| 24 | F1 design | R8 finition | en partie | redites et orphelins retirés, photos floues en vignettes ; fonds de /contact/ et /services/ restent à reprendre |
| 26 | F2 créa. | R4 interaction | fait | 390 : résultat visible ; « Vos travaux » ne réagit plus au défilement seul |

## Contrôle
`controle-gabarit` après la dernière retouche : 20 pages, **0 FAIL**, 13 WARN (page-pauvre 11, image-surdimensionnee 1, cliche-metier 1), `qa/controle-revision.json`. `apercu.png` recopié (haut de l'accueil changé).
