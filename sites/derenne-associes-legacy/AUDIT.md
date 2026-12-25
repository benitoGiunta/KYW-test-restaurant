# Audit Hallmark · Derenne & Associés · 24/12/2026

- Source : `.hallmark/site-actuel/index.html` (copie de derenne.law) et captures `data/avocats/derenne-associes/site-actuel/`. Genre inféré : editorial (cabinet, lecture, blog juridique).
- Lecture : (1) cabinet à Namur, action unique : appeler ou prendre rendez-vous ; (2) restent les matières, l'équipe, les honoraires, le blog, les publications ; (3) se lit généré : superlatifs, « experts » répétés, photo plein écran de banque (marteau, balance, Thémis) ; (4) cassé : téléphone absent du premier écran mobile, bandeau cookies qui couvre l'écran, coquille, « SNC » en pied.
- Structure d'origine : multipage (accueil, domaines + 5, équipe, informations x3, publications, blog, actualités, contact) ; nav horizontale ; couleurs vert très foncé #052A24 et doré #C9B26A.
- Findings (`.hallmark/before.txt`) : 241 FAIL, 108 REFLEX, 18 WARN (beaucoup viennent du CSS du moteur WordPress). Saillants : 40 contraste, 49b libellés sur plusieurs lignes, 58 (1510 mots), 71, 72 (texte au bord au téléphone), F22 texte justifié.
- Axes : retirer les superlatifs et images de banque ; téléphone et adresse au premier écran ; une seule idée par écran ; mentions légales et vie privée (absentes) ; honoraires complets à un seul endroit.
