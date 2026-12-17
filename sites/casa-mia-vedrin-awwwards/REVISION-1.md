# REVISION-1 : casa-mia-vedrin awwwards (révision ciblée F0, F1, F2)
- F0 : aucun.
- F1-1 corrigé : `aria: 'none'` dans `SplitText.create` (`src/engine/reveal.ts`). axe : 0 violation accueil 1440 et 390.
- F1-2 corrigé : `.mur__grille` reçoit `tabindex="0" role="region" aria-label="Photos de la maison"`. axe 390 : 0.
- F1-3 corrigé : « Appelez la maison au numéro ci-dessous. » (grep « avant 18 » = 0).
- F2-1 corrigé : mention « Adresse relevée sur la fiche la-carte.be, à confirmer avec la maison. » dans l'aide du formulaire e-mail.
- F2-2 corrigé : pied du site en `<section aria-label>` (un seul `<footer>`, celui de kyw-footer). Un `<div>` simple créait une violation `region` ; la section étiquetée l'évite. axe : 0 sur accueil, réservation 390, histoire.
- F2-3 corrigé : classe `resa__aide`, marge basse 3u à 390 px (non recapturé : vérifié par CSS seulement).
- F2-4 corrigé : « la maison signale un parking public » (grep « tout proche » = 0).
- Rebuild final via q.sh : vert. Serveur de test (python http.server, port 4391) arrêté. Hypothèse : marge F2-3 non vérifiée visuellement.
