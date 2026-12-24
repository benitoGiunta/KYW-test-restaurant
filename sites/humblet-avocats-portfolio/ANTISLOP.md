# ANTISLOP · humblet-avocats portfolio (avocat v1, 24/12/2026)

## Mesures (Impeccable 4.13.20, `detect --no-config` sur `dist/`)
| | Total | Slop | Quality | Défauts distincts |
|---|---|---|---|---|
| Avant | 56 | 54 | 2 | 21 |
| Après | 54 | 54 | 0 | 20 |

## Changements
- Texte : « Plaider, mais aussi négocier » devient « Plaider et négocier » (tournure « pas X mais Y ») ; 8 méta-descriptions
  de matières composées de points entiers (séparés par « ; »), sans coupure en milieu de liste.
- UI : flèche décorative retirée du renvoi « § 6 Votre demande » ; libellé du rideau de transition en casse de phrase
  (plus de capitales espacées) ; interlignage 1,3 sur `.ligne__titre` et `.lieux__titre`.
- Faux contenu : aucun trouvé (formulaire déjà étiqueté, pas d'avis ni de chiffre).
- Fait corrigé (F2-2 de REVUE-2) : « Assurance incendie » devient « Assurance RC incendie »
  (`data/avocats/humblet-avocats/donnees.json`, ligne 232).

## Gardés
- `cream-palette` (18) : papier de la direction artistique.
- `italic-serif-display` (18) : titres Boska italique, police et échelle protégées.
- `repeating-stripes-gradient` (18) : réglure du papier à 3,5 %, concept « dossier annoté ».
- Flèches → et ↗ des lignes du registre : seul repère de lien (↗ : service externe).
- « Notre approche » (écoute, confiance, franchise, conviction) : mots du site du cabinet.

## Contrôle
- Build OK ; accueil et honoraires capturés à 1440 et 390 (mouvement réduit) : 0 débordement, 0 erreur, site inchangé.
- Non traité, hors passe : F2-1 et F3 de `REVUE-2.md` (mise en page et liens).
