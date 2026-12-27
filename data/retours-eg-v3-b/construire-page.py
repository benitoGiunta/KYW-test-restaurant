"""Construit data/retours-eg-v3/page/index.html à partir des modifs.json des sites et de generales.json.
Usage : python3 data/retours-eg-v3/construire-page.py
Les images restent dans data/retours-eg-v3/<id>/ et sont publiées sous <id>/<fichier>.
"""
import json, os, html

BASE = os.path.dirname(os.path.abspath(__file__))
SITES = ["d%02d" % i for i in range(1, 16)]

sites = []
for s in SITES:
    p = os.path.join(BASE, s, "modifs.json")
    if os.path.exists(p):
        sites.append(json.load(open(p)))
gen = json.load(open(os.path.join(BASE, "generales.json")))

donnees = {"sites": sites, "generales": gen}
blob = json.dumps(donnees, ensure_ascii=False).replace("<", "\\u003c")

page = open(os.path.join(BASE, "gabarit-page.html")).read().replace("__DONNEES__", blob)
os.makedirs(os.path.join(BASE, "page"), exist_ok=True)
open(os.path.join(BASE, "page", "index.html"), "w").write(page)

# liste des fichiers à publier
fichiers = [{"as": "index.html", "path": os.path.join(BASE, "page", "index.html")}]
for s in sites:
    for m in s["modifs"]:
        for k in ("image_avant", "image_apres"):
            f = m.get(k)
            if f:
                chemin = os.path.join(BASE, s["id"], f)
                if os.path.exists(chemin):
                    fichiers.append({"as": f"{s['id']}/{f}", "path": chemin})
                else:
                    print("image manquante", chemin)
json.dump(fichiers, open(os.path.join(BASE, "page", "fichiers.json"), "w"), indent=0)
print(len(sites), "sites,", sum(len(s["modifs"]) for s in sites), "modifs,", len(gen["regles"]), "règles,", len(fichiers), "fichiers")
