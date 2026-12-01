2026-12-01 : l'étiquette « à confirmer » vit dans carte.json (aConfirmer) et dans les crédits photo de photos.ts/site.ts : les chercher avec grep -rni dans src/data et src/lib.
2026-12-01 : le scan-brouillon ne voit pas les mentions « site actuel » ni « (photo libre) » ; les chercher aussi en grep.
2026-12-01 : shoot.mjs peut dépasser 120 s sous charge ; lancer q.sh avec timeout explicite ou en arrière-plan dès le départ.
