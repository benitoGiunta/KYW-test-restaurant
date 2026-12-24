# Rapport · d06 « Cinq engagements » (phase 3, QA)

Concept : les cinq engagements écrits par le client, chacun sur son aplat de teinte avec sa photo de chantier, qui
s'empilent en laissant les onglets visibles.

## Contrôle (`qa/controle-build.json`)

21 pages, **0 FAIL**, 22 WARN. Captures (`qa/captures/captures.json`) : 860 vues, 86 planches, 0 erreur.

| WARN | Nombre | Justification |
|---|---|---|
| `page-pauvre` | 17 | Dossier court (136 à 223 mots sur les pages concernées, 404 comprise selon le cas) : aucune page gonflée. |
| `cliche-metier` | 4 | « devis gratuit » (accueil, devis, zone) et « 25 ans d'expérience » (entreprise) : faits présents dans les données du client. |
| `epinglage-trop-long` | 1 | Accueil, 180 vh : le contenu change tous les 40 vh (exception admise jusqu'à 250 vh). |

## Vérification visuelle (planches)

Accueil (épinglage à 1440 et 1024, mouvement réduit), réalisations, fiche, service, devis, entreprise, zone, 404 :
aucune composition cassée, aucune légende en contradiction avec sa photo. Le vide visible sur les captures pleine page
à 1440 et 1024 correspond à la course de la scène collante (les états se lisent sur les planches d'épinglage).

## Leçons structurelles

- Une scène collante unique animée par timeline de défilement CSS évite une pile de sections collantes trop longue.
- Une photo de l'accueil reprise en page intérieure emporte sa légende : prévoir une autre vue pour les pages
  intérieures.
