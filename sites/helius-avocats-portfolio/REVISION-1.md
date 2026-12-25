# Révision 1 · Helius Avocats · portfolio

Revue traitée : REVUE-1.md (0 F0, 2 F1, 3 F2). F3 hors du périmètre de cette révision ciblée.

| id | décision | ce qui a été changé | preuve |
|---|---|---|---|
| F1-1 | corrigé | `aria: 'none'` dans `SplitText.create` (`src/motion/setup.ts`) | axe après défilement complet, 1440 et 390, accueil, Urbanisme et Mentions : 0 serious, 0 critical |
| F1-2 | corrigé | plus d'épinglage ; seule la montée de l'encre suit le défilement ; la réponse s'écrit au temps (1,1 s) à son entrée et reste entière | arrêts tous les 0,6 écran (1440x900, 1280x720, 390x844) : 0 ligne coupée, 0 lien à demi-opacité ; sommaire, puis « La matière », puis retour arrière : entier |
| F2-1 | corrigé | présentation écrite en 0,8 s à partir de 0,6 s ; devise et « Prendre rendez-vous » jamais masqués par le script | à 1,5 s : présentation entière, opacité 1, aux trois largeurs |
| F2-2 | corrigé | épinglage retiré ; `.seuil[id^="chapitre-"] { min-height: 70svh }` (`base.css`) | hauteur de l'accueil : 7 786 px à 1440x900 (12 487 avant), 6 879 px à 1280x720 (10 428 avant) |
| F2-3 | corrigé | `mentions.astro` : voix du site, responsable du traitement sans guillemets, limitation, opposition (marketing direct) et réclamation auprès de l'autorité de contrôle, d'après `vie-privee.txt` | capture Mentions, contrôle métier « protection des données présente » |

Contrôle métier après build : 1 ALERTE « préférentiel », déjà vérifiée par la revue (la fiche annuaire de Gilles
Vandermeeren emploie le terme). Aucun texte du premier écran de l'accueil modifié : image OG conservée.
`DESIGN.md` mis à jour (épinglage retiré).
