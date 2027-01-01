# Test de la correction approche 7 (parcours visiteur), 01/01/2027

Demande du porteur : « l'agent de vérification ne navigue pas réellement sur le site » → nouvelle version testée sur 3 sites
déjà publiés, sans rien publier, depuis la session de reporting (branche claude/youthful-johnson-rgqgo0). Agents : Sonnet,
consigne `.claude/agents/identifier-rectifier-site.md` (approche 7), hooks inactifs dans cette session (marqueur refusé
partout, planches lues quand même).

| Site | But | Parcours (défauts regroupés) | Problèmes trouvés / corrigés | Apport du parcours | Jetons agent |
| --- | --- | --- | --- | --- | --- |
| partage / raw-skills | technique | 1 (zones tactiles 26-28 px) | 6 / 5 (1 refusé) | zones tactiles portées à 44 px ; parcours après correction : 0 défaut au 2e passage (1 erreur ViewTransition intermittente au 1er) | 172 k |
| chez-guillaume / awwwards | problèmes + solutions | 2 | 5 / 5 | formulaire de réservation en `mailto:` sans retour au visiteur (non vu en approche 6) ; liens réseaux 31 px ; horloge tronquée sur iPad portrait vue grâce aux captures tablette | 182 k |
| brasserie-du-quai / portfolio | problèmes + solutions | 2 | 10 / 10 | lien de marque trop petit sur iPhone ; menu sur 2-3 lignes sur iPad paysage (vu sur la capture du parcours, pas signalé par lui) ; 1 faux positif « contenu invisible » écarté | 220 k |

Script : ≈ 1 min par site (5 appareils en parallèle), aucun jeton. Faux positifs constatés : boutons radio 18 px à
libellé de 44 px ; contenu « invisible » révélé par un défilement plus lent. Manques : texte tronqué et menu qui passe
sur plusieurs lignes à largeur tablette (à ajouter : contrôle des bords à 834 et 1194 px dans le parcours).
Valeurs « à vérifier » laissées au porteur : horaires de partage (sources tierces divergentes), lundi-mardi de
chez-guillaume, jours d'ouverture de brasserie-du-quai.
