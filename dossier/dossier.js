/* dossier.js – Figuren, Karo-Raster und Schreibfelder für die Lösungsseiten der Dossiers.
   Ohne Bibliothek, ohne Build. Eine Figur wird im Dossier so beschrieben:

     <figure class="figur" data-figur="haus"></figure>
     <script>
       Dossier.figur("haus", function (t) { t.goto(100, 0); t.goto(100, 100); … });
     </script>

   Die Turtle t kennt: forward, back, left, right, goto, setheading, penup, pendown,
   circle(r, extent), dot(d, farbe), color(stift, fuellung), pensize, begin_fill, end_fill,
   write(text, pt). Koordinaten und Winkel wie in Python (Start (0, 0), nach rechts, y nach oben).

   Attribute an <figure class="figur"> bzw. <figure class="raster"> (leeres Karo-Raster):
     data-bereich="xmin xmax ymin ymax"   sonst passend zur Figur (auf Raster gerundet)
     data-schritt="10"                    Einheiten pro Häuschen (Vorgabe 10)
     data-mm="5"                          Grösse eines Häuschens in mm (Vorgabe 5)
     data-achsen                          x- und y-Achse mit Zahlen
     data-zahlen="50"                     Abstand der Zahlen an den Achsen (Vorgabe 50)
     data-start                           Turtle am Start (Dreieck)
     data-ende                            Turtle am Ende
     data-ohne-raster                     nur die Figur, ohne Karo
     data-turtle-mm="4"                   Grösse des Turtle-Dreiecks

   <div class="schreiben" data-zeilen="8"></div>: nummerierte Zeilen mit Einrückungslinien
   (alle 4 Zeichen), zum Programmieren von Hand.

   <pre class="tool" data-name="…">…</pre>: Programm mit Link «Im Tool öffnen» (Teilen-Link des
   Tools, #programm=…; «from turtle import *» kommt davor, wenn es fehlt). Braucht lz-string aus
   dem Tool, das neben diesem Repo liegt (masta-nksa.github.io/turtle/). */
