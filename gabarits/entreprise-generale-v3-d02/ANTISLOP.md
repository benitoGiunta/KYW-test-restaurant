# Anti-slop entreprise-generale-v3-d02 (27/12/2026)

Impeccable avant : 7 distincts (slop 2) ; 2 après les mêmes faux positifs (slop 0). Après : 0 distinct (slop 0).
Contrôle strict : 0 FAIL. WARN avant → après : 20 → 1 titre-deux-points (socle) + devis gratuit.
DA protégée : sable, gris, canard, blanc chaud ; Syne + Instrument Sans ; cadres emboîtés.

Textes réécrits (exemples) :
- h1 « Entreprise générale à Malonne, de la maison aux abords »
- « Le chantier du garage et de la piscine » ; « Dites-nous ce qui vous a plu sur ce chantier. »
- chutes et formules retirées (« rien à casser plus tard », « chaque centimètre compte », « à l’épreuve », « pièce maîtresse », « repartir à zéro »)

Retirés (ne jamais remettre) : capitales espacées de `.famille__nom`, `.groupe__nom`, `.vide__liens strong` ; titres h3 sous h1 (réalisations) passés en h2 ; interligne 1,2 des questions → 1,3.

Signalements gardés (`qa/impeccable-faux-positifs.json`) : overused-font, cream-palette (cahier) ; cramped-padding de sections et pied pleine largeur.
Faits : aucun ajouté ni retiré ; aucun écart avec `client/` relevé.

Tics communs (session mère, non modifiés) :
- `src/components/Formulaire.astro` (socle) : « Votre e-mail est prêt : il reste à l’envoyer » (titre-deux-points) → « Votre e-mail est prêt à envoyer ».
- données : « devis gratuit » (cliche-metier, fait du client, gardé) ; `src/data/demo.ts` présentation à deux-points (« … réception: un seul numéro… »), sans espace avant « : ».
