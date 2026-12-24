# Versions des agents avocat

Deux agents, dupliqués le 23/12/2026 des agents restaurant en vigueur (développement approche 8, correction
approche 6), puis adaptés au métier d'avocat et à sa déontologie. **Les agents restaurant ne sont jamais modifiés
par ce chantier** ; les agents avocat ne lisent que leurs propres fichiers (`agents/avocat/vN/`), plus les outils
partagés (`scripts/`, `packages/kyw-footer`, `.claude/skills/`, `agents/anti-slop/skills/`, `agents/sobriete.md`).

Règles de version (demande du porteur, 23/12/2026) :
1. Une version ne change jamais pendant qu'un lot l'utilise (mode figé : leçons proposées dans
   `data/usage/<campagne>/lecons-proposees/`, amendements dans `dev-resume.json`).
2. À la fin d'un lot, un **agent reviewer indépendant** (contexte neuf : il ne voit que les sites produits, les
   mesures et les agents) écrit la version suivante dans un nouveau dossier `agents/avocat/vN+1/` et une nouvelle
   ligne ci-dessous ; s'il juge qu'aucun changement n'est utile, il reconduit la version et le justifie ici.
3. Chaque version garde ses fichiers : `agents/avocat/vN/` (développeur, rôles, déontologie, leçons figées, messages
   de lancement) et `.claude/agents/identifier-rectifier-site-avocat-vN.md` (correctif).

## En vigueur

| Lot (base KYN) | Campagne | Développeur avocat | Correctif avocat |
| --- | --- | --- | --- |
| 10 · Avocats lot 1 | `avocats-1` | **v1** | **v1** |
| 11 · Avocats lot 2 | `avocats-2` | v2 (à écrire après le lot 1) | v2 |
| 12 · Avocats lot 3 | `avocats-3` | v3 ou v2 reconduite | v3 ou v2 reconduite |

## Historique

| Version | Date | Développeur avocat | Correctif avocat | Décidée par |
| --- | --- | --- | --- | --- |
| v1 | 23/12/2026 | Copie de l'approche 8 restaurant (`agents/avocat/v1/workflow-avocat.js`) : recherche **cabinet** (avocats, barreau, matières, honoraires publiés, rendez-vous, aide juridique, mentions ; arrêt « hors métier ») ; portfolio sur les gabarits **avocats-d01 à d15** ; awwwards et legacy transposés (pages matières, cabinet, rendez-vous, honoraires si publiés, mentions ; JSON-LD `LegalService` ; concepts et thèmes Hallmark du métier, clichés interdits) ; **déontologie** (`v1/deontologie.md`) imposée à tous les rôles : aucun avis, témoignage, chiffre, promesse, comparaison, « spécialiste » non prouvé, aucun contenu illustratif hors mention maquette, mise en garde de confidentialité sur les formulaires, mentions légales de la profession, accessibilité AA renforcée ; relecteur : F0 `deontologie` ; anti-slop : formules creuses du métier ; mode figé. | Copie de l'approche 6 restaurant (`.claude/agents/identifier-rectifier-site-avocat-v1.md`) : catégorie **`deontologie`** bloquante (grep du § 9 + lecture), tout fait absent du dossier retiré (jamais « à vérifier » inventé), formules creuses du métier dans le garde-fou anti-slop ; pages cibles des captures : matières, rendez-vous, contact, honoraires, cabinet, mentions (`scripts/captures-pages.sh` détecte `data/avocats/<slug>/`). | Orchestratrice avocats, sur demande de Benito |

## Changements de process (sans nouvelle version)

| Date | Changement | Fichiers |
| --- | --- | --- |
| 23/12/2026 | Outils partagés rendus compatibles avec les avocats, sans effet sur les restaurants : `index.mjs` lit aussi `data/avocats.json` ; `message-lancement.py` lit le dossier des messages dans le champ `production` de la fiche de campagne (défaut `agents/production`) ; `captures-pages.sh` choisit les pages cibles avocat quand `data/avocats/<slug>/` existe. | `scripts/index.mjs`, `scripts/message-lancement.py`, `scripts/captures-pages.sh` |
