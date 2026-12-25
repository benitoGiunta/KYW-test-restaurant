# Révision 1 · Cabinet d’avocats STUBLA, legacy

Liste F0, F1, F2 de `REVUE-1.md`. Les F3 ne sont pas dans le périmètre de cette révision.

| Finding | Décision | Changement | Preuve |
|---|---|---|---|
| F0-1 base de l’honoraire de résultat | corrigé | `contact.astro` : « en principal et intérêts, majorés des amendes, pénalités ou accroissements » (CG 6.6) | grep `dist/…/contact/`, capture 1440 et 390 |
| F0-2 majoration d’urgence et contenu du forfait | corrigé | `contact.astro` : phrase de majoration (CG 6.3) et couverture du forfait de 10 % (CG 6.4) | grep `dist/…/contact/`, capture 1440 et 390 |
| F1-1 « Expertises » | corrigé | « Matières » : menu, bouton du premier écran, H2 de l’accueil, H1 et title de la page (URL inchangée) | grep `dist/` : 0 « >Expertises< », 0 « Voir les expertises » |
| F2-1 « Rgpd » | corrigé | `site.ts` : `/rgpd/gi` | grep `dist/` : 0 « Rgpd » |
| F2-2 titre doublé | corrigé | groupe « Autres matières » ; « Maître Urbain accompagne les clients du cabinet en ces matières. » | grep `dist/` : 0 « Pour les clients du cabinet », capture |
| F2-3 matière de Me Stubla absente de l’index | corrigé | entrée « Responsabilité civile professionnelle en matière fiscale », Me Fatmir Stubla seul, sans texte ajouté (`court` et `texte` facultatifs) | présente sur l’accueil et la page des matières, capture |

Contrôles : build passé (11 pages). Contrôle métier : alertes déjà jugées en revue (intertitres de la politique de vie privée, « préférentielles » confirmé à l’annuaire). 0 débordement à 320, 390 et 1440 sur les trois pages touchées. sloplint : 0 FAIL ; le REFLEX 44c des pages intérieures (en-tête de navigation pris pour le hero) sort aussi sur le `dist/` d’avant révision. `og.jpg` régénérée : son texte ne reprend pas le bouton modifié, image inchangée.
