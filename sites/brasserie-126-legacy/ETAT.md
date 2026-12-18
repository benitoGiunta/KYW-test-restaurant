# ETAT · brasserie-126 legacy · phase 1 sur 3 (18/12/2026)
## Fait
AUDIT.md, DESIGN.md (Picks, approche, tokens, composants, sur-utilisation 1 à 5), comp.md (c1 choisi), site.ts, pages index, privacy, 404, composants Nav, Hero, Cuisine, NonStop, Terrasse, Soirees, Horaires, Colophon, Photo. Build OK (dist/brasserie-126/legacy/). sloplint --render sur le rendu local : 0 FAIL, 0 REFLEX, 2 WARN (nowrap, faux positif sur libellé Astro), 1 waiver 81.
## Reste
Phase 2 : nav mobile (menu), jour courant dans Schedule, états des boutons complets, un reveal, captures 375/768/1920. Phase 3 : sweep gates § 5, revues, ligne Sweep du DESIGN.md.
## Décisions et hypothèses
- Thème Midnight (matière du fond bleu nuit d'origine), accent rose #FF3366 de l'original en oklch (swap de l'azur). Draw 560cbd : shape et hero gardés ; nav « search-led » remplacée (rien à chercher).
- Aucune carte ni prix : Rows de spécialités + slot .fill « Carte et prix à fournir ». Slot terrasse vide marqué placeholder (waive 81, rien d'à propos en bibliothèque).
- Seule photo : 851 × 315, agrandie 1,5 fois en duotone ; à remplacer.
- Adresse de donnees.json (Avenue du Bourgmestre Jean Materne 126). Bandeau cookies et crédit Resto1Click supprimés (dropped).
- ALERTE du dossier : faillite de la SRL GODELFRAY (06/03/2026), activité à confirmer auprès du client avant diffusion ; non mentionnée sur le site.
- Polices Mona Sans via Google Fonts (mentionné dans /privacy).
## Pièges
sloplint doit viser l'URL servie, pas un fichier de dist. Serveur de contrôle arrêté.
