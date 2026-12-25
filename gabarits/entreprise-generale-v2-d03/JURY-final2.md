# Jury final 2 · entreprise-generale-v2-d03 (verdict calculé par le workflow)

- **Verdict : A_REVISER**
- Motifs : note stricte 6.7 < 7.2 ; 7 F0/F1 ; 9 F2 design/usabilité > 2
- Note stricte : 6.7 · design 6.5 · usabilité 7 · créativité 7 · contenu 6
- Étalon : en dessous (gabarit design 6.5 / créativité 7 ; étalon design 7.5 / créativité 6.5)
- Signature sur image fixe : partielle

## Corrections demandées

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F0 | contenu | Chronologie « Au départ / Première étape / Travaux réalisés / Étapes du chantier » sur photos groupées par ressemblance (illustratif) : retirer dans `src/pages/realisations/[slug].astro`. |
| 2 | F0 | contenu | Statuts « En cours » / « Terminé » déduits des photos (chantiers_en_cours null) : retirer statut, etatDe et la mention d'état de metaDe (`src/data/voix.ts`). |
| 3 | F0 | contenu | « samedi et dimanche fermé », « Fermé, ouvre lundi à 8 h » déduits (données : lundi-vendredi 8-19 seulement ; fermeJoursFeries forcé). Défaut du socle. |
| 4 | F2 | design | Signature partielle sur image fixe : à 1440 et 1024 la ligne ouverte remplit le premier écran ; réduire la hauteur de la mosaïque. |
| 5 | F3 | contenu | /entreprise/ : « Enregistrées depuis le 4 août 2010 10 capacités », ponctuation. |
| 6 | F3 | contenu | Fiche grange sans majuscule ; fiche abords « feuilles et outils sur le chantier » dans le récit. |
| 7 | F1 | contenu | Étapes / Première étape / Travaux réalisés = descriptions de photos : écrire demande, fait, résultat à partir des faits connus, sinon retirer l'intertitre. |
| 8 | F1 | design | Rangée ouverte sur une partie de la largeur (réalisations 1440, services) : galerie sur toute la colonne ou texte dans l'espace restant. |
| 9 | F1 | creativite | Devis = formulaire ordinaire ; présenter comme la fiche « 10 · Votre projet » qui se remplit, et reprendre cet état dans la confirmation. |
| 10 | F1 | design | Vignettes des lignes fermées en timbres : au moins doubler à 1440, recadrage choisi par chantier. |
| 11 | F2 | creativite | Grange avant/pendant/après dans le désordre : ordonner, en grand ou curseur. |
| 12 | F2 | contenu | Services : redites et bloc passe-partout « Un métier reconnu… » ; remplacer par un fait propre au service. |
| 13 | F2 | contenu | Majuscule grange, ponctuation capacités, pavé juridique en petit gris : liste courte. |
| 14 | F2 | design | 768 : galerie réduite, légendes tronquées ; galerie pleine largeur, légendes à la ligne. |
| 15 | F2 | design | Combles 390/360 : portraits à 60 % calés à gauche, très sombres. |
| 16 | F2 | usabilite | Filtres réalisations 390/360 sur trois lignes. |
| 17 | F2 | usabilite | Ligne 10 sans case « + » en mobile : bouton visible « Remplir ma ligne ». |
| 18 | F2 | usabilite | Accueil 1440 : texte et « Ouvrir la réalisation » sous la flottaison. |
| 19 | F2 | design | Entreprise 1440 : petite photo, texte loin à droite, listes identiques ; grande image, portrait d'Eric Depasse. |
| 20 | F2 | design | Zone : listes sans image ni carte, siège numéroté 05 ; tracé de zone, siège hors numérotation. |
| 21 | F2 | creativite | Numéros partout : les réserver aux chantiers. |
| 22 | F2 | usabilite | Planches normal / réduit identiques : dépliage propre, preuves de survol et de focus. |
| 23 | F3 | usabilite | Services extensions 390 : liens « Voir le chantier » collés. |
| 24 | F3 | contenu | « Fermé, ouvre lundi à 8 h » un jeudi soir 24/12 : à vérifier (25 férié). |

Preuves : `jury/final/PREUVES.md` · carte du critique : `jury/final/CRITIQUE.md`.
