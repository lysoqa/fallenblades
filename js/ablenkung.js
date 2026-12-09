// =====================================================================
//  Ablenkungsmodus (nur Team-Bereich)
//  Wird von js/team.js nach erfolgreichem Login nachgeladen.
//  Schalter in der Team-Navigation → Ticker, Pop-ups, Katzen-Handy,
//  Aura-Punkte mit Team-Rangliste (Supabase-Tabelle "aura") und Casino.
//
//  Texte anpassen: einfach die Listen GERUECHTE, KOMMENTARE und POPUPS ändern.
// =====================================================================
(function () {
  if (window.ABLENKUNG) return;

  // ---------- Texte ----------
  const GERUECHTE = [
    "Lysoqa mag Salz – Experten bestätigen: mehr als gedacht",
    "MuF gankt Top seit 3 Minuten nicht – Toplaner weiterhin „Pending…“",
    "Nötskal spielt WoW im Champ Select – Rell-Hook trotzdem getroffen",
    "Lichtwer findet neue Hwei-Combo, vergisst sie beim nächsten Fight",
    "Katze liest Bewerbungen, stellt bisher niemanden ein",
    "Vision Score des Teams: Vibes",
    "Studie: „Ich war auf dem Weg“ ist keine Ausrede",
    "Jhin trifft 4. Schuss – Zeugen sprechen von Glück",
    "Drache gesteckt? Nein. Baron gesteckt? Auch nein.",
    "Scrim um 19 Uhr: 4 von 5 da, Top noch auf dem Weg seit Oktober",
    "Neue Taktik: Einfach nicht sterben – Team skeptisch",
    "Bel'Veth gesichtet, Gegner verlassen Lobby freiwillig"
  ];

  const KOMMENTARE = [
    ["muf.jgl", "gank kommt 🐺"],
    ["lichtwer", "hwei combo??"],
    ["nötskal", "brb raid"],
    ["lysoqa", "mehr salz bitte 🧂"],
    ["top.pending", "bin gleich da"],
    ["katze.fbl", "miau (bewerbung abgelehnt)"],
    ["random.viewer", "ist das der neue meta?"],
    ["coach.diff", "wards??? 👀"]
  ];

  // Jedes Pop-up: Art, Titel, Text, Knöpfe. aura = Punkte für diesen Knopf,
  // antwort = Text, der danach kurz unten erscheint. Das X gibt 0 Punkte.
  const POPUPS = [
    { art: "warnung", titel: "⚠ Dein Jungler hat dich verlassen",
      text: "Seit 4 Minuten kein Gank. Wie reagierst du?",
      knoepfe: [{ t: "?-Pings spammen", aura: -67, antwort: "Tilt +1. Der Jungler kommt jetzt erst recht nicht." },
                { t: "Ward setzen & farmen", aura: 150, antwort: "Erwachsen. Der Jungler ist stolz auf dich." }] },
    { art: "system", titel: "Tilt erkannt",
      text: "Du hast 3 Games in Folge verloren. Was jetzt?",
      knoepfe: [{ t: "Noch eine Ranked", aura: -100, antwort: "Game 4: Lost. Wer hätte das gedacht." },
                { t: "Wasser trinken, Pause", aura: 150, antwort: "Mental 100. Aura steigt." }] },
    { art: "cookie", titel: "🍪 Wir respektieren deine Lane",
      text: "Wir und unsere 1.073 Minions speichern Cookies. Mit „Alle akzeptieren“ stimmst du einem Freeze zu, den wir uns noch ausdenken.",
      knoepfe: [{ t: "Alle akzeptieren", aura: -50, antwort: "Du hast gerade Wave-Management an Fremde abgegeben." },
                { t: "Alle ablehnen", aura: 0, antwort: "Abgelehnt. Die Minions sind traurig." },
                { t: "Nur notwendige", aura: 120, klein: true, antwort: "Der kleine Link! Respekt, das schafft fast niemand." }] },
    { art: "anzeige", titel: "Wie zufrieden bist du mit deinem Support?",
      text: "Es gibt nur fünf Sterne, aber Nötskal zählt alle als „Hook verfehlt“.",
      sterne: true },
    { art: "warnung", titel: "⚠ 3 GREY SCREENS GEFUNDEN",
      text: "Dein Champion-Pool ist infiziert. Auch der Ordner „Bewerbung_final_final2“. Sofort handeln!",
      knoepfe: [{ t: "Jetzt bereinigen", aura: -150, antwort: "Glückwunsch, du hast gerade 7 Toolbars installiert. (Nicht wirklich.)" }],
      xAura: 100, xAntwort: "Richtig: Fake-Warnungen einfach schließen. +100 Aura." },
    { art: "captcha", titel: "Bestätige, dass du kein Inter bist",
      text: "Wähle alle Bilder mit Junglern, die rechtzeitig gegankt haben.",
      captcha: true },
    { art: "system", titel: "Champ Select: Du bist First Pick",
      text: "Das Team schaut dich erwartungsvoll an.",
      knoepfe: [{ t: "Yuumi Mid", aura: -67, antwort: "Lichtwer hat dich gerade blockiert." },
                { t: "Comfort Pick", aura: 150, antwort: "Solide. Der Coach nickt anerkennend." },
                { t: "Dodgen", aura: -20, antwort: "−5 LP und 6 Minuten Wartezeit. Aber gut." }] },
    { art: "anzeige", titel: "🐈‍⬛ Neue Bewerbung eingegangen",
      text: "„Hi, bin Iron 4, aber mental Challenger. Kann ich Top spielen?“",
      knoepfe: [{ t: "Sofort ablehnen", aura: -30, antwort: "Hart. Die Katze hätte ihm eine Chance gegeben." },
                { t: "Zum Tryout einladen", aura: 120, antwort: "Fair! Überzeug uns im Scrim, egal welche Elo." }] },
    { art: "system", titel: "Riot-Support",
      text: "Dein Account wurde wegen „zu viel Salz“ gemeldet.",
      knoepfe: [{ t: "Einspruch einlegen", aura: -40, antwort: "Abgelehnt. Die Beweislage ist erdrückend." },
                { t: "Salz zugeben 🧂", aura: 110, antwort: "Ehrlichkeit wird belohnt. Lysoqa nickt." }] },
    { art: "anzeige", titel: "ANZEIGE: Elo-Boost in 5 Minuten!",
      text: "Nur 9,99 € – garantiert Challenger oder Geld zurück (kein Geld zurück).",
      knoepfe: [{ t: "Jetzt kaufen", aura: -200, antwort: "Account gebannt. Glückwunsch." }],
      xAura: 100, xAntwort: "Gut erkannt: Scam weggeklickt. +100 Aura." },
    { art: "system", titel: "Baron ist bei 50 %",
      text: "Der Gegner-Jungler ist nicht zu sehen. Was machst du?",
      knoepfe: [{ t: "Smite-Lotto spielen", aura: -80, antwort: "Gestohlen. Natürlich." },
                { t: "Vorher Vision holen", aura: 140, antwort: "Gegner-Jungler gefunden, Baron sicher. Makro-Gott." }] }
  ];

  const SYMBOLE = ["⚔️", "🐈‍⬛", "🧂", "💀", "🛡️", "👑"];
  const EINSAETZE = [10, 67, 100, 667, 1000, 6700, 67000, "all"];
  const VERLOREN = ["Das Rad hat Hunger.", "Gegen den Baron verloren.", "Int erkannt.", "Riot sagt nein.",
                    "Die Katze hat es gefressen.", "Smite verfehlt.", "Ff 15?"];

  // ---------- Hilfen ----------
  const ruhig = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function lies(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function schreib(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* egal */ } }
  function zahl(n) { return Math.round(n).toLocaleString("de-DE"); }
  function kurzZahl(n) {
    if (n >= 1000) return (n / 1000).toLocaleString("de-DE", { maximumFractionDigits: 1 }) + "k";
    return String(n);
  }
  function zufall(liste) { return liste[Math.floor(Math.random() * liste.length)]; }
  function el(tag, klasse, text) {
    const e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (text !== undefined && text !== null) e.textContent = text;
    return e;
  }
  // Zugang zu Datenbank & Nutzer: über js/team.js (TEAM) oder – auf der Draft-Seite – über window.ABLENKUNG_KONTEXT
  function ctx() {
    if (typeof TEAM !== "undefined" && TEAM.db) return { db: TEAM.db, nutzer: TEAM.nutzer, name: TEAM.anzeigeName(), hinweis: TEAM.hinweis };
    return window.ABLENKUNG_KONTEXT;
  }
  function heute() { return new Date().toISOString().slice(0, 10); }

  // ---------- Zustand ----------
  let an = false;
  let aura = null;          // aktueller Stand (null = noch nicht geladen)
  let offen = 0;            // noch nicht gespeicherte Änderung
  let syncLaeuft = false;
  let fehlerGezeigt = false;
  let timer = [];
  let wurzel = null;        // alle Elemente des Modus hängen hier drin
  let popupEbene = null;
  let auraAnzeigen = [];
  let rangListe = null;
  let zeitAnzeige = null;
  let zeitHeute = 0;        // Sekunden heute im Modus
  let zeitlimitGezeigt = false;

  // ---------- Aura ----------
  function auraSetzen(neu) {
    aura = Math.max(0, neu);
    auraAnzeigen.forEach(function (a) { a.textContent = zahl(aura); });
    const casinoStand = document.getElementById("ab-casino-stand");
    if (casinoStand) casinoStand.textContent = zahl(aura);
  }

  function auraAendern(delta) {
    if (aura === null || !delta) return;
    if (delta < 0) delta = Math.max(delta, -aura);
    auraSetzen(aura + delta);
    offen += delta;
    auraAnzeigen.forEach(function (a) {
      const chip = a.closest(".ab-aura");
      if (!chip || ruhig) return;
      chip.classList.remove("plus", "minus"); void chip.offsetWidth;
      chip.classList.add(delta > 0 ? "plus" : "minus");
    });
  }

  async function speichern() {
    if (syncLaeuft || offen === 0) return;
    syncLaeuft = true;
    const d = offen; offen = 0;
    const antwort = await ctx().db.rpc("aura_aendern", { delta: d, p_name: ctx().name });
    syncLaeuft = false;
    if (antwort.error) {
      offen += d;
      if (!fehlerGezeigt) { fehlerGezeigt = true; ctx().hinweis("Aura wird gerade nicht gespeichert (Update 5 in Supabase ausgeführt?)"); }
      return;
    }
    auraSetzen(Number(antwort.data) + offen);
    ladeRangliste();
  }

  async function ladeAura() {
    const antwort = await ctx().db.rpc("aura_aendern", { delta: 0, p_name: ctx().name });
    if (antwort.error || antwort.data === null || antwort.data === undefined) {
      auraSetzen(1000);
      if (!fehlerGezeigt) { fehlerGezeigt = true; ctx().hinweis("Aura wird gerade nicht gespeichert (Update 5 in Supabase ausgeführt?)"); }
      return;
    }
    auraSetzen(Number(antwort.data));
  }

  async function ladeRangliste() {
    if (!rangListe) return;
    const antwort = await ctx().db.from("aura").select("user_id, name, punkte").order("punkte", { ascending: false }).limit(5);
    if (antwort.error || !antwort.data) return;
    rangListe.textContent = "";
    if (!antwort.data.length) { rangListe.appendChild(el("li", "ab-leer", "Noch niemand – sei die erste Aura!")); return; }
    antwort.data.forEach(function (z, i) {
      const li = el("li", z.user_id === (ctx().nutzer && ctx().nutzer.id) ? "ich" : "");
      li.appendChild(el("span", "platz", i === 0 ? "👑" : String(i + 1)));
      li.appendChild(el("span", "name", z.name));
      li.appendChild(el("span", "punkte", zahl(z.punkte)));
      rangListe.appendChild(li);
    });
  }

  // ---------- Aufbau ----------
  function baueTicker() {
    const t = el("div", "ab-ticker");
    t.setAttribute("aria-hidden", "true");
    t.appendChild(el("span", "ab-ticker-label", "Gerücht"));
    const band = el("div", "ab-ticker-band");
    const text = el("div", "ab-ticker-text");
    const inhalt = GERUECHTE.slice().sort(function () { return Math.random() - 0.5; }).join("  +++  ") + "  +++  ";
    text.appendChild(el("span", "", inhalt));
    text.appendChild(el("span", "", inhalt));   // doppelt = nahtlose Schleife
    band.appendChild(text);
    t.appendChild(band);
    const chip = el("button", "ab-aura ab-aura-chip");
    chip.type = "button";
    chip.title = "Aura-Panel ein-/ausklappen";
    chip.appendChild(el("span", "ab-stern", "✦"));
    chip.appendChild(el("span", "", "Aura "));
    const wert = el("strong", "", "…"); auraAnzeigen.push(wert); chip.appendChild(wert);
    chip.addEventListener("click", function () { wurzel.classList.toggle("panel-zu"); });
    t.appendChild(chip);
    return t;
  }

  function baueHandy() {
    const h = el("div", "ab-handy");
    h.setAttribute("aria-hidden", "true");
    const kopf = el("div", "ab-handy-kopf");
    kopf.appendChild(el("span", "ab-live", "LIVE"));
    const zuschauer = el("span", "ab-zuschauer", "");
    kopf.appendChild(zuschauer);
    h.appendChild(kopf);
    const katze = el("div", "ab-katze");
    h.appendChild(katze);
    const herzen = el("div", "ab-likes", "");
    h.appendChild(herzen);
    h.appendChild(el("div", "ab-handle", "@katze.fbl"));
    h.appendChild(el("div", "ab-caption", "tut so, als würde sie Wards kaufen 🐾 #fbl #primeleague"));
    const kommentare = el("ul", "ab-kommentare");
    h.appendChild(kommentare);

    let zahlZuschauer = 9000 + Math.floor(Math.random() * 9000);
    let likes = 120000 + Math.floor(Math.random() * 50000);
    function tick() {
      zahlZuschauer = Math.max(500, zahlZuschauer + Math.floor(Math.random() * 300 - 140));
      likes += Math.floor(Math.random() * 400);
      zuschauer.textContent = zahl(zahlZuschauer) + " schauen zu";
      herzen.textContent = "♥ " + kurzZahl(likes);
      const k = zufall(KOMMENTARE);
      const li = el("li");
      li.appendChild(el("b", "", k[0] + " "));
      li.appendChild(document.createTextNode(k[1]));
      kommentare.appendChild(li);
      while (kommentare.children.length > 3) kommentare.removeChild(kommentare.firstChild);
    }
    tick();
    timer.push(setInterval(tick, 2200));
    // Ab und zu springt die Katze
    timer.push(setInterval(function () {
      if (ruhig) return;
      katze.classList.add("springt");
      setTimeout(function () { katze.classList.remove("springt"); }, 950);
    }, 6500));
    return h;
  }

  function bauePanel() {
    const p = el("aside", "ab-panel");
    p.setAttribute("aria-label", "Aura");
    const kopf = el("div", "ab-aura ab-panel-aura");
    kopf.appendChild(el("span", "ab-stern", "✦ Aura"));
    const wert = el("strong", "", "…"); auraAnzeigen.push(wert); kopf.appendChild(wert);
    p.appendChild(kopf);
    p.appendChild(el("p", "ab-tipp", "Pop-ups richtig wegklicken = Aura. Falsch = Aura weg."));
    zeitAnzeige = el("p", "ab-zeit", "");
    p.appendChild(zeitAnzeige);

    p.appendChild(el("h3", "ab-titel", "🏆 Rangliste"));
    rangListe = el("ol", "ab-rang");
    p.appendChild(rangListe);

    const knoepfe = el("div", "ab-panel-knoepfe");
    const casino = el("button", "ab-btn ab-btn-pink", "🎰 Casino");
    casino.type = "button";
    casino.addEventListener("click", oeffneCasino);
    const aus = el("button", "ab-btn", "Modus aus");
    aus.type = "button";
    aus.addEventListener("click", function () { schalten(false); });
    knoepfe.appendChild(casino); knoepfe.appendChild(aus);
    p.appendChild(knoepfe);
    return p;
  }

  // ---------- Pop-ups ----------
  function antwortGeben(fenster, aenderung, text) {
    auraAendern(aenderung);
    const vorzeichen = aenderung > 0 ? "+" + zahl(aenderung) + " Aura · " : (aenderung < 0 ? "−" + zahl(-aenderung) + " Aura · " : "");
    ctx().hinweis(vorzeichen + text);
    fenster.remove();
  }

  function zeigePopup(vorgabe) {
    if (!an || !popupEbene) return;
    const max = window.innerWidth < 700 ? 1 : 3;
    if (popupEbene.children.length >= max) return;
    const d = vorgabe || zufall(POPUPS);
    const f = el("div", "ab-popup art-" + d.art);
    f.setAttribute("role", "dialog");
    f.setAttribute("aria-label", d.titel);
    const x = el("button", "ab-x", "×");
    x.type = "button"; x.setAttribute("aria-label", "Schließen");
    x.addEventListener("click", function () {
      antwortGeben(f, d.xAura || 0, d.xAntwort || "Weggeklickt. Neutral.");
    });
    f.appendChild(x);
    if (d.art === "anzeige") f.appendChild(el("span", "ab-label", "Anzeige"));
    f.appendChild(el("h4", "", d.titel));
    f.appendChild(el("p", "", d.text));

    const leiste = el("div", "ab-popup-knoepfe");
    if (d.sterne) {
      leiste.classList.add("sterne");
      for (let i = 1; i <= 5; i++) {
        const s = el("button", "ab-stern-knopf", "★");
        s.type = "button"; s.setAttribute("aria-label", i + " Sterne");
        s.addEventListener("click", function () {
          if (i === 5) antwortGeben(f, 120, "5 Sterne! Nötskal hookt dich zur Belohnung (liebevoll).");
          else antwortGeben(f, -40 * (5 - i), i + " Sterne?! Nötskal geht jetzt WoW spielen.");
        });
        leiste.appendChild(s);
      }
    } else if (d.captcha) {
      const raster = el("div", "ab-captcha");
      ["🌲", "🐺", "🌲", "🦂", "🌲", "🐸"].forEach(function (bild) {
        const b = el("button", "", bild); b.type = "button";
        b.addEventListener("click", function () { b.classList.toggle("gewaehlt"); });
        raster.appendChild(b);
      });
      f.insertBefore(raster, null);
      const ok = el("button", "ab-btn ab-btn-blau", "Bestätigen"); ok.type = "button";
      ok.addEventListener("click", function () {
        const gewaehlt = raster.querySelectorAll(".gewaehlt").length;
        if (gewaehlt === 0) antwortGeben(f, 150, "Richtig: Kein Jungler hat rechtzeitig gegankt. Kein Inter bestätigt.");
        else antwortGeben(f, -60, "Falsch – niemand hat rechtzeitig gegankt. Inter-Verdacht.");
      });
      leiste.appendChild(ok);
    } else {
      d.knoepfe.forEach(function (k) {
        const b = el("button", k.klein ? "ab-link" : "ab-btn", k.t); b.type = "button";
        b.addEventListener("click", function () { antwortGeben(f, k.aura, k.antwort); });
        leiste.appendChild(b);
      });
    }
    f.appendChild(leiste);

    popupEbene.appendChild(f);
    // zufällige Position im sichtbaren Bereich
    const breite = f.offsetWidth, hoehe = f.offsetHeight;
    const links = 12 + Math.random() * Math.max(0, window.innerWidth - breite - 24);
    const oben = 44 + Math.random() * Math.max(0, window.innerHeight - hoehe - 60);
    f.style.left = Math.round(links) + "px";
    f.style.top = Math.round(oben) + "px";
  }

  function planePopup() {
    const warten = 7000 + Math.random() * 9000;
    timer.push(setTimeout(function () {
      if (an && !document.hidden) zeigePopup();
      if (an) planePopup();
    }, warten));
  }

  // ---------- Zeit im Modus ----------
  function zeitTick() {
    if (document.hidden) return;
    zeitHeute += 1;
    if (zeitHeute % 10 === 0) schreib("fbl-ablenkung-zeit", heute() + "|" + zeitHeute);
    const min = Math.floor(zeitHeute / 60), sek = zeitHeute % 60;
    if (zeitAnzeige) zeitAnzeige.textContent = "⌛ heute: " + min + " min " + sek + " s im Ablenkungsmodus";
    if (zeitHeute >= 240 && !zeitlimitGezeigt) {
      zeitlimitGezeigt = true;
      zeigePopup({ art: "system", titel: "⌛ Zeitlimit erreicht",
        text: "Du hast heute schon " + min + " min im Ablenkungsmodus verbracht. Dein Limit lag bei 4 Minuten.",
        knoepfe: [{ t: "OK, zurück an die Arbeit", aura: 100, antwort: "Disziplin! Aura für dich." },
                  { t: "Noch eine Minute", aura: 0, antwort: "Klar. „Eine Minute.“" },
                  { t: "Limit für heute ignorieren", aura: -67, antwort: "Brainrot-Pegel: leicht angebraten." }] });
    }
  }

  // ---------- Casino ----------
  function oeffneCasino() {
    if (document.getElementById("ab-casino")) return;
    const hinter = el("div", "ab-casino-hinter");
    hinter.id = "ab-casino";
    const box = el("div", "ab-casino");
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Casino");
    const zu = el("button", "ab-x", "×"); zu.type = "button"; zu.setAttribute("aria-label", "Casino schließen");
    zu.addEventListener("click", function () { hinter.remove(); });
    box.appendChild(zu);
    box.appendChild(el("h3", "ab-casino-titel", "🎰 Fallen Slots"));
    const stand = el("p", "ab-casino-info");
    stand.appendChild(document.createTextNode("Deine Aura: "));
    const standWert = el("strong", "", aura === null ? "…" : zahl(aura)); standWert.id = "ab-casino-stand";
    stand.appendChild(standWert);
    box.appendChild(stand);

    const walzen = el("div", "ab-walzen");
    const felder = [0, 1, 2].map(function () { const w = el("div", "ab-walze", zufall(SYMBOLE)); walzen.appendChild(w); return w; });
    box.appendChild(walzen);
    const ergebnis = el("div", "ab-ergebnis");
    const ergText = el("span", "", "Setz deine Aura. Was soll schon passieren?");
    const ergZahl = el("strong", "", "");
    ergebnis.appendChild(ergText); ergebnis.appendChild(ergZahl);
    box.appendChild(ergebnis);

    let einsatz = 67;
    const einsatzLeiste = el("div", "ab-einsaetze");
    EINSAETZE.forEach(function (e) {
      const b = el("button", "ab-einsatz" + (e === einsatz ? " aktiv" : ""), e === "all" ? "All-in" : kurzZahl(e));
      b.type = "button";
      if (e === "all") b.classList.add("allin");
      b.addEventListener("click", function () {
        einsatz = e;
        einsatzLeiste.querySelectorAll(".ab-einsatz").forEach(function (x) { x.classList.remove("aktiv"); });
        b.classList.add("aktiv");
      });
      einsatzLeiste.appendChild(b);
    });
    box.appendChild(einsatzLeiste);

    const drehen = el("button", "ab-drehen", "Drehen"); drehen.type = "button";
    box.appendChild(drehen);
    box.appendChild(el("p", "ab-casino-regeln", "2 gleiche = ×1,5 · 3 gleiche = ×10 · 3× 👑 = ×25. Nur Spaß-Punkte, kein echtes Geld."));

    drehen.addEventListener("click", function () {
      if (aura === null) return;
      const betrag = einsatz === "all" ? aura : einsatz;
      if (betrag <= 0 || betrag > aura) {
        ergText.textContent = aura <= 0 ? "Pleite. Klick ein paar Pop-ups richtig weg und komm wieder." : "So viel Aura hast du nicht.";
        ergZahl.textContent = ""; ergebnis.className = "ab-ergebnis";
        return;
      }
      auraAendern(-betrag);
      drehen.disabled = true;
      const end = [zufall(SYMBOLE), zufall(SYMBOLE), zufall(SYMBOLE)];
      ergText.textContent = "Dreht …"; ergZahl.textContent = ""; ergebnis.className = "ab-ergebnis";

      function fertig() {
        let gewinn = 0, text;
        if (end[0] === end[1] && end[1] === end[2]) {
          gewinn = betrag * (end[0] === "👑" ? 25 : 10);
          text = end[0] === "👑" ? "PENTAKILL! 👑" : "TRIPLE KILL!";
        } else if (end[0] === end[1] || end[1] === end[2] || end[0] === end[2]) {
          gewinn = Math.floor(betrag * 1.5);
          text = "Kleiner Gewinn – wie ein Cannon-Minion.";
        } else {
          text = zufall(VERLOREN);
        }
        if (gewinn) auraAendern(gewinn);
        const netto = gewinn - betrag;
        ergText.textContent = text;
        ergZahl.textContent = (netto >= 0 ? "+" : "−") + zahl(Math.abs(netto)) + " Aura";
        ergebnis.className = "ab-ergebnis " + (netto >= 0 ? "gut" : "schlecht");
        drehen.disabled = false;
      }

      if (ruhig) { felder.forEach(function (f, i) { f.textContent = end[i]; }); fertig(); return; }
      felder.forEach(function (f, i) {
        f.classList.add("dreht");
        const iv = setInterval(function () { f.textContent = zufall(SYMBOLE); }, 70);
        setTimeout(function () {
          clearInterval(iv); f.textContent = end[i]; f.classList.remove("dreht");
          if (i === 2) fertig();
        }, 700 + i * 350);
      });
    });

    hinter.addEventListener("click", function (e) { if (e.target === hinter) hinter.remove(); });
    hinter.appendChild(box);
    wurzel.appendChild(hinter);
    drehen.focus();
  }

  // ---------- An / Aus ----------
  function schalten(neu) {
    an = neu;
    schreib("fbl-ablenkung", an ? "an" : "aus");
    const knopf = document.getElementById("ab-schalter");
    if (knopf) { knopf.classList.toggle("aktiv", an); knopf.setAttribute("aria-pressed", an ? "true" : "false"); }
    document.body.classList.toggle("ablenkung", an);
    if (an) starten(); else stoppen();
  }

  function starten() {
    if (wurzel) return;
    const gespeichert = (lies("fbl-ablenkung-zeit") || "").split("|");
    zeitHeute = gespeichert[0] === heute() ? (parseInt(gespeichert[1], 10) || 0) : 0;
    zeitlimitGezeigt = zeitHeute >= 240;

    wurzel = el("div", "ab-wurzel");
    if (window.innerWidth < 900) wurzel.classList.add("panel-zu");
    wurzel.appendChild(baueTicker());
    wurzel.appendChild(baueHandy());
    wurzel.appendChild(bauePanel());
    popupEbene = el("div", "ab-popups");
    wurzel.appendChild(popupEbene);
    document.body.appendChild(wurzel);

    ladeAura().then(ladeRangliste);
    timer.push(setInterval(speichern, 2500));
    timer.push(setInterval(ladeRangliste, 20000));
    timer.push(setInterval(zeitTick, 1000));
    timer.push(setTimeout(function () { zeigePopup(); }, 2500));
    planePopup();
  }

  function stoppen() {
    timer.forEach(function (t) { clearInterval(t); clearTimeout(t); });
    timer = [];
    speichern();
    schreib("fbl-ablenkung-zeit", heute() + "|" + zeitHeute);
    if (wurzel) wurzel.remove();
    wurzel = null; popupEbene = null; rangListe = null; zeitAnzeige = null; auraAnzeigen = [];
  }

  document.addEventListener("visibilitychange", function () { if (document.hidden) speichern(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { const c = document.getElementById("ab-casino"); if (c) c.remove(); }
  });

  // ---------- Schalter in der Team-Navigation ----------
  function init() {
    const nav = document.querySelector("#teamnav .container");
    if (!nav || document.getElementById("ab-schalter")) return;
    const knopf = el("button", "ab-schalter", "🌀 Ablenkungsmodus");
    knopf.type = "button"; knopf.id = "ab-schalter";
    knopf.setAttribute("aria-pressed", "false");
    knopf.addEventListener("click", function () { schalten(!an); });
    nav.appendChild(knopf);
    if (lies("fbl-ablenkung") === "an") schalten(true);
  }

  window.ABLENKUNG = { init: init, schalten: schalten, popup: zeigePopup };
  init();
})();
