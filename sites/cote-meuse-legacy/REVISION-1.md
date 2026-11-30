# Révision 1 · Côté Meuse legacy (révision ciblée F1/F2)

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | `site.ts` (prelude + 4 services), `reveillon.astro` : mises en bouche en ouverture non comptée, 4 plats numérotés 1 à 4 | dist/reveillon : 4 `li.dish`, « Quatre services » ; capture reveillon d-03 (numéros 3, 4) |
| F2-1 | corrigé | `site.ts` : titres = le plat (Terrine de foie gras, Ravioles de homard, Volaille de nos Ardennes, Dôme exotique), détail en dessous, tirés de donnees.json | grep dist : plus « Pâtes », « Entrée », « Plat » comme titres |
| F2-2 | corrigé | `reveillon.astro` : bouton « Traiteur et groupes » | grep dist : 1 occurrence, ancien libellé 0 |
| F2-3 | corrigé | `reservations.astro` : `inputmode="numeric"` retiré (clavier texte, motif HH:MM conservé) | grep dist : 0 `inputmode="numeric"` |
| F2-4 | corrigé | `Footer.astro` : surtitre et phrase de clôture propres à chaque page (6 pages + défaut), plus de « le chef et la salle s'occupent du reste » ; chapeau de /reservations sans la phrase des jours | grep dist : « s'occupent » 0 sur les pages ; « bas de page » une seule occurrence visible (aide de la date, doublée dans l'attribut data-help) |
| F3-5 (bonus) | corrigé | légende neutre « La Meuse à Namur, de nuit. » | grep dist : « Feux d'artifice » 0 ; photo avec logo conservée (non remplacée) |

Non traités (F3, hors périmètre) : F3-1, F3-2, F3-3, F3-4, F3-6.
Build : OK (8 pages). Sloplint (reveillon) : 6 FAIL / 5 REFLEX, tous préexistants (anneau de focus 2,73:1 sur le pied, overflow-x clip, rythme) et sans lien avec les corrections.
Hypothèse : « de nuit » déduit de la photo ; DESIGN.md inchangé.
Estimation : publiable après la revue 2 ; les F3 restants sont mineurs.
