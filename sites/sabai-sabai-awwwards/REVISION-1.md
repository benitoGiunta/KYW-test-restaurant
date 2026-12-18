# REVISION-1 (reviseur-site, passe 1, révision ciblée)

F0 : aucun.
- F1-1 corrigé : glose de « Sabai » retirée ; chapeau d'Histoire = « Sabai Sabai SA, société mère des groupes Thaï Café et Tenshi. » (fait du dossier).
- F2-1 corrigé : « Réservez en ligne, par téléphone ou par e-mail. »
- F2-2 corrigé : texte de l'accueil aligné sur la photo (Assortiment Dim Sum, 12 pièces, 21,80 €) : « l'assortiment de douze pièces à 21,80 €, le quatuor du chef à 13,80 € » ; plus de « huit pièces en quatre parfums ». Hypothèse : la photo `11-assortiment-dim-sum` montre l'assortiment de 12 pièces, d'où la légende conservée plutôt que celle suggérée par la revue.
- F2-3 corrigé : virgule dans le span `nw` (« 20 €, »).
- F2-4 corrigé : Thai Basil Smash remplacé par Kai Satay (plat de la carte, prix, photo) dans le mur « À la carte ».
- F2-5 corrigé : insécables (avant « : », « € », « mai 2025 », « 5 millions », « vingt ans », horaires « 12 h », « 22 h 30 ») ; U+00A0 : histoire 0 -> 5, réservation 1 -> 28 dans `dist/`.
Vérification : build via q.sh OK, grep du dist (anciens textes absents, nouveaux présents, comptes U+00A0), `pnpm index` régénéré. Pas de capture ni de QA complète (révision ciblée). Non commité ni publié.
