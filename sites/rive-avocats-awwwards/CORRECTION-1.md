Anti-slop : avant 11/3 → après 11/3 (Impeccable 4.13.20)

# Correction 1 : Rive Avocats, awwwards (24/12/2026)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| R1 | langue (mineur) | corrige | espace insécable avant « : ; ? » dans les textes des pages Accueil, Matières, Rendez-vous, Mentions et `data/site.ts` | capture `.shots-a4-apres-rive-avocats-awwwards/mentions/planche.png` (supprimée après lecture) ; « formulaire : » tient sur la ligne à 390 px |
| R2 | fonctionnel (mineur) | corrige | numéros de Mentions en liens `tel:` ; cible de 44 px (`site.css`) | mesure Playwright 390, 360 et 1440 px : 44 px, débordement 0 ; même planche |

Contrôles sur le dist local : build OK, scan brouillon 0, mesure anti-slop inchangée. Captures après correction regardées : Mentions, Accueil, Matières, Rendez-vous, Honoraires (desktop et mobile).

## a_verifier
- Barreau d'inscription des avocates : non confirmé, donc non affiché (Mentions et fiches).
- Numéro BCE : seul celui de Me Rosalie Dognies est au dossier ; ceux de Me Richir et Me Velle manquent.
- Hélène Gribomont : « avocate collaboratrice » (accueil du cabinet), alors que la page de Me Richir la nomme « sa partenaire » ; aucun portrait affiché.
- Forme juridique du cabinet : absente du dossier, non affichée.
