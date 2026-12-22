# ANTISLOP : Café Fleuri, legacy (copie R&D)

antislop actif : during (consigne de session, R&D anti-slop lot 2). Skills : antislop 4.1.4 (core, ui, copywriting, human, layoutmobile), frontend-design, avoid-ai-writing-fr 1.0.0.
Design Read : site utilitaire de café-brunch pour clients pressés, aplats et grands chiffres, dial ENERGY 2 / RHYTHM 2 / MOTION 1 (`DESIGN.md`).

## Changements
1. Prix du hero (21,95 €, tarif ancien d'un guide) : légende « tarif relevé dans un guide, à confirmer » (R-17/R-38 ; il était affiché sans réserve).
2. Trois brunchs : plus de trois cartes identiques ; colonnes sur filet pêche (R-14, « SaaS-card kit » de frontend-design).
3. « Une envie de brunch ? » (question rhétorique) devient « Pour réserver, appelez le café. »
4. Alt de l'emplacement photo sans « cocooning ».

## Delivery Gate (rapport complet)
### Bloc 1, Hard Gate
- R-02 PASS. R-03 PASS : 390/1440 px sans débordement, barre d'appel fixe en bas au téléphone, cibles ≥ 44 px.
- R-17 PASS : seul chiffre, le prix, désormais qualifié. R-18 PASS : pas d'avis. R-23 PASS : emplacements photo vides et annoncés.
- R-24 PASS : 24 liens internes, 0 cassé. R-25 PASS : texte quasi blanc sur vert `oklch(41%)`, palette inchangée (contrastes de l'original).
- R-26 PASS : « Copier le numéro » copie et annonce le résultat (`role=status`), tel:, plan. R-27 PASS (sans objet). R-28 PASS.
- R-32 PASS : `:focus-visible` jaune. R-33 PASS. R-34 PASS (sans objet). R-35 PASS : build, 0 erreur console, pied KYW, noindex, mention.
- R-36, R-37, R-38 PASS. R-39 PASS : 0 contrôle sans pointeur, réduit respecté. R-40 PASS : pas d'image chargée ; Web Vitals non mesurés.
### Bloc 2, Purpose-Gate
- R-01 PASS : dégradé seulement dans les emplacements photo vides (placeholder). R-04, R-06, R-07, R-08, R-09, R-10, R-13 PASS.
- R-12 PASS : une seule ombre, la carte claire « À table » (élévation du point d'arrivée). R-14 PASS (corrigé). R-19 PASS (MOTION 1). R-22 PASS.
### Bloc 3, Vivacité
- PASS : point focal (le chiffre), accent pêche unique, motif « Ledge », dials déclarés.
### Bloc 4, Craft et verrous
- C-1 à C-5 PASS. R-05 PASS. R-11 PASS (24/16/pilule selon le rôle). R-15 PASS (« Appeler », « La carte », « Voir sur la carte »). R-16, R-20, R-21, R-29, R-30, R-31 PASS.

## Résiduel assumé
- Le grand chiffre en hero ressemble au « gros nombre + petite légende » cité par frontend-design ; conservé car c'est la signature de la variante legacy (identité à garder), désormais honnête sur sa source.
- Impeccable : 0 signalement avant comme après.

**Verdict : PASS**
