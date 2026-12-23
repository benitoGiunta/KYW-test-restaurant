# Fiche · avocats-d12 « Table du premier rendez-vous »

**Pour qui.** Cabinet d'avocats généraliste ou orienté particuliers (accident, roulage, bail, construction, famille,
créance) qui reçoit sur rendez-vous et a une personne à l'accueil identifiable. Gamme : accessible, claire, rassurante.
Peu adapté à un cabinet d'affaires pur ou à une étude qui veut un registre institutionnel.

**Parcours.** Choisir sa situation, cocher les pièces qu'on a (facultatif), demander un rendez-vous : la liste suit
vers le formulaire (envoi par e-mail préparé, mailto). Téléphone et horaires sur le badge d'accueil ; en mobile,
barre basse fixe avec le bouton de rendez-vous.

**Pages (14).** Accueil, 6 situations, matières, équipe, honoraires, rendez-vous, contact, mentions, 404.

**Sections et composants.** `Table` (farde + documents + badge), `Doc` (documents SVG vierges cochables), `Badge`
(retournable : horaires au dos), `Bande` (farde des pages intérieures), `Demande` (formulaire avec la liste).
Mouvement : `src/motion/farde.ts` (état en sessionStorage), `src/motion/table.ts` (chute, glisser, fermeture, desktop
à partir de 1024 px ; reduced motion : sans mouvement). Contenu dans `src/data/site.ts`, palette dans `tokens.css`.

**Limites.** Envoi par mailto, sans serveur : ni pièces jointes ni accusé de réception. Glisser réservé au pointeur fin
(clic et clavier partout). À 1024-1440 px, la table commence sous le titre : une partie est sous la ligne de
flottaison sur les écrans bas ; le bouton de l'en-tête reste visible.

**Données exigées.** Situations types (phrase du client) et pièces utiles par situation et par matière (à valider par
le cabinet), matières, équipe avec photos, personne d'accueil, horaires, adresse, téléphone, e-mail, honoraires.
