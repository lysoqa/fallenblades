// =====================================================================
//  Champions: Daten von Riot (Data Dragon), Rollen-Zuordnung und
//  ein Auswahl-Fenster mit Suche und Rollen-Filter.
//  Wird von Draft, Scouting und Champion-Pools benutzt.
// =====================================================================
const CHAMPS = (function () {
  // Rollen-Filter. Riot liefert keine Lanes mit, deshalb steht die Zuordnung hier.
  // Ein Champion darf in mehreren Rollen stehen. Neue Champions einfach ergänzen
  // (Name wie in Riots Daten, z. B. "MonkeyKing" für Wukong). Fehlt ein Champion,
  // erscheint er trotzdem unter "Alle".
  const ROLLEN = {
    Toplane: ["Aatrox", "Akali", "Ambessa", "Aurora", "Camille", "Cassiopeia", "Chogath", "Darius", "DrMundo", "Fiora", "Gangplank", "Garen",
      "Gnar", "Gragas", "Gwen", "Heimerdinger", "Illaoi", "Irelia", "Jax", "Jayce", "KSante", "Kayle", "Kennen", "Kled", "Malphite",
      "Mordekaiser", "Nasus", "Olaf", "Ornn", "Pantheon", "Poppy", "Quinn", "Renekton", "Rengar", "Riven", "Rumble", "Ryze", "Sett", "Shen",
      "Singed", "Sion", "TahmKench", "Teemo", "Trundle", "Tryndamere", "Urgot", "Vayne", "Vladimir", "Volibear", "Warwick", "MonkeyKing",
      "Yasuo", "Yone", "Yorick", "Zac"],
    Jungle: ["Amumu", "Belveth", "Brand", "Briar", "Diana", "Ekko", "Elise", "Evelynn", "Fiddlesticks", "Gragas", "Graves", "Hecarim",
      "Ivern", "JarvanIV", "Jax", "Karthus", "Kayn", "Khazix", "Kindred", "LeeSin", "Lillia", "MasterYi", "Naafiri", "Nidalee", "Nocturne",
      "Nunu", "Olaf", "Pantheon", "Poppy", "Rammus", "RekSai", "Rengar", "Sejuani", "Shaco", "Shyvana", "Skarner", "Sylas", "Taliyah",
      "Talon", "Trundle", "Udyr", "Vi", "Viego", "Volibear", "Warwick", "MonkeyKing", "XinZhao", "Zac", "Zed"],
    Midlane: ["Ahri", "Akali", "Akshan", "Anivia", "Annie", "AurelionSol", "Aurora", "Azir", "Cassiopeia", "Corki", "Diana", "Ekko",
      "Fizz", "Galio", "Hwei", "Irelia", "Kassadin", "Katarina", "Leblanc", "Lissandra", "Lux", "Malzahar", "Mel", "Naafiri", "Neeko",
      "Orianna", "Pantheon", "Qiyana", "Ryze", "Smolder", "Swain", "Sylas", "Syndra", "Taliyah", "Talon", "Tristana", "TwistedFate",
      "Veigar", "Velkoz", "Vex", "Viktor", "Vladimir", "Xerath", "Yasuo", "Yone", "Zed", "Ziggs", "Zoe"],
    Bottom: ["Aphelios", "Ashe", "Caitlyn", "Corki", "Draven", "Ezreal", "Hwei", "Jhin", "Jinx", "Kaisa", "Kalista", "Karthus", "KogMaw",
      "Lucian", "Mel", "MissFortune", "Nilah", "Samira", "Seraphine", "Sivir", "Smolder", "Swain", "Tristana", "Twitch", "Varus", "Vayne",
      "Xayah", "Yasuo", "Yunara", "Zeri", "Ziggs"],
    Support: ["Alistar", "Annie", "Bard", "Blitzcrank", "Brand", "Braum", "Camille", "Elise", "Galio", "Heimerdinger", "Hwei", "Janna",
      "Karma", "Leona", "Lulu", "Lux", "Maokai", "Mel", "Milio", "Morgana", "Nami", "Nautilus", "Neeko", "Pantheon", "Poppy", "Pyke",
      "Rakan", "Rell", "Renata", "Senna", "Seraphine", "Shaco", "Sona", "Soraka", "Swain", "TahmKench", "Taric", "Thresh", "Velkoz",
      "Xerath", "Yuumi", "Zilean", "Zyra"]
  };

  let version = "";
  let liste = [];
  let nachId = {};
  let ladeVersprechen = null;

  function laden() {
    if (ladeVersprechen) return ladeVersprechen;
    ladeVersprechen = (async function () {
      const versionen = await (await fetch("https://ddragon.leagueoflegends.com/api/versions.json")).json();
      version = versionen[0];
      const daten = await (await fetch("https://ddragon.leagueoflegends.com/cdn/" + version + "/data/de_DE/champion.json")).json();
      liste = Object.values(daten.data)
        .map(function (c) { return { id: c.id, name: c.name, tags: c.tags }; })
        .sort(function (a, b) { return a.name.localeCompare(b.name, "de"); });
      nachId = {};
      liste.forEach(function (c) { nachId[c.id] = c; });
    })();
    return ladeVersprechen;
  }

  function icon(id) { return "https://ddragon.leagueoflegends.com/cdn/" + version + "/img/champion/" + id + ".png"; }
  function name(id) { return nachId[id] ? nachId[id].name : id; }
  function gibt(id) { return !!nachId[id]; }

  // Kleines Champion-Bild mit Namen darunter (als Button, wenn onClick gesetzt)
  function chip(id, onClick, titel) {
    const el = document.createElement(onClick ? "button" : "div");
    if (onClick) { el.type = "button"; el.addEventListener("click", onClick); }
    el.className = "champ-chip";
    el.title = titel || name(id);
    const bild = document.createElement("img");
    bild.className = "champ-icon";
    bild.src = icon(id);
    bild.alt = "";
    bild.loading = "lazy";
    const text = document.createElement("span");
    text.textContent = name(id);
    el.append(bild, text);
    if (onClick) el.setAttribute("aria-label", titel || name(id));
    return el;
  }

  // ----- Auswahl-Fenster -----
  let fenster = null;
  let aufloesen = null;
  let ausgeschlossen = new Set();
  let rolle = "";

  function baueFenster() {
    fenster = document.createElement("div");
    fenster.className = "auswahl-hintergrund";
    fenster.hidden = true;
    fenster.innerHTML =
      '<div class="auswahl" role="dialog" aria-modal="true" aria-labelledby="auswahl-titel">' +
        '<div class="auswahl-kopf"><h2 id="auswahl-titel" class="titel-schrift">Champion wählen</h2>' +
        '<button type="button" class="btn btn-klein" data-schliessen>Schließen</button></div>' +
        '<input class="feld" type="search" placeholder="Champion suchen … (Enter wählt den ersten)" autocomplete="off" aria-label="Champion suchen">' +
        '<div class="filterzeile"></div>' +
        '<div class="auswahl-raster"></div>' +
      '</div>';
    document.body.appendChild(fenster);
    const suche = fenster.querySelector("input");
    suche.addEventListener("input", zeigeRaster);
    suche.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { const erster = fenster.querySelector(".auswahl-raster button:not(:disabled)"); if (erster) erster.click(); }
    });
    fenster.querySelector("[data-schliessen]").addEventListener("click", function () { schliesse(null); });
    fenster.addEventListener("click", function (e) { if (e.target === fenster) schliesse(null); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !fenster.hidden) schliesse(null); });
    const filter = fenster.querySelector(".filterzeile");
    [["", "Alle"]].concat(Object.keys(ROLLEN).map(function (r) { return [r, r]; })).forEach(function (eintrag) {
      const knopf = document.createElement("button");
      knopf.type = "button";
      knopf.className = "filter";
      knopf.textContent = eintrag[1];
      knopf.dataset.rolle = eintrag[0];
      knopf.addEventListener("click", function () { rolle = eintrag[0]; zeigeFilter(); zeigeRaster(); });
      filter.appendChild(knopf);
    });
  }

  function zeigeFilter() {
    fenster.querySelectorAll(".filter").forEach(function (k) {
      const an = k.dataset.rolle === rolle;
      k.classList.toggle("an", an);
      k.setAttribute("aria-pressed", an);
    });
  }

  function zeigeRaster() {
    const raster = fenster.querySelector(".auswahl-raster");
    const suche = fenster.querySelector("input").value.trim().toLowerCase();
    raster.innerHTML = "";
    liste
      .filter(function (c) { return !rolle || ROLLEN[rolle].includes(c.id); })
      .filter(function (c) { return !suche || c.name.toLowerCase().includes(suche); })
      .forEach(function (c) {
        const knopf = document.createElement("button");
        knopf.type = "button";
        knopf.disabled = ausgeschlossen.has(c.id);
        knopf.setAttribute("aria-label", c.name);
        const bild = document.createElement("img");
        bild.src = icon(c.id); bild.alt = ""; bild.loading = "lazy";
        const text = document.createElement("span");
        text.textContent = c.name;
        knopf.append(bild, text);
        knopf.addEventListener("click", function () { schliesse(c.id); });
        raster.appendChild(knopf);
      });
    if (!raster.children.length) raster.innerHTML = '<p class="leise">Kein Champion gefunden.</p>';
  }

  function schliesse(ergebnis) {
    fenster.hidden = true;
    document.body.style.overflow = "";
    if (aufloesen) { const f = aufloesen; aufloesen = null; f(ergebnis); }
  }

  // Öffnet das Fenster. Gibt die ID des gewählten Champions zurück (oder null).
  // optionen: { titel, ausschliessen: [ids], rolle }
  async function waehle(optionen) {
    optionen = optionen || {};
    await laden();
    if (!fenster) baueFenster();
    ausgeschlossen = new Set(optionen.ausschliessen || []);
    rolle = optionen.rolle && ROLLEN[optionen.rolle] ? optionen.rolle : "";
    fenster.querySelector("#auswahl-titel").textContent = optionen.titel || "Champion wählen";
    fenster.querySelector("input").value = "";
    zeigeFilter();
    zeigeRaster();
    fenster.hidden = false;
    document.body.style.overflow = "hidden";
    fenster.querySelector("input").focus();
    return new Promise(function (resolve) { aufloesen = resolve; });
  }

  return {
    ROLLEN: ROLLEN, laden: laden, icon: icon, name: name, gibt: gibt, chip: chip, waehle: waehle,
    get liste() { return liste; }, get nachId() { return nachId; }
  };
})();
