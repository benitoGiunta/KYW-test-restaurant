# Révision legacy · Helius Avocats · passe 1

Liste traitée : F0 (aucun), F1-1, F2-1, F2-2, F2-3. Les F3 ne font pas partie de cette révision ciblée.

| Finding | Décision | Ce qui a été changé | Preuve |
|---|---|---|---|
| F1-1 cookies | corrigé | `src/pages/cookies.astro` : « Ce site ne dépose aucun cookie. Aucun bandeau de consentement n'est donc affiché. » ; politique de vie privée inchangée | grep de `dist/` : « mesure pas votre navigation » 0 occurrence, nouvelle phrase présente |
| F2-1 logo | corrigé | `public/photos/logo-tete.svg` (copie recadrée sur l'encre), `Base.astro`, `page.css` : 130 px au bureau, 96 px sous 40rem ; `og.jpg` refaite | 10 largeurs de 320x640 à 1440x900, accueil et matières : logo 130x60 ou 96x44, aucun débordement, téléphone et adresse au premier écran ; capture et `og.jpg` relues |
| F2-2 ordre de la page matières | corrigé | `nos-competences.astro` (h2, texte et situations, puis avocats), `page.css` (`.matiere`) | 390 et 844 : texte à 24 px sous le titre, avocats après le texte ; 1440 : avocats à gauche, 24 px sous le titre, texte aligné sur le titre |
| F2-3 données structurées | corrigé | `Base.astro` : JSON-LD `LegalService` (nom, adresse, téléphone, e-mail) | 1 bloc sur chacune des 9 pages de `dist/` |

Contrôles : build exit 0 ; contrôle métier : seules 7 ALERTE « titre en question » (questions neutres de FAQ et de vie privée, permises, comme en revue 1) ; sloplint sur accueil, matières et cookies : 0 FAIL (WARN F3 et 59, déjà relevés).
