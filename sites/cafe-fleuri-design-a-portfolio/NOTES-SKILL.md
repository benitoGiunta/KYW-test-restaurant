# Notes skill Refero — Café Fleuri, site A

Mode : **sans MCP Refero** (pas d'abonnement). La skill prévoit ce cas (« use bundled craft
references and keep the same reference-lock workflow ») : aucune recherche `refero_search_styles`
/ `screens` / `flows` n'a été faite ; les « références » ci-dessous sont des archétypes nommés
+ les fichiers embarqués `references/` (anti-ai-slop, typography, color, copywriting, motion,
craft-details, visual-workflow, example-workflow). Rien n'est tiré du catalogue Refero.

## 1. Brief (format Discovery de la skill)

```
Designing une vitrine de 4 pages pour un café-brunch de Namur, public local et étudiants, web.
Goal : comprendre l'offre (3 brunchs, fait maison) et appeler le café.
Tone : vif, gourmand, de quartier ; pas « calme éditorial ».
Main objection/risk : statut et horaires incertains, aucune photo, presque aucun prix.
Must remember : le nom « Fleuri » + la rue des Fossés Fleuris → une fleur faite de ronds (pancakes).
Constraints : Astro statique, AA, aucune donnée inventée, pas de photo.
Research needed : styles (fallback archétypes) ; pas de flow (seule action = appel).
Path : visual exploration → 3 directions écrites, choix fait par moi (sous-agent, personne à qui demander).
```

## 2. Trois directions (visual-workflow.md, étape « Three Visual Directions »)

1. **Feuille risographiée** : tract de menu imprimé en deux encres (vert sapin + framboise) sur
   papier blanc, grotesque large, formes géométriques pleines qui se superposent (multiply).
2. **Plaque de rue** : signalétique émaillée (« Rue des Fossés Fleuris »), noir/blanc, cartouches.
3. **Carnet de commande** : ticket de caisse, police mono, pointillés, perforations.

**Choix : 1 (primaire).** Raison : le seul « média » disponible est graphique (pas de photo) ; une
esthétique d'impression à deux encres est nativement faite de formes pleines → le média est
honnête (primitive code-native, pas une fausse photo). Détails empruntés : la **plaque de rue**
(2) pour le bloc adresse seulement ; le **mono + points de conduite** du ticket (3) pour les
lignes prix/étiquettes seulement.

## 3. Reference lock

```
Primary : feuille de menu risographiée deux encres.
Preserve : papier blanc (pas crème) ; deux encres seulement (vert sapin #0f3b2c, framboise
  #c4154c) ; superposition multiply des formes ; grotesque display très grand et serré ;
  densité de tract (texte bloc, filets, pas de cartes).
Borrow only : plaque de rue (bloc adresse, infos) ; mono + leaders pointillés (prix, étiquettes).
Role rules : framboise = action (bouton Appeler, liens actifs) + encre des pétales de la fleur
  (marque) ; jamais en fond de section. Vert sapin = texte et aplats de bandeau. Rose pâle
  #f4b8c8 = seulement en surimpression décorative (riso) et dans le bandeau vert.
Media strategy : aucune photo n'existe → fleur/pile de pancakes en SVG (ronds pleins,
  multiply, trame de points). Pas d'emplacement photo factice.
Reject : crème + serif + terracotta ; mot en italique/serif dans un titre ; cartes à ombre ;
  mode sombre ; indigo ; hero texte gauche / image droite générique ; emoji.
Tokens : fond #faf9f6, encre #0f3b2c, framboise #c4154c, rose #f4b8c8, filet 1.5px encre,
  rayon 0 (sauf ronds de la fleur et bouton pilule = « pastille » tampon), Bricolage Grotesque
  (display + texte) + DM Mono (étiquettes, prix).
```

## 4. Decision ledger

| Décision | Source | Règle / rôle | Pourquoi |
|---|---|---|---|
| Fond blanc papier, pas crème | anti-ai-slop #4, #7 | évite « calm editorial » | test éditorial : un café crème+serif est le cliché exact |
| 2 encres vert sapin + framboise | lock riso + données (limonade framboise, épinards/aneth) | framboise = action + marque | accent unique, 60/30/10 (color.md §3) |
| Grotesque Bricolage + DM Mono | typography.md §3 (paire justifiée : marketing + données tabulaires) | mono = prix/étiquettes seulement | un seul display, ≤4 graisses |
| Fleur de 5 ronds + cœur | brief « Fleuri » + pancakes (données) | détail mémorable unique | primitive code-native assumée (anti-slop #9) |
| Listes à filets, pas de cartes | anti-ai-slop #2 | — | aucun conteneur n'est interactif |
| Plaque de rue pour l'adresse | direction 2 (emprunt borné) | seulement bloc adresse | ancre le lieu sans photo |
| « à confirmer » visible et sourcé | brief (aucun fait inventé) + copywriting « proof beats hype » | mono discret | honnêteté = crédibilité |
| Statut d'activité en note discrète | brief | infos + histoire | ne rien prétendre de faux |
| Animations : pétales qui s'ouvrent ~320 ms ease-out, hover 120 ms | motion.md §2-3, §6 | coupées si reduced-motion | expressif rare, une seule fois |
| text-wrap: balance sur titres | SKILL.md core craft | — | pas d'orphelins à 390 |

## 5. QA visuelle (visual-workflow.md) — voir fin de fichier après build

Source truth : reference lock ci-dessus. Preuves : captures Playwright 1440 et 390 des 4 pages.
- P1 corrigé : fleur du hero mobile qui recouvrait l'étiquette (contraste) → fleur repositionnée.
- P1 corrigé : fleur des en-têtes intérieurs passant devant le titre à 390 → `isolation` + taille réduite.
- P2 corrigé : étiquette « LA CARTE » héritait de la taille du chapô ; bloc Formules centré par erreur.
- P3 restant : filets horizontaux de la grille Infos légèrement plus courts que le filet d'en-tête.
- Contrastes calculés : encre/papier 11,9:1 ; framboise/papier 5,6:1 ; blanc/framboise 5,9:1 ; rose/vert 7,5:1.
Résultat : passed (aucun P0-P2 ouvert). Quality gate : pas de crème/serif/italique, pas de cartes,
pas d'indigo, mode clair, média honnête (primitive SVG), rôles framboise respectés.
