# Défauts communs — collection entreprise-generale-v2 (étape 7b, 24/12/2026)

Sources : premiers jurys d01 (5,7), d02 (5,75), d03 (6,45) ; contrôles des 15 gabarits.
Vérification après correctif : 15 gabarits rebâtis ; contrôle ciblé (/devis/, /entreprise/, une fiche) 0 FAIL ;
aucune erreur JavaScript sur les 15 /devis/ ; socle du métier 0 FAIL (21 pages).

## Corrigés (socle du métier puis 15 gabarits)

| Défaut | Jurys | Correctif |
|---|---|---|
| « joindre en réponse à notre premier e-mail » : déroulé absent des données, e-mail facultatif | d01, d02 | `Formulaire.astro` : « Photos ou plans : envoyez-les à » + e-mail de l'entreprise |
| Devis : neuf champs d'un bloc | d02, d03 | facultatifs repliés sous « Ajouter des précisions », message visible, ouverture sur erreur ; `replier={false}` sur d13 (étapes) et d15 (groupes) |
| Légendes longues, « photo prise en cours de chantier » répété ou contradictoire, notes internes | d01, d02, d03 | `metier.ts` : légende coupée au « ; », état ajouté seulement si le sujet ne le dit pas ; `charger.ts` : notes retirées des sujets |
| Fiche : « Travaux concernés » attribue toute la famille de services au chantier | d02, d03 | titre « Services liés à ce chantier » ; socle : « Ce service comprend » avant les postes |
| Rôle redit par le nom (« Un apprenti, Apprenti ») | d01 (fichier du socle) | `charger.ts` : rôle retiré |
| « personne physique (Depasse, Eric) », titre « Les données de » | d02, d03 | `charger.ts` : « Entreprise en personne physique (Eric Depasse) » ; titre « Identité de l'entreprise » |

## Gabarits non couverts par le script (au réviseur)

- Légendes écrites par le gabarit, non touchées : d02 (`data/chantier.ts`), d09 (`data/d09.ts`), d12 (`etat`), et les
  comptes « dont N en cours de chantier » (d01, d04, d09, d10, d11).
- d07, d14, d15 : phrase propre sur les postes du service, à relire.
- Ordre de /entreprise/ (données légales en dernier) : corrigé au socle du métier seulement, chaque gabarit a sa page.

## Communs non corrigés par script (au réviseur de chaque gabarit)

- Premier écran sans image forte, photo en vignette (d01, d02, d03).
- /entreprise/ : aucune photo ni visage, registre avant les personnes (d01, d02, d03).
- Galeries et vignettes trop petites ou illisibles sur fiches et listes (d01, d02, d03).
- Première image montrée = chantier inachevé (d01, d03).
- Capacités BCE en langage de registre sur les pages services (d02, d03 ; textes propres à chaque gabarit).
- /zone/ : quatre noms sans carte ni communes (d01, d02, d03) : les données n'ont que ces quatre zones ; ne pas
  inventer de communes ni de chantiers situés.

## Socle commun (`gabarits/_socle-portfolio/`, non modifié : session mère)

- `src/components/Formulaire.astro` : la phrase `photosEnReponse` invente un échange d'e-mails alors que l'e-mail peut
  être facultatif. Proposé : « Photos ou plans : envoyez-les à <e.email> », rien sans e-mail.
- Même fichier : replier les champs facultatifs (hors message) sous `<details>`, prop `replier` pour les formulaires à
  étapes (correctif prêt dans `_socle-entreprise-generale-v2`).
- `src/data/charger.ts` (`personnes`) : retirer un rôle déjà dit par le nom (`roleUtile`, même source).
