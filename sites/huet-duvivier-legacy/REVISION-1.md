# Révision 1 · Avocats Huet-Duvivier · legacy

Liste traitée : F0 (aucun), F1, F2 de `REVUE-1.md`. F3 hors périmètre de cette révision ciblée.

| id | décision | ce qui a été changé (fichier) | preuve de vérification |
|---|---|---|---|
| F1-1 | corrigé | paragraphe en double supprimé (`src/pages/rgpd.astro`), celui de `rgpd.json` reste | « dernières révisions et mises à jour » : 1 occurrence dans `dist/…/rgpd/index.html` |
| F1-2 | corrigé | « Serment en » visible au-dessus de chaque année, 17 px, même `span` qu'avant donc lu une seule fois (`src/pages/index.astro`, `src/styles/page.css` `.lignee__serment`) | mesuré 17 px à 320, 390 et 1440 ; captures de `#histoire` à 390 et 1440 ; aucun débordement à 320 et 390 |
| F2-1 | corrigé | bio : « inscrite au barreau depuis septembre 1998 » (`src/pages/index.astro`) ; la politique de confidentialité, citation du cabinet, inchangée | « inscrite au Barreau de Namur » : 0 sur l'accueil |
| F2-2 | corrigé | « représentée par …, avocate inscrite », « rgpd@avocatshd.be ; nous », « décrite », « responsables » (`src/data/rgpd.json`) | nouvelles formes 1 occurrence chacune, anciennes 0 dans `dist/` |

- Build : réussi. Contrôle métier : mêmes ALERTE que la revue (deux intertitres en question de la politique, « préférentielles » de l'annuaire), jugées faux positifs.
- sloplint (accueil) : 0 FAIL, 0 WARN.
- Image OG non régénérée : aucun texte du premier écran n'a changé.
