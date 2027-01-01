Anti-slop : avant 7/3 → après 7/3 (Impeccable 4.13.20)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| RS-01 | brouillon (bloquant) | corrige | note « Prix relevés à l’ardoise, à confirmer. » retirée (`carte.astro`, règle `.note--ardoise`) | scan brouillon : 0 ; `.shots-a4-apres-de-vous-a-nous-raw-skills/planche.png` |
| RS-02 | disposition (mineur) | corrige | classe `duo__texte` sur la colonne de « Une carte selon les arrivages » | idem |
| RS-03 | slop (mineur) | corrige | flèches retirées des boutons (accueil, carte, maison, 404) ; flèches des liens externes gardées | idem (404 non capturée) |
| V-01 | contenu | a_verifier | prix des bulles et apéritifs (89, 69, 49, 55, 55, 49, 12 €), relevés sur une ardoise photographiée | `donnees.json`, carte « Bulles et apéritif » |
| V-02 | contenu | a_verifier | jours et services d'ouverture affichés (mercredi à dimanche), « à confirmer » dans les sources ; heures non publiées sur le site | `donnees.json`, horaires |

Contrôles sur le dist local : build OK, scan brouillon 0, aucun débordement ni erreur JS à 1440 et 390 avant correction, aucun texte sous 4,5:1 sur fond uni ou sous 12 px détecté (textes sur photo et texture contrôlés à l'œil sur les planches). Marqueur refusé (journal de lecture non alimenté : hook non chargé), les quatre planches ont été lues. Capture après faite par un script Playwright (`executablePath` /opt/pw-browsers/chromium) et non par `shoot.mjs`.