(function (global) {
  "use strict";

  var NS = "http://www.w3.org/2000/svg";
  var figuren = {};

  function Turtle() {
    this.x = 0; this.y = 0; this.h = 0;
    this.unten = true; this.farbe = "black"; this.fuellfarbe = "black"; this.dicke = 2;
    this.strecken = []; this.punkte = []; this.texte = []; this.flaechen = [];
    this.fuellen = null;
    this.alle = [[0, 0]];
    this.startZustand = { x: 0, y: 0, h: 0 };
  }
  Turtle.prototype = {
    _nach: function (x, y) {
      if (this.unten) {
        this.strecken.push({ von: [this.x, this.y], bis: [x, y], farbe: this.farbe, dicke: this.dicke });
      }
      if (this.fuellen) this.fuellen.push([x, y]);
      this.x = x; this.y = y;
      this.alle.push([x, y]);
    },
    forward: function (s) {
      var w = this.h * Math.PI / 180;
      this._nach(this.x + s * Math.cos(w), this.y + s * Math.sin(w));
    },
    back: function (s) { this.forward(-s); },
    left: function (w) { this.h = (this.h + w) % 360; },
    right: function (w) { this.h = (this.h - w) % 360; },
    setheading: function (w) { this.h = w; },
    goto: function (x, y) { this._nach(x, y); },
    penup: function () { this.unten = false; },
    pendown: function () { this.unten = true; },
    pensize: function (d) { this.dicke = d; },
    color: function (stift, fuellung) {
      this.farbe = stift; this.fuellfarbe = fuellung === undefined ? stift : fuellung;
    },
    pencolor: function (c) { this.farbe = c; },
    fillcolor: function (c) { this.fuellfarbe = c; },
    circle: function (r, extent) {
      // wie in Python: Mitte r links der Turtle (r < 0: rechts)
      if (extent === undefined) extent = 360;
      var schritte = Math.max(8, Math.round(Math.abs(extent) / 4));
      var w = extent / schritte, w2 = w / 2;
      var l = 2 * r * Math.sin(w * Math.PI / 360);
      if (r < 0) { l = -l; w = -w; w2 = -w2; }
      this.left(w2);
      for (var i = 0; i < schritte; i++) { this.forward(l); this.left(w); }
      this.left(-w2);
    },
    dot: function (d, farbe) {
      this.punkte.push({ ort: [this.x, this.y], d: d || Math.max(this.dicke + 4, this.dicke * 2), farbe: farbe || this.farbe });
      this.alle.push([this.x - (d || 0) / 2, this.y - (d || 0) / 2], [this.x + (d || 0) / 2, this.y + (d || 0) / 2]);
    },
    begin_fill: function () { this.fuellen = [[this.x, this.y]]; },
    end_fill: function () {
      if (this.fuellen && this.fuellen.length > 2) this.flaechen.push({ punkte: this.fuellen, farbe: this.fuellfarbe });
      this.fuellen = null;
    },
    write: function (text, groesse) {
      this.texte.push({ ort: [this.x, this.y], text: String(text), groesse: groesse || 12, farbe: this.farbe });
    },
    xcor: function () { return this.x; },
    ycor: function () { return this.y; }
  };
  Turtle.prototype.fd = Turtle.prototype.forward;
  Turtle.prototype.lt = Turtle.prototype.left;
  Turtle.prototype.rt = Turtle.prototype.right;

  function el(name, attr, eltern) {
    var e = document.createElementNS(NS, name);
    for (var k in attr) if (attr.hasOwnProperty(k)) e.setAttribute(k, attr[k]);
    if (eltern) eltern.appendChild(e);
    return e;
  }

  function zahl(e, name, vorgabe) {
    var v = e.getAttribute(name);
    if (v === null || v === "") return vorgabe;
    var z = parseFloat(v);
    return isNaN(z) ? vorgabe : z;
  }

  function bereichVon(e, t, schritt) {
    var b = (e.getAttribute("data-bereich") || "").trim().split(/\s+/).map(parseFloat);
    if (b.length === 4 && b.every(function (z) { return !isNaN(z); })) return b;
    var xs = t.alle.map(function (p) { return p[0]; }), ys = t.alle.map(function (p) { return p[1]; });
    var rand = schritt;
    return [
      Math.floor((Math.min.apply(null, xs) - rand) / schritt) * schritt,
      Math.ceil((Math.max.apply(null, xs) + rand) / schritt) * schritt,
      Math.floor((Math.min.apply(null, ys) - rand) / schritt) * schritt,
      Math.ceil((Math.max.apply(null, ys) + rand) / schritt) * schritt
    ];
  }

  function turtleZeichen(g, x, y, h, groesse, farbe) {
    // gleichschenkliges Dreieck, Spitze in Blickrichtung
    var w = h * Math.PI / 180, s = groesse;
    var spitze = [x + s * Math.cos(w), y + s * Math.sin(w)];
    var l = [x + s * 0.6 * Math.cos(w + 2.4), y + s * 0.6 * Math.sin(w + 2.4)];
    var r = [x + s * 0.6 * Math.cos(w - 2.4), y + s * 0.6 * Math.sin(w - 2.4)];
    el("polygon", {
      points: [spitze, l, [x, y], r].map(function (p) { return p[0] + "," + (-p[1]); }).join(" "),
      fill: farbe, stroke: "none", "class": "turtle-zeichen"
    }, g);
  }

  function zeichne(e, t) {
    var schritt = zahl(e, "data-schritt", 10);
    var mm = zahl(e, "data-mm", 5);
    var b = bereichVon(e, t, schritt);
    var breite = b[1] - b[0], hoehe = b[3] - b[2];
    var proEinheit = mm / schritt; // mm pro Einheit
    var svg = el("svg", {
      xmlns: NS,
      viewBox: b[0] + " " + (-b[3]) + " " + breite + " " + hoehe,
      width: (breite * proEinheit).toFixed(1) + "mm",
      height: (hoehe * proEinheit).toFixed(1) + "mm",
      role: "img"
    });
    var linie = 0.25 / proEinheit; // 0.25 mm
    if (!e.hasAttribute("data-ohne-raster")) {
      var gitter = el("g", { "class": "gitter", stroke: "#b9cfcb", "stroke-width": linie }, svg);
      for (var x = Math.ceil(b[0] / schritt) * schritt; x <= b[1] + 1e-9; x += schritt) {
        el("line", { x1: x, y1: -b[2], x2: x, y2: -b[3] }, gitter);
      }
      for (var y = Math.ceil(b[2] / schritt) * schritt; y <= b[3] + 1e-9; y += schritt) {
        el("line", { x1: b[0], y1: -y, x2: b[1], y2: -y }, gitter);
      }
    }
    if (e.hasAttribute("data-achsen")) {
      var abst = zahl(e, "data-zahlen", 50);
      var achsen = el("g", { "class": "achsen", stroke: "#4b5b59", "stroke-width": linie * 2.4 }, svg);
      if (b[2] <= 0 && b[3] >= 0) el("line", { x1: b[0], y1: 0, x2: b[1], y2: 0 }, achsen);
      if (b[0] <= 0 && b[1] >= 0) el("line", { x1: 0, y1: -b[2], x2: 0, y2: -b[3] }, achsen);
      var schrift = 2.6 / proEinheit; // 2.6 mm
      var zahlen = el("g", { "class": "zahlen", fill: "#4b5b59", "font-size": schrift, "font-family": "IBM Plex Sans, sans-serif" }, svg);
      var xa = (b[2] <= 0 && b[3] >= 0) ? 0 : b[2];
      var ya = (b[0] <= 0 && b[1] >= 0) ? 0 : b[0];
      for (var zx = Math.ceil(b[0] / abst) * abst; zx <= b[1]; zx += abst) {
        if (zx === 0 || zx === b[0] || zx === b[1]) continue;
        var tx = el("text", { x: zx, y: -xa + schrift * 1.05, "text-anchor": "middle" }, zahlen);
        tx.textContent = String(zx).replace("-", "−");
        el("line", { x1: zx, y1: -xa - schrift * 0.25, x2: zx, y2: -xa + schrift * 0.25, stroke: "#4b5b59", "stroke-width": linie * 2.4 }, zahlen);
      }
      for (var zy = Math.ceil(b[2] / abst) * abst; zy <= b[3]; zy += abst) {
        if (zy === 0 || zy === b[2] || zy === b[3]) continue;
        var ty = el("text", { x: ya - schrift * 0.4, y: -zy + schrift * 0.35, "text-anchor": "end" }, zahlen);
        ty.textContent = String(zy).replace("-", "−");
        el("line", { x1: ya - schrift * 0.25, y1: -zy, x2: ya + schrift * 0.25, y2: -zy, stroke: "#4b5b59", "stroke-width": linie * 2.4 }, zahlen);
      }
      if (b[0] < 0 && b[1] > 0 && b[2] < 0 && b[3] > 0) {
        var null0 = el("text", { x: -schrift * 0.4, y: schrift * 1.05, "text-anchor": "end" }, zahlen);
        null0.textContent = "0";
      }
    }
    var bild = el("g", { "class": "bild", "stroke-linecap": "round", "stroke-linejoin": "round", fill: "none" }, svg);
    t.flaechen.forEach(function (f) {
      el("polygon", {
        points: f.punkte.map(function (p) { return p[0] + "," + (-p[1]); }).join(" "),
        fill: f.farbe, stroke: "none"
      }, bild);
    });
    // aneinanderhängende Strecken gleicher Art zu Linienzügen verbinden (sauberere Ecken)
    var zuege = [];
    t.strecken.forEach(function (s) {
      var z = zuege[zuege.length - 1];
      if (z && z.farbe === s.farbe && z.dicke === s.dicke &&
          Math.abs(z.punkte[z.punkte.length - 1][0] - s.von[0]) < 1e-6 &&
          Math.abs(z.punkte[z.punkte.length - 1][1] - s.von[1]) < 1e-6) {
        z.punkte.push(s.bis);
      } else {
        zuege.push({ farbe: s.farbe, dicke: s.dicke, punkte: [s.von, s.bis] });
      }
    });
    zuege.forEach(function (z) {
      el("polyline", {
        points: z.punkte.map(function (p) { return p[0].toFixed(2) + "," + (-p[1]).toFixed(2); }).join(" "),
        stroke: z.farbe, "stroke-width": Math.min(0.25 + 0.15 * z.dicke, 1.6) / proEinheit
      }, bild);
    });
    t.punkte.forEach(function (p) {
      el("circle", { cx: p.ort[0], cy: -p.ort[1], r: p.d / 2, fill: p.farbe }, bild);
    });
    t.texte.forEach(function (x) {
      var tt = el("text", { x: x.ort[0], y: -x.ort[1], fill: x.farbe, "font-size": x.groesse * 0.3528 / proEinheit, "font-family": "IBM Plex Sans, sans-serif" }, bild);
      tt.textContent = x.text;
    });
    var tmm = zahl(e, "data-turtle-mm", 3.6) / proEinheit;
    if (e.hasAttribute("data-start")) {
      turtleZeichen(svg, t.startZustand.x, t.startZustand.y, t.startZustand.h, tmm, "#0f6b63");
    }
    if (e.hasAttribute("data-ende")) {
      turtleZeichen(svg, t.x, t.y, t.h, tmm, "#a3411f");
    }
    var alt = e.querySelector("svg");
    if (alt) alt.remove();
    e.insertBefore(svg, e.firstChild);
  }

  function schreibfeld(e) {
    var n = Math.max(1, Math.round(zahl(e, "data-zeilen", 8)));
    var ohneNummern = e.hasAttribute("data-ohne-nummern");
    e.innerHTML = "";
    for (var i = 1; i <= n; i++) {
      var z = document.createElement("div");
      z.className = "zeile";
      if (!ohneNummern) {
        var nr = document.createElement("span");
        nr.className = "nr";
        nr.textContent = String(i);
        z.appendChild(nr);
      }
      e.appendChild(z);
    }
  }

  function alles() {
    Array.prototype.forEach.call(document.querySelectorAll("figure.figur[data-figur]"), function (e) {
      var id = e.getAttribute("data-figur");
      var fn = figuren[id];
      var t = new Turtle();
      if (!fn) {
        e.classList.add("fehlt");
        e.setAttribute("data-fehler", "Figur «" + id + "» fehlt");
        return;
      }
      fn(t);
      zeichne(e, t);
    });
    Array.prototype.forEach.call(document.querySelectorAll("figure.raster"), function (e) {
      zeichne(e, new Turtle());
    });
    Array.prototype.forEach.call(document.querySelectorAll(".schreiben"), schreibfeld);
    toolLinks();
    // Codeblöcke mit Zeilennummern
    Array.prototype.forEach.call(document.querySelectorAll("pre.nummern"), function (pre) {
      if (pre.getAttribute("data-fertig")) return;
      var zeilen = pre.textContent.replace(/^\n/, "").replace(/\n\s*$/, "").split("\n");
      pre.textContent = "";
      zeilen.forEach(function (z, i) {
        var s = document.createElement("span");
        s.className = "codezeile";
        s.setAttribute("data-nr", String(i + 1));
        s.textContent = z + "\n";
        pre.appendChild(s);
      });
      pre.setAttribute("data-fertig", "1");
    });
  }

  // Links «Im Tool öffnen» unter Programmen
  function toolLinks() {
    var pres = document.querySelectorAll("pre.tool");
    if (!pres.length) return;
    // dossier.js liegt in <repo>/dossier/; das Tool im Ordner turtle/ neben dem Repo
    var basis = new URL("../../turtle/", skript);
    var s = document.createElement("script");
    s.src = new URL("vendor/lz-string.min.js", basis).href;
    s.onload = function () {
      Array.prototype.forEach.call(pres, function (pre) {
        var code = pre.textContent.replace(/^\n/, "").replace(/\s+$/, "") + "\n";
        if (!/^\s*(from|import) turtle/m.test(code)) code = "from turtle import *\n\n" + code;
        if (/randint|choice|random\(/.test(code) && !/from random import/.test(code)) {
          code = code.replace("from turtle import *\n", "from turtle import *\nfrom random import *\n");
        }
        var inhalt = global.LZString.compressToEncodedURIComponent(JSON.stringify({ n: pre.getAttribute("data-name") || "Lösung", c: code }));
        var a = document.createElement("a");
        a.className = "tool-link";
        a.href = basis.href + "#programm=" + inhalt;
        a.textContent = "Im Tool öffnen ›";
        pre.parentNode.insertBefore(a, pre.nextSibling);
      });
    };
    document.head.appendChild(s);
  }
  var skript = document.currentScript ? document.currentScript.src : location.href;

  global.Dossier = {
    figur: function (id, fn) { figuren[id] = fn; },
    Turtle: Turtle
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", alles);
  else setTimeout(alles, 0);
})(this);
