// Widget iPhone « Suivi raw-skills » pour l'app Scriptable (gratuite, App Store).
// Installation : Scriptable > + > coller ce script > nommer « Suivi raw-skills ».
// Écran d'accueil : appui long > + > Scriptable > taille petite ou moyenne > modifier le widget > Script : Suivi raw-skills.
// Données : https://kyw-test-restaurant.vercel.app/suivi/raw-skills-2.json (mises à jour à chaque publication de correction).

const URL_DONNEES = "https://kyw-test-restaurant.vercel.app/suivi/raw-skills-2.json";
const URL_SUIVI = "https://claude.ai/artifact/HeUasznzhm9T7g4uocezkS";
const C = { fond: new Color("#00463c"), lime: new Color("#e6f5c8"), cours: new Color("#f4c95d"),
  faire: new Color("#0d5c50"), doux: new Color("#b9d6cc"), corail: new Color("#ff6f59"), creux: new Color("#003229") };

async function charger() {
  try {
    const r = new Request(URL_DONNEES + "?t=" + Date.now());
    r.timeoutInterval = 15;
    return await r.loadJSON();
  } catch (e) { return null; }
}

function grille(items, largeur) {
  const col = 10, gap = 3, cote = (largeur - gap * (col - 1)) / col;
  const lignes = Math.ceil(items.length / col);
  const d = new DrawContext();
  d.size = new Size(largeur, lignes * cote + (lignes - 1) * gap);
  d.opaque = false; d.respectScreenScale = true;
  items.forEach((it, i) => {
    const x = (i % col) * (cote + gap), y = Math.floor(i / col) * (cote + gap);
    const p = new Path(); p.addRoundedRect(new Rect(x, y, cote, cote), 3, 3);
    d.addPath(p); d.setFillColor(it.etat === "fait" ? C.lime : it.etat === "en_cours" ? C.cours : C.faire); d.fillPath();
  });
  return d.getImage();
}

function barre(frac, seuil, largeur) {
  const h = 6, d = new DrawContext();
  d.size = new Size(largeur, h); d.opaque = false; d.respectScreenScale = true;
  const fondP = new Path(); fondP.addRoundedRect(new Rect(0, 0, largeur, h), 3, 3);
  d.addPath(fondP); d.setFillColor(C.creux); d.fillPath();
  const p = new Path(); p.addRoundedRect(new Rect(0, 0, Math.max(h, largeur * Math.min(1, frac)), h), 3, 3);
  d.addPath(p); d.setFillColor(frac >= seuil ? C.cours : C.lime); d.fillPath();
  d.setFillColor(C.corail); d.fillRect(new Rect(largeur * seuil - 1, 0, 2, h));
  return d.getImage();
}

function texte(pile, t, taille, couleur, gras) {
  const x = pile.addText(t);
  x.font = gras ? Font.boldSystemFont(taille) : Font.systemFont(taille);
  x.textColor = couleur; x.lineLimit = 1; x.minimumScaleFactor = 0.7;
  return x;
}

async function construire() {
  const d = await charger();
  const w = new ListWidget();
  w.backgroundColor = C.fond; w.url = URL_SUIVI;
  w.setPadding(14, 14, 14, 14);
  w.refreshAfterDate = new Date(Date.now() + 15 * 60 * 1000);
  if (!d) { texte(w, "Suivi indisponible", 13, C.doux, false); return w; }

  const fait = d.items.filter(i => i.etat === "fait").length;
  const cours = d.items.filter(i => i.etat === "en_cours");
  const moyen = config.widgetFamily === "medium" || config.widgetFamily === "large";

  texte(w, d.campagne, 11, C.lime, true);
  w.addSpacer(2);
  const ligne = w.addStack(); ligne.bottomAlignContent();
  texte(ligne, fait + "/" + d.items.length, moyen ? 30 : 34, Color.white(), true);
  ligne.addSpacer(6);
  texte(ligne, "publiés", 12, C.doux, false);
  w.addSpacer(6);

  if (moyen) {
    const corps = w.addStack();
    const g = corps.addStack(); g.layoutVertically();
    g.addImage(grille(d.items, 150));
    g.addSpacer(6);
    texte(g, "hebdo " + Math.round(d.hebdo * 100) + " %", 11, C.doux, false);
    g.addSpacer(3);
    g.addImage(barre(d.hebdo, d.seuil_lancement, 150));
    corps.addSpacer(12);
    const l = corps.addStack(); l.layoutVertically();
    texte(l, "En cours", 10, C.doux, true);
    l.addSpacer(3);
    (cours.length ? cours.slice(0, 4) : [{ nom: "Aucune session", etape: "" }]).forEach(i => {
      texte(l, i.nom, 11, Color.white(), false);
      if (i.etape) texte(l, i.etape, 9, C.cours, false);
      l.addSpacer(2);
    });
  } else {
    w.addImage(grille(d.items, 130));
    w.addSpacer(6);
    texte(w, "hebdo " + Math.round(d.hebdo * 100) + " % · " + cours.length + " en cours", 10, C.doux, false);
    w.addSpacer(3);
    w.addImage(barre(d.hebdo, d.seuil_lancement, 130));
  }
  w.addSpacer();
  const t = new Date(d.genere_le.replace(" ", "T") + "Z");
  const df = new DateFormatter(); df.dateFormat = "HH:mm";
  texte(w, "maj " + (isNaN(t) ? d.genere_le : df.string(t)), 9, C.doux, false);
  return w;
}

const widget = await construire();
if (config.runsInWidget) Script.setWidget(widget);
else await widget.presentMedium();
Script.complete();
