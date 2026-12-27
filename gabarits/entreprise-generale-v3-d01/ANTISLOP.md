# Anti-slop entreprise-generale-v3-d01 (27/12/2026)

Impeccable avant : total 79 (slop 20), 5 distincts brut hors faux positifs : 1 (slop 0). Après : total 3 (slop 0), 1 distinct.
Contrôle strict : 0 FAIL. WARN avant → après : 32 → 2 titre-deux-points (socle) + 1 devis gratuit.
DA protégée : palette #0E0D0C / #C4472F, Big Shoulders + Instrument Sans, colonne du numéro ; aucune décision propre à d01.

Textes réécrits (exemples) :
- h1 « Entreprise générale à Malonne, un seul numéro pour vos travaux » (sans deux-points)
- 404 « Cette page n’existe pas » (chute « Le numéro, lui, oui » retirée)
- h2 des six services « Appelez-nous pour en parler » ; « Demandez votre devis » ; « Nos chantiers en photos » ; « deux peaux » et « chaleur du bois » retirés

Retirés (ne jamais remettre) : ombres portées des photos (`base.css`, box-shadow 0 … rgba) ; capitales espacées de `.services__categorie-nom`, `.colonne__zone-titre`, `.sommaire__nom`.

Signalements gardés (`qa/impeccable-faux-positifs.json`) : overused-font (police du cahier) ; low-contrast #c4472f (numéro 48-56 px, 4,0:1 ≥ 3:1) ; cramped-padding de section pleine largeur ; restant : filets de `.services__item`.
Faits : aucun ajouté ni retiré ; aucun écart avec `client/` relevé.

Tics communs (session mère, non modifiés) :
- `src/components/Formulaire.astro` (socle) : « Votre e-mail est prêt : il reste à l’envoyer » (titre-deux-points) → « Votre e-mail est prêt à envoyer ».
- données : « devis gratuit » (cliche-metier, fait du client, gardé) ; `src/data/demo.ts` présentation à deux-points (« … réception: un seul numéro… »), sans espace avant « : ».
