# Rapport · avocats-d12

**Concept.** La prise de rendez-vous devient un rangement : on met dans une farde les pièces qu'on a, puis elle part
avec la demande.

**Placeholders (marqués à l'écran).** Listes de pièces (le dossier n'en a aucune), étapes « La suite », coût et durée
du premier rendez-vous, montant du forfait. Portraits manquants remplacés par des initiales.

**Ce qui manque.** Validation des pièces et des étapes par le cabinet ; photos de Perrine Colot et Inès Pierard ;
envoi réel du formulaire ; planche à deux avec l'étalon non produite (jugement visuel sur captures seulement).

**QA (phase 3, 23/12/2026).** Audit : 0 FAIL, 11 WARN (phrases répétées des listes marquées, robots/sitemap).
Axe : aucune violation sérieuse, 0 débordement et 0 erreur console sur 9 pages à 1440 et 390. Mesures avant
correction CSS : LCP mobile 1,1 s, CLS ≤ 0,001, clavier sans piège.

**Corrigé.** `@import './engine.css'` absent de `base.css` (tout le reset manquait : liens bleus, marge du body) ;
fermeture de la farde jamais jouée (écouteur passé en phase de capture) ; légendes de documents recouvertes ; double
puce dans les listes ; tirets dans les horaires ; og.jpg du socle remplacé.

**Leçon structurelle.** Remplacer `base.css` du socle sans son `@import './engine.css'` passe le build, l'audit et axe :
seul l'œil le voit.
