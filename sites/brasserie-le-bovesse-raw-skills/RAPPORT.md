# Rapport · brasserie-le-bovesse · raw-skills · phase 3 (01/01/2027)

Sortie : dist/brasserie-le-bovesse/raw-skills/ (accueil, carte, terrasse & véranda, infos, 404). Build et `verifier-livraison.mjs` passent ; polices 56,7 Ko.

## socle_d5
Tableau dans CONTROLE.md. R14 tenu avec réserve (horaires). R10 : mesuré en phase 2 (74 liens, transition image par image), non rejoué. R7 sans objet.

## QA
- section-layout-systems : motifs rendus conformes au plan.
- design-imagery-photography : points focaux bons à 390 et 1440 ; aucune image agrandie ; srcset jusqu'à 1920 px.
- Audit (avant corrections) : 0 FAIL, 2 WARN (robots.txt, sitemap non détecté sous base).
- Corrigé : filtre de carte (R11), srcset (R5), plan d'accès illisible en mobile (R8), « Jours fériés », liseré au-dessus du pied, affirmation sur la cuisine (R14).

## Éléments manquants (en formule client)
- Vos horaires varient d'une source à l'autre : merci de nous confirmer ceux affichés.
- La carte des bières et des softs n'est pas reprise : la page Boissons en montre une sélection.
- Menu du jour, formules de midi, parking : non présentés tant que vous ne les avez pas précisés.
- Histoire de la maison, année d'ouverture, avis et presse : rien n'est affiché.
- Le menu des fêtes ne s'affiche qu'en décembre (selon la date de mise en ligne).

## Placeholders
Aucun contenu inventé ni image de remplacement. Seule mention générique : « Maquette KYW, certaines données sont illustratives ».

## Limites
Pas de nouvel audit complet après corrections (captures ciblées et mesures DOM) ; morph de transition non revu dans un vrai navigateur.
