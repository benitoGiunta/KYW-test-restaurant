# Rapport · entreprise-generale-v2-d15

Concept : descendre sous la maison, couche après couche, avec une jauge de profondeur en mots.

## Contrôle (`qa/controle-heros.json`, 24/12/2026, après la révision du premier écran)
21 pages, 0 FAIL, 19 WARN. Captures (`qa/captures/`) : 840 captures, 84 planches, 0 erreur.
Premier écran : photo de l'arche coffrée en photo pleine, bornée à 1200 px et collée au bord droit (détail et mesures
dans `REVISION-heros.md`).
- `page-pauvre` (17) : pages courtes par nature (fiches à photos, services, index, zone) ; les données n'ont rien de
  plus et rien n'est gonflé.
- `cliche-metier` (2) : « devis gratuit » (/devis/) et « 25 ans d'expérience » (/entreprise/) sont des faits du
  client repris des données, pas des formules ajoutées.

## Leçons structurelles
- Le chargeur du socle ne transmet pas `nettete` : champ `Actif.floue` ajouté au gabarit.
- Sous forte charge, les captures pleine page peuvent montrer des photos `loading=lazy` vides sous leur légende :
  vérifier par une capture de fenêtre avant de corriger.
- Le contrôle laisse passer le méta-discours sur les données (« sans photo publiée » sur les pages service, retiré en
  phase 3) : relire les planches des pages service.
