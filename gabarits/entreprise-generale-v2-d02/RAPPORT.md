# Rapport · entreprise-generale-v2-d02 « Cadres emboîtés »

Concept : un seul chantier, de la fouille à la piscine, chaque phase s'ouvrant dans la précédente.

## Contrôle (phase 3, build, 24/12/2026)
`controle-gabarit` sur les 21 pages : 0 FAIL, 52 WARN (`qa/controle-build.json`).
Captures : 855 vues, 85 planches, 0 erreur (`qa/captures/captures.json`). Planches relues : accueil (positions et
épinglage à 1440, 1024, 768), fiche, registre, service, devis, entreprise, zone, 404 ; fiche vérifiée à 1024 × 768,
console sans erreur. Aucune composition cassée.

## WARN justifiés
- interlettrage-negatif (21) : -0,02em sur les titres Syne, voulu par le cahier.
- page-pauvre (17) : pages courtes faute de matière dans les données ; aucun texte de remplissage.
- cliche-metier (8) : « devis gratuit » et « 25 ans d'expérience » sont des faits présents dans les données du client.
- phrases-copiees-accueil (4) : inclus du service construction neuve et sujets de photos repris tels quels.
- epinglage-trop-long (1) : 245 vh, admis car le contenu change tous les 50 vh.
- image-surdimensionnee (1) : fiche combles aménagés, deux variantes d'environ 3 Ko, gain négligeable.

## Leçons structurelles
- La capture complète de 21 pages dépasse 10 minutes sur une machine chargée : la lancer en arrière-plan.
