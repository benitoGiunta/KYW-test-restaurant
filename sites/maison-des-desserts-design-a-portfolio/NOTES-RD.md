# NOTES R&D : site A, La Maison des Desserts (skill Refero)

- Début : 22/12/2026 18:57:48 UTC. Fin : 22/12/2026 19:08 UTC (`date`). Environ 10 minutes d'horloge.
- Pages (5) : accueil, `carte/`, `fetes/`, `la-maison/`, `infos/`. Build sans erreur ; aucun débordement horizontal à 390 et 1440 px.

## Skill lue et appliquée
Refero (`~/.claude/skills/refero-design/`), invoquée par l'outil Skill. Fichiers lus :
- `SKILL.md` (en entier, via l'outil Skill).
- `references/anti-ai-slop.md` (en entier), `references/visual-workflow.md` (en entier).
- `references/typography.md` (§0, §1, §3), `references/color.md` (§0, §3), `references/copywriting.md` (début : ordre clarté > respect > caractère, faits plutôt qu'adjectifs).
- Survol des titres de `motion.md` (durées 120-200 ms, ease-out), `mcp-tools.md`, `example-workflow.md`.

## Sans MCP : ce que la skill aurait voulu faire
Avec le MCP, la skill impose d'abord `refero_search_styles` sous 3 à 5 angles (ex. « boulangerie-pâtisserie belge, site vitrine », « salon de thé patrimonial, photo d'abord », « signalétique de commerce ancien »), puis `refero_get_style` sur 3 ou 4 styles pour fixer une référence principale et 1 ou 2 détails empruntés. Ensuite `refero_search_screens` sur « menu de restaurant avec prix », « page horaires et accès », pour la structure. Pas de flows (aucun parcours en plusieurs étapes : pas de réservation en ligne). Sans abonnement, j'ai remplacé la recherche de styles par la seule source visuelle disponible et réelle : **les photos de la maison** (salle, façade, vitrine). Le verrou de référence s'appuie donc sur l'intérieur du salon, plus les règles des références embarquées.

## Discovery (format de la skill)
Je conçois un site vitrine de 5 pages pour les clients du salon de thé et de la boutique (Namurois, visiteurs du vieux Namur), sur le web, mobile d'abord. Objectif : savoir si c'est ouvert, lire la carte et les prix, appeler ou commander les fêtes. Ton : maison de commerce ancienne, précise, sans mièvrerie. Risque principal : dates incohérentes, aucune réservation en ligne. À retenir : la rayure anthracite du papier peint de la salle. Contraintes : faits sourcés uniquement, AA, mouvement réduit. Parcours : construction directe sur un verrou de référence (la R&D n'autorise pas de demander un choix entre trois directions).

## Verrou de référence
- Référence principale : l'intérieur réel du salon (photos 03, 04, 05) et la façade (01, 02). Lambris blancs, papier peint à larges rayures anthracite, chaises noires, appliques dorées, enseigne de commerce.
- À préserver : toile blanche (lambris), encre noire, rayures anthracite, angles vifs (rayon 0), photographie au premier plan.
- Emprunt limité : le rouge cerise du glaçage de l'entremets (photo 08), réservé aux appels à l'action (appeler, commander). Le statut ouvert/fermé est calculé à partir des horaires publiés.
- Rôles : cerise = CTA seulement ; rayures = décor seulement (bandeaux) ; anthracite = surface des sections photo de la salle ; vert = sémantique « ouvert ».
- Médias : vraies photos partout (astro:assets, AVIF/WebP), aucune image fabriquée en CSS. Les 3 photos « banque d'images » (16, 17, 18) et le logo de faible qualité sont écartés.
- Rejeté : crème/ivoire + serif didone + or (le site actuel et le cliché « calm editorial »), mode sombre par défaut, cartes à ombre, mot en italique dans le titre, emoji, liseré latéral.

## Registre de décisions
| Décision | Source | Règle / rôle | Pourquoi |
|---|---|---|---|
| Toile blanc froid #fcfcfb, pas de crème | photos de salle (lambris) ; anti-ai-slop #4 | fond | la crème est le défaut IA et le site actuel est sombre doré |
| Bandeaux de rayures anthracite 44 px | photo 04 (papier peint) ; anti-ai-slop #9 (primitive géométrique fidèle) | décor seulement | détail mémorable et réel, en code natif |
| Une seule famille, Archivo, axe largeur (68 % en titre, 100 % en texte) | typography §3 (règle d'une police) ; enseigne de la façade | titres en capitales condensées, interlettrage sur petites capitales | caractère de signalétique sans deuxième police ; écarte la serif didone |
| Cerise #b3122e pour les CTA seulement | photo 08 ; color §3 (60/30/10, 2 couleurs par composant) ; anti-ai-slop #8 | CTA | une seule couleur d'accent, avec un rôle |
| Rayon 0, filets de 1 px, aucune carte | anti-ai-slop #2 | structure | lignes de ticket et tableaux plutôt que des boîtes |
| Hero : photo pleine largeur et étiquette blanche qui la chevauche en bas à gauche | anti-ai-slop (« hero texte à gauche / image à droite » interdit) | média principal | l'image porte le style ; la vitrine de Noël colle à la saison |
| Prix réels sous chaque métier, sous forme de ticket | copywriting (« des faits plutôt que des adjectifs », preuve plutôt qu'emphase) | contenu | pas de slogan, des prix vérifiables |
| Carte HTML complète (13 rubriques, rubrique collante à gauche, prix en chiffres tabulaires) | brief ; typography §10 (chiffres tabulaires) | contenu | le site actuel n'a qu'un PDF |
| Frise de l'histoire qui montre les dates contradictoires | brief ; copywriting (clarté > caractère) | contenu | honnêteté sur 1946 / 1974 / 1987 / 1993 |
| Statut « Ouvert, jusqu'à 18h00 » en JS (heure de Bruxelles, exceptions des fêtes) | horaires publiés ; anti-ai-slop (« un détail mémorable ») | interaction | utile, et ce n'est pas une décoration |
| Mouvement : seulement des transitions 140-160 ms ease-out au survol ; aucune animation à l'apparition | motion.md ; `prefers-reduced-motion` | interaction | retenue |

## Direction en une phrase
Une maison de commerce namuroise en blanc lambris et rayures anthracite, avec des titres en capitales condensées comme une enseigne, des prix présentés en tickets et de la cerise seulement pour appeler ou commander.

## QA visuelle (visual-workflow)
Source de vérité : le verrou ci-dessus. Preuves : captures à 1440 et 390 px de chaque page (scratchpad). Corrigés pendant la QA : le hero coupait le titre à la ligne de flottaison (P1), la navigation débordait de 37 px en mobile (P2), « AUJOURD'HUI » débordait sur la frise (P2), « 17E » en capitales (P3), un libellé de rubrique trop long dans la navigation de la carte (P3). Résultat : validé.

## Alertes
- Horaires des ouvertures exceptionnelles des 21, 27 et 28/12 non publiés : le statut JS suppose 8h00-18h00 ces jours-là (seules les fermetures à 17h00 des 20 et 31/12 sont sourcées).
- Prix « à confirmer » affichés tels quels (chocolat viennois, mignardises, galette, biétrumés).
- Parking, transports et accessibilité : « à confirmer » (inconnus).
- Le serveur `serve.mjs` sur `dist/maison-des-desserts-design-a` ne résout pas la base `/maison-des-desserts-design-a/portfolio/` (CSS et images en 404 à l'URL `/portfolio/`). J'ai servi `dist/` et ouvert `http://127.0.0.1:4401/maison-des-desserts-design-a/portfolio/`.
- Playwright cherche `chromium_headless_shell-1248`, alors que seul le build 1243 est installé : il faut passer `executablePath: /opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`.
- La skill prévoit trois directions et un choix de l'utilisateur : étape sautée (R&D autonome), un seul verrou appliqué en construction directe.
