# Tariki, site A : notes R&D (Refero skill)

## Skill utilisée
- **refero-design** (referodesign/refero_skill v1.0.4), invoquée avec l'outil Skill. Pas de MCP Refero, donc pas de recherche `refero_search_styles/screens/flows`. J'ai appliqué la variante « sans outils » prévue par la skill : recherche dans les références embarquées et dans les références fournies par le client.
- Fichiers lus : `SKILL.md`, `references/anti-ai-slop.md` (en entier), `visual-workflow.md` (en entier), `typography.md` (§0-3, §8-9), `color.md` (§0-3), `motion.md` (§2-3), `copywriting.md` (hero, preuves, phrase à retenir), `craft-details.md` (focus), `example-workflow.md` (forme du verrou et du journal de décisions).
- Recherche avant le design (Refero n'ayant pas de styles, ce sont les références d'ici) : captures du site Wix actuel, **affiche de la carte du soir** (`photos/06-carte-soir-la-carte.jpg`), logo (couleur ocre mesurée à #D8AC68 avec sharp), les quatre photos.

## Verrou de référence
- **Référence principale** : la carte imprimée du restaurant. Feuille blanche, repères de coupe aux coins, grille nom en gras / description / prix, grotesque noire, filets fins, libellé vertical ocre « Soir / Midi ».
- **À conserver** : canevas blanc (pas de crème), grotesque seule (Schibsted Grotesk) pour tout le texte, prix en colonne, repères de coupe, libellés verticaux.
- **Emprunts limités à** : (1) les braises en grande photo encadrée comme une planche imprimée ; (2) le feu de camp sur fond noir, intégré à une seule bande « nuit » pour la réservation.
- **Rôles** : noir = action (comme le bouton « Réserver une table » du site actuel) ; ocre #D8AC68 = décor seulement (flamme, point « aujourd'hui », étape Namur) ; ocre foncé #8A5A14 = sur-titres et libellés verticaux (contraste AA de 5,9:1) ; l'arabe (Noto Naskh) sert seulement aux noms (طريقي, pays du chemin) ; la serif du logo reste dans le logo.
- **Rejeté** : crème avec titre serif et mot en italique, sombre par défaut, cartes à ombre, dégradés « feu » en CSS, photos de plats inventées. L'arcade (image IA) n'est pas utilisée.

## Direction en une phrase
La carte imprimée de Tariki devient un site : feuille blanche, grotesque noire très grasse, repères de coupe et prix en colonne, avec le feu de bois en seule image, encadré comme une planche.

## Trois apports concrets de la skill
1. **Le verrou de référence et l'interdiction de moyenner** m'ont fait prendre l'affiche de la carte comme référence principale, au lieu du réflexe « restaurant levantin = crème, serif, terracotta ». Ses traits (repères de coupe, rangées nom / description / prix, « Soir » vertical) structurent toutes les pages.
2. **Des rôles fixes pour chaque couleur** (anti-slop n° 8) : l'ocre du logo ne passe jamais en fond ni en bouton. Une variante foncée a été créée pour le texte, et un contraste AA a été vérifié pour chaque rôle.
3. **Le média garde son rôle** (anti-slop n° 9) : sans photo de plat ni de salle, je n'ai rien simulé. Le feu reste photographique, la typo et le tracé du chemin (Syrie → Namur, noms arabes) portent le reste. Le contrôle visuel (P0-P2) a mené à quatre corrections : chiffres tabulaires qui espaçaient mal la ponctuation, horaires coupés au trait d'union sur mobile, bord carré de la photo du feu fondu par un masque radial, filets alignés sur la grille.

## Alertes
- La skill est conçue autour du MCP Refero payant. Sans lui, la phase « styles / screens / flows » se réduit à la méthode, et les références viennent du client et du jugement de l'agent. Ce n'est pas la recherche fondée sur un catalogue que promet la skill.
- La skill recommande de proposer 3 directions puis de faire choisir l'utilisateur. C'était impossible ici (travail autonome) : une seule direction a été verrouillée.
- Les prix sont ceux de la version /la-carte, marqués « à confirmer ». La formule « Le début du voyage » (18 €/pers.) est aussi marquée à confirmer. Les noms arabes des pays sont des traductions usuelles, ajoutées par moi.
- Playwright du dépôt attend chromium 1248 alors que 1243 est installé : `executablePath` a été forcé sur `/opt/pw-browsers/chromium_headless_shell-1243/...`.
- Le logo PNG est petit (403 px une fois rogné), ce qui suffit pour l'en-tête et la carte mais pas pour un grand format.

## Durée
Environ 40 minutes.
