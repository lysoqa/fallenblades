// =====================================================================
//  Team-Login in der Navigation (Startseite + About)
//  - Nicht eingeloggt:            Menüpunkt "Login"  → draft.html
//  - Eingeloggt + freigeschaltet: Menüpunkt "Intern" → draft.html
//  Die Login-Bibliothek wird NUR geladen, wenn schon ein Login im Browser
//  gespeichert ist. Normale Besucher laden also nichts Zusätzliches.
// =====================================================================
(function () {
  var SUPABASE_URL = "https://ctcbpqxjdzbdkdlhoqms.supabase.co";
  var SUPABASE_KEY = "sb_publishable_rZtBpMSv0RsBw4G8NE-Bgw_d0orCrXW";
  var SPEICHER_KEY = "sb-ctcbpqxjdzbdkdlhoqms-auth-token";

  var link = document.getElementById("nav-login");
  if (!link) return;

  var gespeichert = null;
  try { gespeichert = localStorage.getItem(SPEICHER_KEY); } catch (e) { /* Speicher gesperrt */ }
  if (!gespeichert) return; // nicht eingeloggt → "Login" bleibt stehen

  var skript = document.createElement("script");
  skript.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.50.0/dist/umd/supabase.js";
  skript.onload = function () {
    var db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
    db.auth.getSession().then(function (r) {
      if (!r.data.session) return;
      return db.rpc("ist_freigeschaltet").then(function (antwort) {
        if (antwort.data === true) link.textContent = "Intern";
      });
    });
  };
  document.head.appendChild(skript);
})();
