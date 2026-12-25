Anti-slop : avant 4/1 → après 4/1 (Impeccable 4.13.20)

# CORRECTION-1 : andre-ghesquiere awwwards (24/12/2026, avocat v2)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| P-01 | langue | corrige | « Pensez à vérifier… » remplacé par « Si vous avez une assurance de protection juridique, consultez votre contrat. » | scan brouillon : 0 ; planche après correction (Rendez-vous, 390) |
| P-02 | contenu | corrige | pied : « Horaires et accès » devient « Horaires et adresse » | planche après correction (Mentions, 1440 et 390) : `.shots-a4-apres-andre-ghesquiere-awwwards/planche.png`, supprimée après lecture |
| P-03 | contenu | refuse | TVA « BE + n° BCE » gardée (assujettissement noté BCE dans donnees.json) ; `a_verifier` : aucun numéro publié par le cabinet | donnees.json `mentions.note` |
| B-01 à B-03 (bords 1440) | disposition | refuse | image du hero à fond perdu sur le bord droit : voulu (concept « Le seuil ») | planche accueil d-01 |
| B-04 (bords 390) | disposition | refuse | faux positif : `span.sr-only` « Matières de », non visible | bords-awwwards.json ; planche accueil m-02 |

## à vérifier
- Adresse : 343 boîte 4 (BCE, annuaire) contre 317 (site du cabinet).
- GSM de Me Ghesquiere : 0475 (site, repris) contre 0495 (BCE).
- Agrément de médiation : « matière familiale » affiché (annuaire) ; le site dit aussi civile et commerciale.
- Numéros de TVA des Mentions (P-03).

## Contrôles
Build OK ; scan brouillon 0 ; contrôle métier 0 alerte ; grep § 9 : seuls des « % » de styles ; téléphone au premier écran et aucun débordement à 320, 360, 390, 900, 1024, 1100, 1280.
