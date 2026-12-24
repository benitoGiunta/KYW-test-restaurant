# RAPPORT d02 « Chemises de dossiers »

Concept : le visiteur soulève l'onglet d'une chemise dans le tiroir du cabinet et lit le dossier à plat.

## Contrôle (15 pages, `qa/controle-build.json`)
FAIL 0, WARN 6.
- `page-pauvre` ×5 (conseil stratégique 259, évaluation 233, montage 250, reporting 243, transmission familiale 247 mots ;
  seuil 300) : fiches peu documentées dans le dossier, admis par le cahier ; pas de remplissage.
- `phrases-copiees-accueil` ×1 (`/etudes-de-cas`, 10 phrases) : l'index complet des dossiers reprend titres et contextes
  que l'accueil porte dans ses fenêtres.

Captures : 15 pages, 600 captures, 60 planches, aucune erreur (`qa/captures/captures.json`). La capture de `/cabinet`
précède la dernière correction (une phrase retirée).

## Correction de la phase 3
- `/cabinet` affichait « Chiffre déclaré par le cabinet. » (méta-discours sur la donnée, non signalé par le contrôle) :
  phrase retirée.

## Observation mineure, non corrigée
- 404 à 768 × 1024 : page plus courte que l'écran, une bande de fond reste sous le pied.

## Leçons structurelles
- La mention « chiffre déclaré » d'une `source` de donnees.json ne doit pas devenir une phrase affichée.
