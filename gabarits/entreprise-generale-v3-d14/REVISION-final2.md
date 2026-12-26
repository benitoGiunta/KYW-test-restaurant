# Révision finale 2 · entreprise-generale-v3-d14 (26/12/2026, verdict JURY-final2 A_REVISER, note stricte 6,8)

## Arbitrages
- **Avance automatique retirée** (F1 usabilité) contre la consigne du cahier « avance 5 s, Pause » et DESIGN.md : ordre du rôle 08, F1 avant consigne du cahier. La phrase ne change plus qu'au choix du visiteur (clic ou balayage) ; jauge, Pause et écouteurs de survol / focus / hors écran supprimés. DESIGN.md (« change seule toutes les cinq secondes ») est donc dépassé sur ce point.
- **Photo d'ouverture gardée sur `annexe-02`** (coque sans menuiseries) malgré « préférer un ouvrage fini » : la photo d'ouverture est une consigne du cahier fixée par la revue de collection (directions.json, matrice de diversité, 2 accueils par chantier au plus) ; la seule annexe finie (`annexe-05`) est la couverture de la rangée d'accueil `annexe-bois-terrasse`. Le recadrage paysage montre désormais l'annexe entière et la maison.
- **Images à 768 en pleine colonne** : non appliqué ; ces photos sont bornées à leur `largeur_max` (500-600 px pour une colonne de 704 px), consigne du cahier et charte de véracité. Piste : composition photo | liste à 600-899 px.
- **Avant / pendant / après de la grange** : la série vérifiée (SERIES) a trois états mais le dernier (`transformation-03`) est `en_cours` ; il est titré « Le pignon vitré », jamais « après ». Pas de reprise sur l'accueil (photo déjà dans la rangée, règle « jamais répétée »).
- **Repère « n/N » des trois états retiré** après une première version (R : aucun compteur décoratif hors course épinglée).

## Corrections (ordre du verdict)
| # | Niv. | Fait | Preuve / raison |
|---|---|---|---|
| 1 | F2 design | Fait | Fiches à 1-2 vues : grille `vues--court` 2fr / 1fr à ≥ 900 px, à droite « Le service de ce chantier » (nom lié en grand, résumé). Captures `combles.png`, `garage.png` (1440). |
| 2 | F2 design | Fait | `.devis-tel__num` : `min(3.25rem, 13cqi, 9.5vw)`, ≥ 900 : `4.2vw`. Mesure : 390 h1 42,9 / tél 37,1 ; 360 h1 39,6 / tél 34,2 ; 1440 h1 66,2 / tél 52 ; 1366 h1 62,8 / tél 52 (plus grand texte hors h1). |
| 3 | F3 usab. | Non fait | Envoi réel : décision de la session mère (défaut commun n° 4), socle. |
| 4 | F3 contenu | Non fait | Sous-titre « Devis gratuit… » : écart assumé (cliché). |
| 5 | F3 contenu | Non fait | « 25 ans de métier » : donnée validée par la revue ; conflit à trancher par la session mère. |
| 6 | F3 contenu | Fait | recit.ts : « drainage » → « égouttage » (grep : 0 « drainage »). |
| 7 | F3 contenu | Non fait | Photo de toit plat : demandée au client (`a-demander-au-client.md`). |
| 8 | F3 design | Non fait | Réserve de hauteur du h1 (six fins) : inchangée, nécessaire à l'immobilité. |
| 9 | F3 usab. | Partiel | 360×740 : « Voir : … » bas à 730 px, bouton de devis sur la même ligne, dans la fenêtre. Filtre à résultat unique : non traité. |
| 10 | F3 tech. | Non fait | page-pauvre : limite des données (commune, durée, contrainte demandées au client). |
| 11 | F1 design | Fait (partiel : photo) | ≥ 900 : colonnes 1fr / 1fr, photo 4:3 (611×458 à 1440, 613×460 à 1366), plan profond décalé derrière ; 600-899 : 4:3. Captures `accueil-1366.png`, `accueil-1440-toiture.png`, `accueil-390.png`. Photo fixée par le cahier (voir Arbitrages). |
| 12 | F1 usab. | Fait | Lien `[data-voir]` « Voir : <service> » à côté du devis, suit le choix (clic Toiture → `/services/toiture-facade/`, « Voir : Toiture, isolation et façade ») à 1440, 1366, 390, 360 ; `[data-pause]` : 0 ; texte du trou identique après 6,5 s sans clic (4 tailles) ; légende sous la photo retirée (redite). |
| 13 | F2 design | Non fait | Voir Arbitrages (largeur_max). |
| 14 | F2 design | Fait | Même correction que n° 1 (combles, garage « Aussi sur ce chantier »). Filtre des réalisations : non traité. |
| 15 | F2 créa. | Fait (fiche) | Grange : les trois états de la série vérifiée côte à côte en tête de fiche (`ol.etats`, titres « Avant les travaux », « L'isolation de la façade », « Le pignon vitré »), retirés de la galerie. Captures `grange.png`, `grange390.png`. Accueil : non (voir Arbitrages). |
| 16 | F2 usab. | Fait | Trou du héros et « J'ai … » intérieurs sans soulignement (bande rose pâle basse au héros, couleur seule ailleurs) ; noms de service de l'accueil soulignés à 35 % au repos + flèche « → ». |
| 17 | F2 usab. | Non fait | Comme n° 3. |
| 18 | F2 contenu | Fait | Phrase concaténée remplacée par « Ce que nous faisons aussi dans ce service : » + liste + lien « Voir le service « … » ». |
| 19 | F2 contenu | Non fait (donnée null) | Commune, durée, contrainte, résultat, avis : null au dossier ; ajoutés à `data/portfolio-entreprise-generale-v3/client/a-demander-au-client.md`. |
| 20 | F2 contenu | Partiel | Zone allégée (texte courant, lieux en 600, plus de gros gras) et carte blanche ; aucun portrait d'Eric Depasse au dossier (visages non reconnaissables) : demandé au client. |
| 21 | F2 usab. | Fait | Sequence : étapes inactives à 0,42, filet 4 px rose et titre rose sur l'étape active. |
| 22 | F2 usab. | Fait | Panneau du menu : six pages de service sous les trois liens (prop facultative `panneau` d'EnTete, socle intact sinon). Capture `menu-390.png`. |
| 23 | F3 design | Non fait | Recadrage piscine / combles : coût > une ligne. |
| 24 | F3 design | Non fait | Écart « Ce qui a été fait » à 390 : non traité. |
| 25 | F3 contenu | Partiel | Garage : « J'ai un garage à construire » au lieu de « une dalle à couler ». Répétitions inter-pages : non traitées. |
| 26 | F1 design (R8) | Fait | Relief par plans : repère d'intertitre (filet rose 3 rem × 4 px) sur chaque section, catégories de services et carte d'équipe sur surface blanche bordée au-dessus du rose, photo du héros sur un plan profond décalé, filet clair sur les vignettes de la rangée. Aucune ombre ni effet ajouté. |

Captures : `/tmp/claude-0/s/467410499116/scratchpad/entreprise-generale-v3-d14r/` (`a.jpg`, `b.jpg`, `c.jpg`). Contrôle : `qa/controle-revision-final2.json`.
