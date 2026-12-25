# Jury final 2 · entreprise-generale-v2-d02 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.65 < 7.2","5 F0/F1","8 F2 design/usabilité > 2"],"note_stricte":6.65,"notes":{"design":6.5,"usabilite":7,"creativite":6.5,"contenu":6.5},"etalon":{"lecture":"en_dessous","gabarit":{"design":7,"creativite":7},"etalon":{"design":8,"creativite":7.5}},"signature_image_fixe":"partielle"}
```

## Corrections (dans l'ordre du verdict)

1. **F0 contenu** — « samedi et dimanche : fermé » (pied de page, devis) et « Fermé, ouvre lundi à 8 h » (même un 25/12) ne sont pas dans les données, qui ne donnent que « lundi au vendredi 08:00-19:00 » (socle lib/horaires.ts). N'afficher que les jours donnés.
2. **F1 créativité** — /realisations/ : aplats sable/blanc/béton/blanc sans lien avec la phase. Tirer l'aplat de codePhase de la couverture, ou passer en blanc (realisations/index.astro, l. 14).
3. **F2 design** — Signature partielle : aucune image au repos ne montre un emboîtement.
4. **F2 design** — Accueil, repos 2/4 et 3/4 (1440, 1024, 768) : liseré d'une photo voisine au bord droit du cadre.
5. **F2 contenu** — Registre : couverture d'« Annexe bardée de bois et terrasse » = photo en construction ; prendre la photo finie.
6. **F2 contenu** — Fiche bâtiment en pierre : photo « avant travaux » de la grange codée « Terrain et fondations ».
7. **F2 contenu** — Fiche bâtiment en pierre : photo 2/3 « du même type » (donnees.json) contre « la grange » (actifs.json) ; à confirmer ou retirer.
8. **F3 usabilité** — Fiches à 1440×900 : légende et boutons sous la ligne de flottaison sur photos en hauteur.
9. **F3 design** — Accueil : grand vide sous la photo d'ouverture à 390 et 768. /zone/ : tuiles d'un seul nom, « province » sans majuscule.
10. **F1 design** — Fiche garage et piscine (1440, 1024) : photo coupée, légende/Suivante/vignettes sous l'écran. Borner la photo (~60 svh), resserrer le bloc titre.
11. **F1 créativité** — Services, entreprise, zone : l'idée des phases disparaît hors de l'accueil. Ouvrir chaque service sur une suite de photos par phase, mêmes fonds et pastilles.
12. **F1 contenu** — Fiche combles aménagés : phrase écrite deux fois (chapô et « Les travaux ») ; quasi-redite sur salle-de-bain-sous-toiture.
13. **F2 design** — /realisations/ : fonds sans rapport avec la phase. Colorer selon la phase ou rester neutre.
14. **F2 design** — Services, zone : hiérarchie faible à 1440 ; la zone n'a ni carte ni image. Grande photo par page, carte simple de la zone.
15. **F2 contenu** — Entreprise : « Identité » recopie le registre, engagements en formules. Réduire à numéro, début, métiers ; faits de chantier.
16. **F2 design** — Fiches salle de bain / combles : photo portrait petite, vide, photo sombre. Deux colonnes dès 1024, commandes collées, photo éclaircie.
17. **F2 usabilité** — Fiches : légende en pastille identique aux boutons ; combles « 1/4 » avec trois vignettes. Légende en texte simple, une vignette par photo.
18. **F2 contenu** — /realisations/ : descriptions de type alt sous les photos. Garder en alt, au plus une légende courte.
19. **F2 usabilité** — /realisations/ : rien ne signale qu'un chantier s'ouvre. « Voir le chantier, N photos ».
20. **F2 contenu** — Accueil : « Le service « … » comprend, d'un chantier à l'autre : » et « D'autres chantiers, d'autres suites ». Écrire « Ce que nous faisons en construction neuve » et « Les huit autres chantiers ».
21. **F2 design** — Accueil : chapô et bouton plus hauts que le titre (1440, 1024) ; à 390 photo d'ouverture d'un quart d'écran. Aligner les bas ; au téléphone photo pleine largeur plus haute, recadrée sur le bassin.
22. **F2 contenu** — Service construction neuve : carte « Annexe en brique foncée » sans brique foncée visible.
23. **F3 contenu** — « 1/4 » accueil contre « 1/5 » fiche pour le même chantier.
24. **F3 design** — Accueil 390/360 : « Entreprise Depasse » sur deux lignes à côté de trois boutons.
25. **F3 design** — 404 : cadre vide au filet ; y glisser une photo de fouilles.

Preuves : `jury/final/PREUVES.md` · carte du critique : `jury/final/CRITIQUE.md`.
