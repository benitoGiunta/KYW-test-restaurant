# ETAT · Brasserie Le Bovesse · legacy · après construction-1
## Fait
Audit, concept, deal/draw/scaffold/stamp (Squeeze, vert 168), comps c1/c2, DESIGN.md, AUDIT.md, comp.md, contenu (`site.ts`, `carte.json` issu de donnees.json, apostrophes et œ corrigés), pages index, menu, contact, 404, photos WebP, build passe (`dist/brasserie-le-bovesse/legacy/`), sloplint src + 3 URL : 0 FAIL, 0 REFLEX ouvert.
## Reste (phases 2 et 3)
Nav mobile (pastilles sur deux lignes à 375 : à raffiner), jour courant dans les horaires, formulaire (états, `data-endpoint=""`, message), un reveal CSS au plus, trois questions de reproduction (comp.md), QA 375/1440/1920, revues, rapport RAPPORT.md, Sweep du Picks.
## Décisions et hypothèses
- Squeeze choisi pour le vert déjà dans la marque ; teinte 168 alignée sur le sapin du client.
- Horaires du site officiel (9 h à 23 h, minuit vendredi et samedi) ; Schlouk Map et Cirkwi divergent : à confirmer.
- À emporter : modalités inconnues, slot `.fill` sur l'accueil et le contact.
- Photo de clôture (serveur) : personne reconnaissable, usage d'ambiance ; à remplacer ou flouter si le client l'exige.
- Menu de Noël sans date (le dossier ne la donne que par « déc. 2026 »).
- Faux positifs sloplint : FAIL 34 sur Base.astro (clip posé en double par sécurité), 28a.
- Serveur de test arrêté ; photos dans `.hallmark/shots` non commitées.
