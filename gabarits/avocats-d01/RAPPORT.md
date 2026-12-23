# Rapport · avocats-d01

Concept : les questions publiées par le cabinet rangées comme des dossiers suspendus ; on tire celui qui ressemble à sa situation.

## Placeholders
Formulaire, étapes et documents d'exemple (marqués). Coût et durée du premier rendez-vous inconnus, non affichés. Deux avocates sans photo (initiales).

## Ce qui manque
- Transition partagée « le dossier sort et pivote » prévue au cahier : le groupe de vue n'était pas peint (Chromium) ; retirée en QA au profit du rideau suivi d'une montée de la farde.
- Formulaire « une question par écran » en mobile et erreurs inline.
- Planche comparative avec l'étalon non faite.
- Titres en double dans la source du cabinet (ex. BV 14 et BV 15), conservés tels quels : à confirmer avec le client.
- Titres de pages des mémos trop longs (WARN d'audit).

## QA
0 FAIL d'audit, pas de débordement à 1440, 1024 et 390 px, façade des cotes au premier écran à 1024x768. axe, LCP et CLS viennent de `QA-build.md` (avant les retouches de cette phase) ; la violation de contraste relevée porte sur la page 404 servie hors du gabarit.

## Leçons structurelles
- Ne pas fonder la signature sur une transition de vue depuis un élément placé dans un plan 3D sans l'avoir vue peinte à mi-course.
- Un tiroir en plongée doit avoir un réglage pour les écrans bas (hauteur 820 px et moins).
