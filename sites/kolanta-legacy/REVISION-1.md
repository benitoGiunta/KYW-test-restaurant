# Révision 1 · Ko Lanta legacy
| id | décision | changement | preuve |
|---|---|---|---|
| F0 | aucun | - | - |
| F1-1 | corrigé | page.css : `.contact__facts` en colonne unique, `dl.facts` 100 %, `.book__tel` en colonne 1 | 1440 px : dd 405 px (avant 94), téléphone et dl alignés à x=64 ; 390 px : dd 228 px, sw=390 |
| F2-1 | corrigé | Footer.astro : `<footer>` remplacé par `<section aria-label>` | 1 seul `<footer>` par page (mesure) |
| F2-2 | corrigé | lien « Accès et contact » en inline-block, padding-block | hauteur 30 px à 390 px |
| F2-3 | corrigé | index.astro : paragraphe remplacé par plats nommés, piment, deux menus (tous issus de carte.json) | grep dist |
| F2-4 | corrigé | site.ts : « options végétariennes » | grep dist contact |
| F3-1 | corrigé | carte.json « Bœufs » | grep dist menu |
| F3-2 | corrigé (accueil) | repère retiré du paragraphe À propos | 1 occurrence sur l'accueil |
| F3-3 à F3-7 | non traités (hors périmètre F0-F2) | | |
Hypothèse : le piment est signalé par le champ `piment` de carte.json. Sloplint non concluant (voir réponse).
