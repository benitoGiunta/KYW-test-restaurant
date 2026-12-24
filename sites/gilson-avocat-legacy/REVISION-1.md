# Révision 1 · gilson-avocat / legacy (revue passe 1)

| Finding | Décision | Changement (fichier) | Vérification |
|---|---|---|---|
| F0-1 Mentions | corrigé | dénomination « Van de Laer & Gilson » ; « à titre personnel » retiré ; SRL sur la ligne d'Olivier Van de Laer ; responsable du traitement et contact (`site.ts`, `mentions.astro`) | grep dans `dist/.../mentions/` |
| F0-2 Chapô des compétences | corrigé | « Les matières que le cabinet pratique. » (`competences.astro`) | « Chacun des membres » absent de `dist/` |
| F1-1 Saut de l'en-tête | corrigé | `font-display: optional`, repli à chasse ajustée, graisses 400 et 600 sur un fichier, adresse et numéro sur deux lignes (`tokens.css`, `page.css`) | CLS 0,000 à 360 et 390 (CPU ×4, 4G lente, 4 pages) ; 0 débordement avec et sans polices, 320 à 1440 |
| F1-2 Portrait avant la ligne directe | corrigé | portrait après le bloc nom et boutons sous 60rem (`page.css`) | bas du bouton « Appeler » : 472 px à 320×640, 446 à 360×740, 385 à 844×390, 389 à 900×700 |
| F2-1 Termes périmés | corrigé | chômage avec complément d'entreprise, GRAPA, pratiques du marché (`site.ts`) | grep |
| F2-2 Principe « Compétence » | corrigé | complété : « Le cabinet se concentre sur certaines d'entre elles. » | lecture |
| F2-3 Formule comparative | corrigé | première phrase retirée | grep |
| F2-4 Listes sur l'ancien site | corrigé | 3 pages reprises mot pour mot (217, 128 et 80 entrées) | aucun `publications_detail` dans `dist/`, pages en 200 |

Contrôle métier après build : 0 ALERTE ; les lignes « §9 » sont des titres de publications et un diplôme. Sloplint : 0 FAIL.
L'image OG n'est pas régénérée (texte du premier écran de l'accueil inchangé).

## À vérifier avec le cabinet (`a_verifier`)

- Le BCE 0821.016.017 est rattaché à la personne dans la base ; confirmer le numéro de la SRL « Avocat Olivier Van de Laer ».
- Actualisation des termes « prépension », « revenu garanti aux personnes âgées » et « pratiques du commerce ».
- Les listes de publications sont celles des pages scrapées (dernière année de publications : 2023 en intertitre).
