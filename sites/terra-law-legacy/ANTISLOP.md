# ANTISLOP · terra-law legacy (avocat v2, 24/12/2026)

## Mesures (impeccable 4.13.20, dist/terra-law/legacy/)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 19 | 0 | 19 | 2 |
| après | 19 | 0 | 19 | 2 |

## Texte (7 remplacements)
- Accueil : « Nous offrons une large gamme de services juridiques aux… » devient « Nos services juridiques s’adressent aux… » (mêmes publics, voix du cabinet).
- Accueil : titre de clôture « Nous sommes là pour vous aider » (repris du site du cabinet, formule creuse) devient « Venir au cabinet ».
- Matières : chapô « Ce que le cabinet traite, et qui s’en charge. » devient « Les matières du cabinet et les avocats qui les traitent. »
- Contact et formulaire : quatre chutes à deux-points remplacées par deux phrases ou une consigne directe (messages posés par script compris).

## UI, faux contenu, qualité
- Rien à retirer : ni eyebrow, capitales, flèche, dégradé décoratif ni boucle (grep ticker, repeat, wrap, setInterval : aucun). Galet : animation unique de 1,4 s, 0 animation en cours au repos.
- Mesuré à 1440 et 390 (accueil, contact, matières) : aucun débordement, aucun texte sous 17 px (main, en-tête, pied du cabinet), aucune erreur de page.
- Contrôle métier : liens avocats.be en 200, aucune police tierce ; seule ligne § 9 « Expertise », intitulé de situation du cabinet (gardé).

## Signalements gardés
- `cramped-padding` « pied » (15) et « bande » (4) : faux positif. Le contenu est dans `.cadre`, en retrait mesuré de 112 px à 1440 et 16 px à 390.

## Non changé
Palette, polices, mise en page, galet, faits, biographies, titres d’articles, pied KYW et noindex.
