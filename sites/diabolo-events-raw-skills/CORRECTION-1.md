Anti-slop : avant 24/13 → après 24/13 (Impeccable 4.13.20)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| RS-01 | brouillon | corrige | Dessin de piste en `aria-hidden`, titre retiré ; légende « Ce dessin n’est pas le plan du circuit. Pour l’itinéraire, ouvrez le plan. » | scan brouillon : 2 → 0 ; `.shots-a4-apres-diabolo-events-raw-skills/planche.png` (infos ; supprimée après lecture) |
| RS-02 | contenu | corrige | « Dès 4 pilotes. Le tarif de 15 € est réservé au paiement en ligne à l'avance. » (src/data.js, condition du site actuel) | texte du dist |
| RS-03 | contenu | corrige | « La Piste est un restaurant éphémère […] où se court le Grand Prix de la Raclette. » | texte du dist ; même planche : accueil, bouton toujours dans le premier écran |
| RS-04 | slop | corrige | « Le classement commence à table. » retiré | texte du dist |
| RS-05 | slop | refuse | Trois étapes et trois cartes fournisseurs gardées (règlement du client, mise en page) | planche grand-prix |

Signalements Impeccable restants (13 distincts, inchangés) : `cramped-padding` (le retrait est porté par `.cadre`), `cream-palette` et `italic-serif-display` (DESIGN.md) ; voir ANTISLOP.md.

Vérifications : aucune page ne situe l'établissement à Namur ; seuls les horaires de saison (19/11/2026 au 07/02/2027) sont affichés ; les trois photos viennent du site du client, aucune image libre. Aucune valeur « à vérifier ». Capture après correction : accueil, carte, Grand Prix, infos (desktop et mobile), rendu correct. `marqueur.sh` refusé (journal de lecture absent dans cet environnement), corrections faites sur instruction.
