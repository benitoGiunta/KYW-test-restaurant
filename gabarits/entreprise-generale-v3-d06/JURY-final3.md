# Jury final 3 · entreprise-generale-v3-d06

Verdict calculé par le workflow (recopié tel quel, non discuté) :

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.55 < 7.2","4 F0/F1 (dont 1 des règles v3)","6 F2 design/usabilité > 2"],"note_stricte":6.55,"notes":{"design":6.5,"usabilite":7,"creativite":6.5,"contenu":5.5},"lecture_5s":{"que_fait":"Entreprise générale à Malonne : construction, rénovation et aménagements, du gros œuvre aux finitions.","services":"Rénovation et transformations ; toiture, isolation et façade ; construction neuve et gros œuvre ; extensions et annexes ; aménagements intérieurs ; aménagements extérieurs.","contact":"Bouton « Demander un devis » ou téléphone 0479 25 26 16, présents dans l'en-tête et le héros.","effort":[]},"grille":{"services_visibles":"ok","hierarchie":"defaut","interaction_utile":"ok","pages_structurees":"ok","finition_pro":"defaut","segment_equilibre":"ok"},"etalon":{"lecture":"en_dessous","gabarit":{"design":6.5,"creativite":6.5},"etalon":{"design":8,"creativite":7.5}},"signature_image_fixe":"tenue"}
```

## Corrections (verdict calculé)

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F1 | contenu | Accueil : la section des engagements est remplacée par des données de registre (fondateur, inscription BCE/TVA, capacités). Les cinq engagements du dossier, dont la passion du métier et « Des finitions soignées et durables », ont disparu du site, contre le cahier (structure, composant Engagements, consignes de construction). Fichier : src/components/Engagements.astro. |
| 2 | F2 | contenu | Fiche « Terrasses et allées en pierre bleue » : des photos de quatre chantiers différents selon actifs.json sont titrées « En photos, dans l'ordre du chantier » sous « Le chantier ». |
| 3 | F2 | contenu | Accueil, bloc équipe : le paragraphe et le premier point « Le fondateur sur chaque chantier » répètent la même information (fondateur, bachelier, deux ouvriers, apprenti). |
| 4 | F2 | contenu | Accueil : la liste des capacités enregistrées cite chauffage, climatisation, sanitaire, gaz et électrotechnique, lisibles comme des services proposés alors qu'ils ne figurent pas parmi les six services. |
| 5 | F3 | contenu | Fiche bâtiment en pierre : « Ce que nous y avons fait » commence par l'état initial (« Au départ, une grange… dans un jardin en friche »), qui n'est pas un travail réalisé. |
| 6 | F3 | design | Fiche combles à 1440 : grande zone vide à côté de la colonne « Ce que nous y avons fait » ; sur les fiches, l'intertitre « À l'arrivée » est collé au texte qui précède. |
| 7 | F3 | design | renovation-03, sombre et molle, en tête de la fiche combles et en carte sur /realisations/. |
| 8 | F3 | usabilite | Formulaire mailto (« il reste à l'envoyer ») : décision de socle en attente ; aucune réception simulée. |
| 9 | F3 | contenu | Cinq pages sous le seuil de mots (registre et quatre fiches) : données nulles au dossier, rien à inventer. |
| 10 | F1 | design | accueil-1366x768-haut.jpg, planche-realisations-normal-pleine.jpg : le héros montre un mur rapiécé et un sol nu ; la photo des combles est sombre, celles des terrasses surexposées. Mettre en héros un chantier fini et flatteur, retoucher ou écarter les photos faibles. |
| 11 | F1 | contenu | planche-accueil-normal-pleine.jpg, planche-services-interieur-normal-pleine.jpg : « Capacités entrepreneuriales enregistrées », « statut actif, assujettie à la TVA », « Accès à la profession reconnu » se lisent comme un extrait de registre. Les remplacer par des preuves compréhensibles par un client et laisser la TVA au pied de page. |
| 12 | F2 | contenu | planche-accueil-normal-pleine.jpg : dans le bloc « Une petite équipe », le paragraphe et « Le fondateur sur chaque chantier » disent la même phrase deux fois. Supprimer le doublon. |
| 13 | F2 | design | interaction-aplats-1440x900.jpg : une fois l'aplat ouvert, sa bande de titre répète les deux liens affichés en grand juste dessous. Ne garder que le nom de la famille dans la bande. |
| 14 | F2 | design | interaction-aplats-1280x720.jpg, planche-accueil-reduit-pleine.jpg (390) : la photo « Construire » est coupée par la bande suivante à 1280x720 et cadrée sans toit sur téléphone. Fixer le ratio et le point de cadrage, borner la hauteur à la fenêtre. |
| 15 | F2 | contenu | planche-realisations-annexe-brique-foncee-normal-pleine.jpg et salle-de-bain-sous-toiture : ajouter le besoin, la commune, la durée et le résultat ; remplacer « Pendant le chantier » répété quatre fois par des légendes propres ; ajouter une photo finie de l'annexe ; ne plus décrire trois fois la douche à mosaïque. |
| 16 | F2 | design | planche-services-renovation-normal-pleine.jpg, planche-services-interieur-normal-pleine.jpg : « Pour quels projets » est une liste nue en gros caractères et « Chantiers de ce métier » laisse un tiers vide. Illustrer les types de projets, faire du déroulé une vraie séquence, équilibrer la grille. |
| 17 | F2 | usabilite | planche-services-normal.jpg (1440) : le premier écran de la page Services ne montre aucun nom de métier, seulement « Rénover » et le haut des photos. Réduire l'en-tête ou le ratio des images. |
| 18 | F2 | usabilite | planche-realisations-normal-pleine.jpg (390 et 360) : sept filtres empilés repoussent les photos vers le bas. Passer à une rangée défilante ou à trois familles. |
| 19 | F2 | technique | contact-envoi-1440.jpg, accueil-envoi-390.jpg : le formulaire ne fait que préparer un e-mail ; sans messagerie configurée, la demande se perd. Envoyer réellement la demande. |
| 20 | F3 | contenu | planche-services-renovation-normal-pleine.jpg : « Combles aménagés », étiqueté « Aménagements intérieurs », figure dans les chantiers de la rénovation. Choisir un chantier de rénovation ou expliquer le lien. |
| 21 | F3 | design | planche-accueil-normal-epingles.jpg (positions 2 et 4) : les titres recouverts sont tranchés à mi-ligne pendant le glissement. Effacer le contenu sortant avant qu'il soit coupé. |
| 22 | F3 | design | interaction-aplats-1440x900.jpg : « Demander un devis » figure dans l'en-tête, le héros et chaque aplat. Retirer celui des aplats. |
| 23 | F3 | contenu | accueil-1366x768-haut.jpg : « pour vos travaux » remplit le titre sans rien dire. Raccourcir ou dire ce qui distingue l'entreprise. |
| 24 | F3 | design | planche-accueil-normal.jpg (390) : « Entreprise Depasse » passe sur deux lignes dans l'en-tête. Réduire les boutons ou le logotype. |
| 25 | F1 | design | R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs) (CRITIQUE.md) |
| 26 | F2 | design | R2 hiérarchie : trop de texte, de titres ou d'images par écran (CRITIQUE.md) |
