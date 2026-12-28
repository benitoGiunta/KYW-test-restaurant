# RAPPORT · be-belge · raw-skills (28/12/2026)

## QA
- 5 pages (accueil, carte, maison, infos, 404), build OK, `dist/be-belge/raw-skills/`.
- axe 0 violation et aucun débordement horizontal sur les 5 pages à 1440 et 390 ; R19 complet. CLS 0 (mesure de l'agent captures, avant corrections).
- Tableau R1 à R20 : `CONTROLE.md`. Échec restant : R8 (trop de tailles de texte).
- Corrigé en phase 3 : galerie des espaces (R2), lignes à supplément de la carte, créneaux horaires mobiles, h1 de Maison (R18), répétitions (R15), `twitter:card`, titre Infos et descriptions trop longs.
- Non vérifié : détecteur Impeccable, LCP après corrections, rendu sur un téléphone réel, `audit.mjs` non relancé.

## Ce qui manque (dit au client)
- Menu du moment et ses prix : affichés sur place (le dernier menu publié allait du 13 août au 6 septembre 2026).
- Photos de plats : aucune ; la carte est composée en typographie.
- Carte des boissons hors sélection de vins : non présentée.
- Plan d'accès : schéma dessiné, l'itinéraire s'ouvre par le lien.
- Année d'ouverture et équipe : non présentées.

## Hypothèses
- Mention obligatoire « Maquette KYW, certaines données sont illustratives » portée par le pied KYW.
