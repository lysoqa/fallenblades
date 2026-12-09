// =====================================================================
//  Team-Bereich: Login mit Discord, Freigabe-Prüfung, Kopfzeile,
//  Unter-Navigation und kleine Hilfsfunktionen.
//
//  Benutzung in einer Seite:
//    <div id="team-oben"></div>          ← hier kommen Kopfzeile + Navigation hin
//    <main id="ansicht-inhalt" hidden>…  ← der eigentliche Inhalt
//    TEAM.start("verfuegbarkeit", async function (db, nutzer) { … });
// =====================================================================
const TEAM = (function () {
  const SUPABASE_URL = "https://ctcbpqxjdzbdkdlhoqms.supabase.co";
  const SUPABASE_KEY = "sb_publishable_rZtBpMSv0RsBw4G8NE-Bgw_d0orCrXW";

  const SEITEN = [
    ["draft", "draft.html", "Draft"],
    ["comps", "comps.html", "Comps"],
    ["verfuegbarkeit", "verfuegbarkeit.html", "Verfügbarkeit"],
    ["scouting", "scouting.html", "Scouting"],
    ["pools", "pools.html", "Champion-Pools"],
    ["spiele", "spiele.html", "Spiele & VODs"],
    ["hausaufgaben", "hausaufgaben.html", "Hausaufgaben"]
  ];

  const LOGO = '<img src="logo-klein.png" alt="" width="29" height="48" class="logo-bild">';

  let db = null;
  let nutzer = null;
  let gestartet = false;
  let beiFreigabe = null;
  let aktiveSeiteName = "";
  let istAdmin = false;

  // ----- Grundgerüst der Seite aufbauen -----
  function baueGeruest(aktiv) {
    const oben = document.getElementById("team-oben");
    oben.innerHTML =
      '<header><div class="container kopf">' +
        '<a href="index.html" class="logo">' + LOGO + '<span class="titel-schrift">FBL</span></a>' +
        '<nav aria-label="Hauptmenü"><a href="index.html#roster">Team</a><a href="index.html#spielplan">Spielplan</a>' +
        '<a href="index.html#suchen">Wir suchen</a><a href="about.html">About</a></nav>' +
        '<div class="nutzer" id="nutzer" hidden><img id="nutzer-bild" alt="" hidden><span id="nutzer-name"></span>' +
        '<button type="button" class="btn btn-klein" id="knopf-abmelden">Abmelden</button></div>' +
      '</div></header>' +
      '<nav class="teamnav" id="teamnav" aria-label="Team-Bereich" hidden><div class="container"></div></nav>' +
      '<div class="container" id="ansicht-laden"><div class="hinweisbox"><p>Einen Moment …</p></div></div>' +
      '<div class="container" id="ansicht-login" hidden><div class="hinweisbox">' +
        '<h1 class="titel-schrift">Team-Bereich</h1>' +
        '<p>Dieser Bereich ist nur für Spieler*innen von Fallen Blades. Melde dich mit deinem Discord-Account an.</p>' +
        '<button type="button" class="btn btn-discord" id="knopf-login">Login mit Discord</button>' +
      '</div></div>' +
      '<div class="container" id="ansicht-kein-zugriff" hidden><div class="hinweisbox">' +
        '<h1 class="titel-schrift">Kein Zugriff</h1>' +
        '<p>Du bist eingeloggt, aber noch nicht freigeschaltet. Schick Lysoqa deine Discord-ID, dann bekommst du Zugriff:</p>' +
        '<div class="id-box" id="eigene-id">–</div>' +
        '<button type="button" class="btn" id="knopf-id-kopieren">ID kopieren</button>' +
      '</div></div>';

    const teamnav = document.querySelector("#teamnav .container");
    SEITEN.forEach(function (s) {
      const a = document.createElement("a");
      a.href = s[1];
      a.textContent = s[2];
      if (s[0] === aktiv) { a.className = "aktiv"; a.setAttribute("aria-current", "page"); }
      teamnav.appendChild(a);
    });

    const toast = document.createElement("div");
    toast.className = "toast"; toast.id = "toast"; toast.setAttribute("role", "status");
    document.body.appendChild(toast);

    const fuss = document.createElement("footer");
    fuss.innerHTML = '<div class="container">© Fallen Blades (FBL) · Fallen Blades isn\'t endorsed by Riot Games and doesn\'t reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games, and all associated properties are trademarks or registered trademarks of Riot Games, Inc.</div>';
    document.body.appendChild(fuss);

    document.getElementById("knopf-login").addEventListener("click", function () {
      db.auth.signInWithOAuth({ provider: "discord", options: { redirectTo: location.origin + location.pathname + location.search } });
    });
    document.getElementById("knopf-abmelden").addEventListener("click", async function () {
      await db.auth.signOut();
      location.reload();
    });
    document.getElementById("knopf-id-kopieren").addEventListener("click", function () {
      navigator.clipboard.writeText(document.getElementById("eigene-id").textContent).then(function () { hinweis("ID kopiert!"); });
    });
  }

  function zeigeAnsicht(name) {
    ["laden", "login", "kein-zugriff", "inhalt"].forEach(function (n) {
      const el = document.getElementById("ansicht-" + n);
      if (el) el.hidden = (n !== name);
    });
    document.getElementById("teamnav").hidden = (name !== "inhalt");
  }

  // ----- Infos über die eingeloggte Person -----
  function anzeigeName(user) {
    const m = (user || nutzer || {}).user_metadata || {};
    return (m.custom_claims && m.custom_claims.global_name) || m.full_name || m.name || "Spieler";
  }

  function discordId(user) {
    const identitaet = (user.identities || []).find(function (i) { return i.provider === "discord"; });
    const daten = identitaet && identitaet.identity_data ? identitaet.identity_data : {};
    return daten.provider_id || daten.sub || (user.user_metadata && user.user_metadata.provider_id) || "unbekannt";
  }

  async function pruefeZugang(session) {
    if (!session) { nutzer = null; document.getElementById("nutzer").hidden = true; zeigeAnsicht("login"); return; }
    nutzer = session.user;
    document.getElementById("nutzer").hidden = false;
    document.getElementById("nutzer-name").textContent = anzeigeName(nutzer);
    const bild = nutzer.user_metadata && nutzer.user_metadata.avatar_url;
    if (bild) { const el = document.getElementById("nutzer-bild"); el.src = bild; el.hidden = false; }

    const antwort = await db.rpc("ist_freigeschaltet");
    if (antwort.error || antwort.data !== true) {
      document.getElementById("eigene-id").textContent = discordId(nutzer);
      zeigeAnsicht("kein-zugriff");
      return;
    }
    zeigeAnsicht("inhalt");
    // Admin-Link nur für Admins einblenden
    const adminAntwort = await db.rpc("ist_admin");
    istAdmin = adminAntwort.data === true;
    if (istAdmin && !document.getElementById("nav-admin")) {
      const a = document.createElement("a");
      a.href = "admin.html"; a.id = "nav-admin"; a.textContent = "Admin";
      if (aktiveSeiteName === "admin") { a.className = "aktiv"; a.setAttribute("aria-current", "page"); }
      document.querySelector("#teamnav .container").appendChild(a);
    }
    ladeAblenkung();
    if (!gestartet) {
      gestartet = true;
      try { await beiFreigabe(db, nutzer); }
      catch (fehler) { console.error(fehler); hinweis("Etwas ist schiefgelaufen. Bitte Seite neu laden."); }
    }
  }

  // ----- Ablenkungsmodus (js/ablenkung.js) nachladen – nur für freigeschaltete -----
  function ladeAblenkung() {
    if (document.getElementById("ablenkung-js")) { if (window.ABLENKUNG) window.ABLENKUNG.init(); return; }
    const css = document.createElement("link");
    css.rel = "stylesheet"; css.href = "css/ablenkung.css?v=5";
    document.head.appendChild(css);
    const js = document.createElement("script");
    js.src = "js/ablenkung.js?v=5"; js.id = "ablenkung-js";
    document.body.appendChild(js);
  }

  // ----- Start -----
  function start(aktiveSeite, callback) {
    beiFreigabe = callback;
    aktiveSeiteName = aktiveSeite;
    baueGeruest(aktiveSeite);
    if (!window.supabase) {
      document.querySelector("#ansicht-laden p").textContent = "Login konnte nicht geladen werden. Bitte Seite neu laden.";
      return;
    }
    db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
    db.auth.getSession().then(function (r) { pruefeZugang(r.data.session); });
    db.auth.onAuthStateChange(function (ereignis, session) {
      if (ereignis === "SIGNED_IN" || ereignis === "SIGNED_OUT") setTimeout(function () { pruefeZugang(session); }, 0);
    });
  }

  // ----- Hilfsfunktionen -----
  let toastTimer = null;
  function hinweis(text) {
    const toast = document.getElementById("toast");
    toast.textContent = text;
    toast.classList.add("sichtbar");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("sichtbar"); }, 2600);
  }

  // Gibt nur echte Web-Links zurück (http/https), sonst null – schützt vor "javascript:"-Links
  function sichererLink(text) {
    if (!text) return null;
    try {
      const url = new URL(text.trim());
      return (url.protocol === "https:" || url.protocol === "http:") ? url.href : null;
    } catch (e) { return null; }
  }

  // Zweistufiges Löschen ohne Browser-Dialog: 1. Klick fragt nach, 2. Klick bestätigt
  function sicherheitsklick(knopf, aktion) {
    knopf.addEventListener("click", function () {
      if (knopf.dataset.sicher !== "ja") {
        const alterText = knopf.textContent;
        knopf.dataset.sicher = "ja";
        knopf.textContent = "Wirklich?";
        setTimeout(function () { knopf.dataset.sicher = ""; knopf.textContent = alterText; }, 3000);
        return;
      }
      aktion();
    });
  }

  function element(tag, klasse, text) {
    const el = document.createElement(tag);
    if (klasse) el.className = klasse;
    if (text !== undefined && text !== null) el.textContent = text;
    return el;
  }

  return {
    start: start, hinweis: hinweis, sichererLink: sichererLink, sicherheitsklick: sicherheitsklick,
    element: element, anzeigeName: anzeigeName,
    get db() { return db; }, get nutzer() { return nutzer; }, get istAdmin() { return istAdmin; }
  };
})();
