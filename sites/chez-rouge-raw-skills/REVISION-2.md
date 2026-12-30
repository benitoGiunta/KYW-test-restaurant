# Révision 2 · Chez Rouge · raw-skills

F0 : 0. F1 : 1 corrigé. F2 : 0. Refusés : 0. Impossibles : 0. F3 hors périmètre.

| Id | Décision | Changé | Preuve |
|---|---|---|---|
| F1-1 pied illisible en tablette | corrigé | `src/styles/site.css` : de 761 à 1000 px, `.pied` en 2 colonnes (`auto minmax(0,1fr)`), bouton calé à gauche | 5 pages (dont `404.html`) à 390, 761, 768, 820, 900, 917, 1000, 1001, 1024 et 1440 : 0 paire de textes, image ou bouton superposés (texte `.sr` masqué exclu), 0 élément hors fenêtre, scrollWidth = fenêtre ; capture du pied à 768 |

Rebuild `pnpm build:site` réussi (5 pages). Pas de QA complète (revue suivante).
