# Révision 1 · La Dolce Vita (Boninne) · raw-skills · 30/12/2026

Révision ciblée de REVUE-1.md (F1 et F2). Vérifications : script Playwright ciblé à 1440×900 et 390×844 sur `dist/` servi en local, largeurs 320 et 360, capture de la carte mobile et de « La maison ».

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-01 | corrigé | `[hidden]{display:none!important}` (site.css) ; repli accents et « œ » (`lib/plier.ts`) ; famille d'origine cherchée ; résultats ramenés sous la barre (carte.astro) | lignes affichées, 1440 et 390 : truffe 4, creme 20, oeuf 11, pâtes 14, biere 5, zzz 0 ; saisie depuis le bas : 1er résultat sous la barre ; sans JS : champ invisible |
| F2-02 | corrigé | Softs + Bières = « VIII Boissons » (data.ts), chapeau « Huit familles » | 8 familles, 86 lignes |
| F2-03 | corrigé | sous 520 px, roue en liste nommée sur 2 colonnes (site.css) | liens de 171 px de large et ≥ 48 px de haut à 390, capture |
| F2-04 | corrigé | champ de recherche non collant sous 900 px (site.css) | ancre « Boissons » à 390 : titre à y=177, bas de barre 130 |
| F2-05 | corrigé | `overflow-x: clip` sur `.roue` et `.perdu` | aucun `scrollWidth` > largeur à 320 et 360 (5 pages) |
| F2-06 | corrigé | « 86 plats et boissons » ; « Réserver par le formulaire en ligne » (carte.astro, infos.astro) | build |
| F2-07 | corrigé | fausse citation supprimée ; huit faits distincts du dossier ; bloc four à bois avec photo (maison.astro, site.css) | captures 1440 et 390 |
| F2-08 | partiel | photo existante montrée en grand sur « La maison », marquée illustrative ; aucune photo libre ajoutée | picsum : aucune image de pizza, de four ou de salle exploitable ; Wikimedia Commons : HTTP 429 (2 essais). Le site garde une seule photo |

F3 non traités (hors périmètre de la révision ciblée).

Reste : deux ou trois photos (pâte, salle, plat), à fournir par le client ou depuis une banque libre accessible.
