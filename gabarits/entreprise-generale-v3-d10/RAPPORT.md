# Rapport QA · entreprise-generale-v3-d10

Concept : le premier écran est un seuil, la porte au centre, les services de dehors à gauche, ceux de dedans à droite, une bascule pour montrer un côté.

## Contrôle (26/12, phase 3, essai 1)
`capture-gabarit` : 20 pages, 800 captures, 0 erreur. `controle-gabarit` (`qa/controle-build.json`) : 0 FAIL, 13 WARN. Aucune correction de code nécessaire.

## WARN justifiés
- `cliche-metier` (accueil, « devis gratuit ») : étape « Devis » de `methode`, fait présent dans les données du client.
- `page-pauvre` (12) : /realisations/ 143 mots sur 150, /services/extensions/ 239 et /services/toiture-facade/ 242 sur 250, 9 fiches à 115-169 sur 250. La matière manque (une phrase de contexte par chantier) ; aucun remplissage. À demander au client : quelques phrases par chantier.

## Vu sur les planches (accueil, services, fiche, index, contact, 404)
Pas de composition cassée de 360 à 1440. Signature lisible au repos ; la mi-course a été vérifiée en phase 2. Les photos floues des combles restent sombres sur la fiche (voir FICHE, limites).

## Leçons structurelles
- Un composant de rangée restylé en grille sur les pages intérieures se cible par `#realisations` (le style scopé gagne à spécificité égale).
- Hauteur des listes du seuil et de la photo partagée par une variable (`--h-photo`) : pas de hauteur fixe sur les vues.

## Contrôle après révision des heros (26/12, phase 3, étape heros, essai 1)
Rebuild, élagage, `capture-gabarit` (20 pages, 800 captures, 80 planches, 0 erreur), `controle-gabarit` (`qa/controle-heros.json`) : 0 FAIL, 13 WARN (page-pauvre 12, cliche-metier 1, justifiés ci-dessus). Planches accueil, service et contact et premier écran 1440 lues : fond pierre chaude, plans chaux et ardoise, aucune composition cassée de 360 à 1440. Aucune correction de code. `apercu.png` recopié de la capture 1440×900.
