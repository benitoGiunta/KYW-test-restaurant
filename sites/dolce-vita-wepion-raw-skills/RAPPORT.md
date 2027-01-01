# Rapport QA · La Dolce Vita (Wépion) · raw-skills

## État
Build et contrôle de livraison passent (5 pages, `dist/dolce-vita-wepion/raw-skills/`). R1 à R22 : voir `CONTROLE.md`.

## Corrections de phase 3
- Photos : srcset jusqu'à la largeur native (néon et assiettes étaient servis trop petits).
- Typographie : espaces insécables, ligne d'enseigne mobile à 15 px, ombre sur le h1 d'accueil.
- Pied : potence entière. Mobile : cibles tactiles agrandies.

## Restes connus
- Pied KYW : mention à 4,36:1 sur la 404 (axe) ; le paquet `@kyw/footer` ne se surcharge pas.
- Liens de navigation mobile à 37 px de haut (au-dessus du minimum AA de 24 px).
- Audit : pas de robots.txt ; le sitemap est `sitemap-index.xml`. Deux répétitions sur infos (adresse, réseaux : page et pied).
- Détecteur Impeccable et test sans JS non relancés en phase 3. Modern Web Guidance non consulté.

## Placeholders
Aucun texte de remplissage visible ; seule la mention « Maquette KYW, certaines données sont illustratives ».

## Éléments omis (à demander au client)
- Nombre d'avis Google, date exacte d'ouverture, nom complet du chef, nombre de couverts.
- Photos absentes du dossier : plat de l'ardoise du moment en saison, portrait de l'équipe.
