// =====================================================================
//  Ablenkungsmodus (nur Team-Bereich)
//  Wird von js/team.js bzw. draft.html nach erfolgreichem Login nachgeladen.
//  Schalter in der Team-Navigation → Ticker, Pop-ups, Nachrichten, DMs,
//  Bewerbungen, Memes, Flugzeuge, „JNG DIFF“-Logo, Brainrot-Handy,
//  Aura-Punkte mit Team-Rangliste (Supabase-Tabelle "aura") und Casino mit Glücksrad.
//
//  Texte anpassen: einfach die Listen im Abschnitt „Texte“ ändern.
// =====================================================================
(function () {
  if (window.ABLENKUNG) return;

  // =================================================================
  //  TEXTE
  // =================================================================
  const GERUECHTE = [
    "Lysoqa mag Salz – Experten bestätigen: mehr als gedacht",
    "MuF gankt Top seit 3 Minuten nicht – Toplaner weiterhin „Pending…“",
    "Nötskal spielt WoW im Champ Select – Rell-Hook trotzdem getroffen",
    "Lichtwer findet neue Hwei-Combo, vergisst sie beim nächsten Fight",
    "Katze liest Bewerbungen, stellt bisher niemanden ein",
    "Vision Score des Teams: Vibes",
    "Studie: „Ich war auf dem Weg“ ist keine Ausrede",
    "Jhin trifft 4. Schuss – Zeugen sprechen von Glück",
    "Breaking: Die Gegner sind grün",
    "Scrim um 19 Uhr: 4 von 5 da, Top noch auf dem Weg seit Oktober",
    "Neue Taktik: Einfach nicht sterben – Team skeptisch",
    "Bel'Veth gesichtet, Gegner verlassen Lobby freiwillig",
    "Excel-Tabelle Nr. 14 veröffentlicht – Team bittet um Gnade",
    "Control Ward im Inventar entdeckt – Forscher ratlos",
    "„Nur noch ein Game“ – Uhrzeit: 03:47",
    "Drache gesteckt? Nein. Baron gesteckt? Auch nein."
  ];

  const KOMMENTARE = [
    ["muf.jgl", "gank kommt 🐺"], ["lichtwer", "hwei combo??"], ["nötskal", "brb raid"],
    ["lysoqa", "mehr salz bitte 🧂"], ["top.pending", "bin gleich da"], ["katze.fbl", "miau (abgelehnt)"],
    ["random.viewer", "ist das der neue meta?"], ["coach.diff", "wards??? 👀"], ["gegner.team", "wir sind grün"],
    ["baron.fan", "wer hat gecallt"], ["minion.42", "ich bin nur hier für den last hit"]
  ];

  // Klassische Pop-ups. aura = Punkte für den Knopf. xAura = Punkte fürs X (sonst 0).
  const POPUPS = [
    { art: "warnung", titel: "⚠ Dein Jungler hat dich verlassen", text: "Seit 4 Minuten kein Gank. Wie reagierst du?",
      knoepfe: [{ t: "?-Pings spammen", aura: -67, antwort: "Tilt +1. Der Jungler kommt jetzt erst recht nicht." },
                { t: "Ward setzen & farmen", aura: 150, antwort: "Erwachsen. Der Jungler ist stolz auf dich." }] },
    { art: "system", titel: "Tilt erkannt", text: "Du hast 3 Games in Folge verloren. Was jetzt?",
      knoepfe: [{ t: "Noch eine Ranked", aura: -100, antwort: "Game 4: Lost. Wer hätte das gedacht." },
                { t: "Wasser trinken, Pause", aura: 150, antwort: "Mental 100. Aura steigt." }] },
    { art: "cookie", titel: "🍪 Wir respektieren deine Lane",
      text: "Wir und unsere 1.073 Minions speichern Cookies. Mit „Alle akzeptieren“ stimmst du einem Freeze zu, den wir uns noch ausdenken.",
      cookie: true,
      knoepfe: [{ t: "Alle akzeptieren", aura: -50, antwort: "Wave-Management an Fremde abgegeben." },
                { t: "Alle ablehnen", aura: 0, antwort: "Abgelehnt. Die Minions sind traurig." }] },
    { art: "anzeige", titel: "Wie zufrieden bist du mit deinem Support?",
      text: "Es gibt nur fünf Sterne, aber Nötskal zählt alle als „Hook verfehlt“.", sterne: true },
    { art: "warnung", titel: "⚠ 3 GREY SCREENS GEFUNDEN",
      text: "Dein Champion-Pool ist infiziert. Auch der Ordner „Bewerbung_final_final2“. Sofort handeln!",
      knoepfe: [{ t: "Jetzt bereinigen", aura: -150, antwort: "7 Toolbars installiert. (Nicht wirklich.)" }],
      xAura: 100, xAntwort: "Richtig: Fake-Warnungen einfach schließen." },
    { art: "captcha", titel: "Bestätige, dass du kein Inter bist",
      text: "Wähle alle Bilder mit Junglern, die rechtzeitig gegankt haben.", captcha: true },
    { art: "system", titel: "Champ Select: Du bist First Pick", text: "Das Team schaut dich erwartungsvoll an.",
      knoepfe: [{ t: "Yuumi Mid", aura: -67, antwort: "Lichtwer hat dich blockiert." },
                { t: "Comfort Pick", aura: 150, antwort: "Solide. Der Coach nickt." },
                { t: "Dodgen", aura: -20, antwort: "−5 LP und 6 Minuten Wartezeit." }] },
    { art: "system", titel: "Riot-Support", text: "Dein Account wurde wegen „zu viel Salz“ gemeldet.",
      knoepfe: [{ t: "Einspruch einlegen", aura: -40, antwort: "Abgelehnt. Beweislage erdrückend." },
                { t: "Salz zugeben 🧂", aura: 110, antwort: "Ehrlichkeit wird belohnt. Lysoqa nickt." }] },
    { art: "anzeige", titel: "ANZEIGE: Elo-Boost in 5 Minuten!",
      text: "Nur 9,99 € – garantiert Challenger oder Geld zurück (kein Geld zurück).",
      knoepfe: [{ t: "Jetzt kaufen", aura: -200, antwort: "Account gebannt. Glückwunsch." }],
      xAura: 100, xAntwort: "Scam erkannt und weggeklickt." },
    { art: "system", titel: "Baron ist bei 50 %", text: "Der Gegner-Jungler ist nicht zu sehen. Was machst du?",
      knoepfe: [{ t: "Smite-Lotto", aura: -80, antwort: "Gestohlen. Natürlich." },
                { t: "Erst Vision holen", aura: 140, antwort: "Jungler gefunden, Baron sicher. Makro-Gott." }] },
    { art: "system", titel: "Die Gegner sind grün.", text: "Was heißt das?",
      knoepfe: [{ t: "Panik", aura: -30, antwort: "Sie sind immer noch grün." },
                { t: "Farbsehtest machen", aura: 90, antwort: "Ergebnis: Sie waren rot. Wie immer." },
                { t: "Mit Grün spielen", aura: 67, antwort: "Grün gewinnt. Das ist jetzt Meta." }] }
  ];

  // „Notwendige“ Cookies hinter dem kleinen Link
  const COOKIES = ["Flash-Cooldown-Tracking", "Ward-Verweigerungs-Statistik", "Aura-Messung", "Standort deines Junglers (unbekannt)",
    "Lieblings-Champion (bitte nicht Yuumi)", "Bildschirmzeit (an Lysoqa)", "Salzgehalt pro Game", "Wie oft du „ff“ tippst",
    "Excel-Tabellen-Fortschritt", "Uhrzeit deines letzten „nur noch ein Game“", "Anzahl verpasster Drachen-Calls",
    "Wie oft du „Die Gegner sind grün“ sagst", "Lieblings-Döner nach dem Scrim", "Ladekabel-Standort"];

  // Weitere Fake-Werbung
  const WARENKORB = ["1× Control Ward (wird nie benutzt), 4× Energy, 1× Gaming-Stuhl mit Salzstreuer-Halterung.",
    "1× Tastatur ohne Q-Taste (Flash-Schutz), 2× Mousepad „Die Gegner sind grün“, 1× Excel-Kurs.",
    "3× Ersatz-Jungler, 1× Ward-Abo, 1× Toplaner (Lieferzeit: unbekannt)."];
  const DOWNLOADS = ["Draft_final_v2_NEU(1)_wirklich_final.xlsx · 4,2 MB", "Scouting_Gegner_GRUEN.pdf · 6,7 MB",
    "Excel-Tabelle_Nr15_bitte_ausfuellen.xlsx · 1,1 MB", "VOD-Review_nur_deine_Tode.mp4 · 67 GB"];

  // Bewerbungen: richtig = der Knopf mit positiver Aura
  const BEWERBUNGEN = [
    { name: "xXTopGott2009Xx", rolle: "Top", rang: "Iron 4", main: "Teemo",
      text: "Bin mental Challenger. Die Elo sagt nur was über meine Teams aus.",
      knoepfe: [{ t: "Zum Tryout", aura: 120, antwort: "Fair! Überzeug uns im Scrim, egal welche Elo." }, { t: "Pilz-Allergie", aura: -20, antwort: "Hart. Aber verständlich." }] },
    { name: "Nachteule", rolle: "Mid", rang: "Diamond 2", main: "Ahri",
      text: "Kann nur nachts zwischen 2 und 5 Uhr. Scrims dann bitte auch.",
      knoepfe: [{ t: "Ehrlich absagen", aura: 110, antwort: "Ehrlich und fair. Schlaf ist wichtig." }, { t: "Wir stellen alles um", aura: -90, antwort: "Das Team kündigt geschlossen." }] },
    { name: "Der Cousin vom Pro", rolle: "Jungle", rang: "„geheim“", main: "Lee Sin",
      text: "Mein Cousin ist Pro, das reicht als Referenz oder?",
      knoepfe: [{ t: "op.gg anschauen", aura: 140, antwort: "op.gg: Silber 3. Gut, dass du geschaut hast." }, { t: "Sofort unterschreiben", aura: -120, antwort: "Der Cousin ist auch Silber." }] },
    { name: "PDF-Paul", rolle: "Support", rang: "Platin 1", main: "Thresh",
      text: "Anbei meine Bewerbung als PDF. 47 Seiten. Kapitel 12: Meine Flash-Philosophie.",
      knoepfe: [{ t: "Zusammenfassung erbitten", aura: 100, antwort: "Er schickt 46 Seiten. Fortschritt!" }, { t: "Alles ausdrucken", aura: -60, antwort: "Drucker hat aufgegeben." }] },
    { name: "Taube", rolle: "Bot", rang: "Emerald 4", main: "Jinx",
      text: "Gurr. Bewerbung per Brieftaube. Antwort bitte ebenfalls per Taube.",
      knoepfe: [{ t: "Taube zurückschicken", aura: 90, antwort: "Taube ist unterwegs. Ankunft: Juni." }, { t: "Taube adoptieren", aura: 30, antwort: "Neues Team-Maskottchen. Okay." }] },
    { name: "BossManager", rolle: "Top", rang: "Gold 1", main: "Darius",
      text: "Ich will direkt Teamleader werden. Lysoqa kann ja ADC bleiben.",
      knoepfe: [{ t: "Erst mal Tryout", aura: 120, antwort: "Gute Antwort. Hierarchie gibt's hier eh nicht." }, { t: "Abdanken", aura: -150, antwort: "Lysoqa weint leise in Excel." }] },
    { name: "Wochenend-Warrior", rolle: "Mid", rang: "Master 50 LP", main: "Syndra",
      text: "Hab 2 Stunden die Woche Zeit, will aber 5 Scrims spielen.",
      knoepfe: [{ t: "Termine abstimmen", aura: 110, antwort: "Absprache ist uns sehr wichtig! ✔" }, { t: "„Passt schon“", aura: -70, antwort: "Es passte nicht." }] },
    { name: "Der Grüne", rolle: "Jungle", rang: "Diamond 4", main: "Ivern",
      text: "Mir wurde gesagt, die Gegner sind grün. Ich bin auch grün. Bin ich jetzt Gegner?",
      knoepfe: [{ t: "Philosophisch einladen", aura: 100, antwort: "Tiefgründig. Er darf zum Tryout." }, { t: "Sofort reporten", aura: -40, antwort: "Er war nur ein Baum." }] },
    { name: "Smurf_kein_Smurf", rolle: "Support", rang: "Level 31", main: "Alle",
      text: "Das ist nicht mein Main, ich bin eigentlich Challenger, versprochen.",
      knoepfe: [{ t: "Main-Account zeigen lassen", aura: 130, antwort: "Main-Account: existiert nicht." }, { t: "Glauben", aura: -100, antwort: "Er war Bronze. Auf allen Accounts." }] },
    { name: "Mama von Kevin", rolle: "?", rang: "—", main: "—",
      text: "Hallo, mein Sohn Kevin möchte bei Ihnen mitspielen. Er muss aber um 20 Uhr ins Bett.",
      knoepfe: [{ t: "Freundlich antworten", aura: 90, antwort: "Kevin darf zum Tryout am Samstagvormittag." }, { t: "Kevin direkt anrufen", aura: -30, antwort: "Kevin hat Hausarrest." }] }
  ];

  // Nachrichten oben rechts – passend zu den Rollen
  const NACHRICHTEN = [
    ["Lysoqa · Teamleader", "Kannst du Samstag kurz zum Scrim? Dauert nur 8 Stunden."],
    ["Lysoqa · Teamleader", "Excel-Tabelle Nr. 14 ist fertig. Bitte bis heute Abend ausfüllen 🙂"],
    ["Lysoqa · Teamleader", "Kurze Frage: Wer hat den Drachen gecallt? (Niemand. Ich weiß.)"],
    ["MuF · Jungle", "komme bot"],
    ["MuF · Jungle", "doch nicht bot. top. nein. drache. bin auf dem weg"],
    ["Lichtwer · Mid", "Hab ne neue Hwei-Combo. Erklär ich dir in 45 Minuten."],
    ["Lichtwer · Mid", "Ich roame kurz. Bin in 3 Minuten wieder Mid. Vielleicht."],
    ["Nötskal · Support", "Raid ist gleich vorbei, nur noch 3 Bosse"],
    ["Nötskal · Support", "Hook war Absicht. Beide."],
    ["Top · Pending…", "Bin gleich da. (gesendet vor 3 Wochen)"],
    ["Coach", "Hab 4 Stunden VOD-Review vorbereitet. Nur deine Tode."],
    ["Prime League", "Euer Match wurde verschoben. Auf gestern."],
    ["Gegner-Team", "gg ez (wir sind übrigens grün)"],
    ["Mama", "Essen ist fertig. Das sagte ich vor 40 Minuten."]
  ];

  // DMs von Fremden: richtig = nicht drauf reinfallen
  const DMS = [
    { name: "krypto.kai.official", text: "Bro ich hab mit 20 € angefangen, jetzt hab ich 0 €. Willst du auch?",
      gut: "Nein", schlecht: "Erzähl mehr", gutText: "Weise Entscheidung. Kai hat jetzt −3 €.", schlechtText: "Du hast jetzt auch 0 €. Gratuliere." },
    { name: "elo.boost.247", text: "Hey 🙂 ich spiel dich auf Master, brauch nur kurz dein Passwort",
      gut: "Blockieren", schlecht: "Passwort schicken", gutText: "Richtig! Passwörter niemals rausgeben.", schlechtText: "Account weg. Skins weg. Würde weg." },
    { name: "gewinnspiel.offiziell", text: "GLÜCKWUNSCH!!! Du hast einen Skin gewonnen 🎁 Klick einfach auf den Link",
      gut: "Löschen", schlecht: "Link öffnen", gutText: "Phishing erkannt. IT-Abteilung ist stolz.", schlechtText: "Der Link war… ungünstig." },
    { name: "smurf.shop.de", text: "Fertige Level-30-Accounts, nur 4,99 €. Heute 2 für 1!",
      gut: "Ignorieren", schlecht: "Zwei nehmen", gutText: "Gut so – das verstößt eh gegen die Regeln.", schlechtText: "Beide gebannt. Am selben Tag." },
    { name: "coach.motivation", text: "Du hast so viel Potenzial. Mein Kurs kostet nur 499 €. Heute nur 498 €.",
      gut: "Nein danke", schlecht: "Kurs buchen", gutText: "Potenzial bleibt, Geld auch.", schlechtText: "Lektion 1: Wie man 498 € verliert." }
  ];

  // Fenster „Programm reagiert nicht“
  const EXES = [
    { titel: "ChampSelect.exe reagiert nicht", text: "Das Programm wartet seit 14 Minuten auf den Toplaner. Möchtest du weiter warten?" },
    { titel: "Motivation.exe reagiert nicht", text: "Das Programm hat seit dem 3. Lost keine Eingabe mehr erhalten. Möchtest du weiter warten?" },
    { titel: "Berichtsheft.exe reagiert nicht", text: "Das Programm wartet seit KW 12 auf eine Eingabe. Möchtest du weiter warten?" },
    { titel: "Jungler.exe reagiert nicht", text: "Der Prozess „Gank“ antwortet nicht. Letzte Rückmeldung: „komme gleich“." }
  ];

  // Memes (oben/unten-Text, Farbe)
  const MEMES = [
    ["Die Gegner", "sind grün", "gruen"], ["Ich hab Flash", "(hatte er nicht)", "rot"],
    ["Nur noch ein Game", "– 04:12 Uhr", "lila"], ["Ist doch nur ein Scrim", "*tiltet trotzdem*", "blau"],
    ["Wer hat Baron gecallt?", "Niemand.", "lila"], ["FF 15", "bei 14:59", "rot"],
    ["JNG DIFF", "sagt der Toplaner (0/7)", "gruen"], ["Mein Fehler?", "Niemals. Lag.", "blau"],
    ["Ich war auf dem Weg", "(war ich nicht)", "rot"], ["Control Ward kaufen?", "Nein, lieber Vibes", "lila"],
    ["Wir spielen safe", "*facecheckt Busch*", "gruen"], ["Lysoqa", "mag Salz", "blau"]
  ];

  // Banner am Flugzeug
  const BANNER = ["SCRIM UM 19 UHR!!!", "WARDS KAUFEN!!! 👁", "DIE GEGNER SIND GRÜN", "TOPLANER GESUCHT!!!",
                  "HAUSAUFGABEN MACHEN!!! 📒", "DRACHE IN 30 SEK!!!", "EXCEL-TABELLE AUSFÜLLEN!!!", "NICHT TILTEN!!!"];

  const DIFFS = ["JNG DIFF", "MID DIFF", "BOT GAP", "SUPP DIFF", "TOP?", "COACH DIFF"];

  // TikTok-Clips im Handy
  const CLIPS = [
    { typ: "lauf",   text: ["POV: der Jungler sagt „komme gleich“", "Ich nach „nur noch ein Game“", "Support auf dem Weg zum Drachen"] },
    { typ: "lesen",  text: ["Teamleader liest deine Bewerbung", "POV: du schickst 47 Seiten PDF", "Wenn das Scrim-Feedback kommt"] },
    { typ: "reddit", text: ["Jemand kauft seit Wochen meinen Control Ward aus dem Shop", "AITA weil ich Baron ohne Call gemacht hab?", "Mein Jungler hat 3 Wochen nicht gegankt. Ist das normal?"] },
    { typ: "gruen",  text: ["DIE GEGNER SIND GRÜN"] },
    { typ: "schlaf", text: ["Support nach dem WoW-Raid im Scrim", "Ich beim VOD-Review (Stunde 3)", "Toplaner beim Warten auf den Gank"] },
    { typ: "baron",  text: ["Baron-Steal, aber anders"] },
    { typ: "sprung", text: ["Wenn der Support endlich Engage macht", "Ich, wenn jemand einen Ward kauft", "Wenn das Tryout gut lief"] },
    { typ: "minions", text: ["Satisfying Last Hits (100 % CS)", "Minion-Wave ASMR", "Freeze, aber satisfying"] }
  ];

  // Clips fürs zweite Handy (rechts)
  const CLIPS_RECHTS = [
    { typ: "disco",   text: ["Wenn das Scrim gewonnen ist 🕺", "Team nach dem ersten Prime-League-Sieg", "Lysoqa, wenn jemand die Excel ausfüllt"] },
    { typ: "chat",    text: ["POV: Team-Chat 5 Minuten vor dem Scrim"] },
    { typ: "quiz",    text: ["Welcher Champ bist du?", "Dein Main laut Sternzeichen", "Wen pickst du heute?"] },
    { typ: "wetter",  text: ["Wetterbericht für Summoner's Rift"] },
    { typ: "rezept",  text: ["Rezept: Salz (Lysoqa-Style)"] },
    { typ: "wand",    text: ["Flash in die Wand – Compilation", "Ich beim Versuch, über die Wand zu flashen", "Jungler-Pathing, aber ehrlich"] },
    { typ: "fakten",  text: ["3 Fakten, die du nicht wusstest"] },
    { typ: "tierliste", text: ["Tierliste: Ausreden nach einem Lost"] }
  ];
  const CHAT = [["Lysoqa", "Scrim in 5 Min, alle da?"], ["Nötskal", "1 Boss noch"], ["MuF", "bin da"], ["Lichtwer", "hab neue combo"],
                ["Top", "…"], ["Lysoqa", "Top???"], ["MuF", "ich geh top"], ["Lichtwer", "dann wer jungle"], ["Nötskal", "die gegner sind grün btw"]];
  const QUIZ = ["Jhin", "Bel'Veth", "Hwei", "Rell", "Teemo", "Yuumi", "Hecarim", "Syndra", "Nautilus", "Kai'Sa"];
  const FAKTEN = [["Jhin hat 4 Schüsse.", "Lysoqa trifft davon 3.", "Der 4. ist Kunst."],
                  ["Wards sind kostenlos.", "Trotzdem kauft sie niemand.", "Forscher ratlos."],
                  ["Baron hat 0 Freunde.", "Weil ihn jeder klaut.", "Traurig eigentlich."]];
  const TIERLISTE = [["S", "Lag"], ["A", "Mein Jungler"], ["B", "Die Gegner waren grün"], ["C", "Ich hatte kein Flash"], ["F", "Mein Fehler"]];

  const SYMBOLE = ["⚔️", "🐈‍⬛", "🧂", "💀", "🛡️", "👑"];
  const EINSAETZE = [10, 67, 100, 667, 1000, 6700, 67000, "all"];
  const VERLOREN = ["Das Rad hat Hunger.", "Gegen den Baron verloren.", "Int erkannt.", "Riot sagt nein.",
                    "Die Katze hat es gefressen.", "Smite verfehlt.", "Ff 15?", "Die Gegner waren grün."];
  // Glücksrad: Multiplikator pro Feld (0 = 💀)
  const RAD = [0, 2, 0.5, 1.5, 0, 2, 1.5, 5, 0, 1.5, 0.5, 2, 0, 1.5, 0, 2];
  const RAD_FARBE = { 0: "#2a1520", 0.5: "#5b3a9a", 1.5: "#ff9f1c", 2: "#ffd23f", 5: "#ff3d6e" };

  // Aura-Shop. Preise müssen zu supabase-update-6.sql passen (dort wird beim Kauf geprüft).
  const SHOP_RAHMEN = [
    { id: "kreide", name: "Kreide", text: "Ein Ring wie mit Kreide auf die Minimap gemalt.", preis: 10000 },
    { id: "pixel", name: "Pixel", text: "Blöcke in Cyan und Blau, wie aus dem Automaten.", preis: 25000 },
    { id: "neon", name: "Neon", text: "Leuchtet grün, auch im Hellen.", preis: 50000 },
    { id: "pastell", name: "Pastell", text: "Rosa, Mint und Flieder, ganz weich.", preis: 50000 },
    { id: "salz", name: "Salz", text: "Lysoqa-approved. Mit echtem Salzstreuer.", preis: 67000 },
    { id: "kaugummi", name: "Kaugummi", text: "Dick, pink und glänzend.", preis: 75000 },
    { id: "gold", name: "Gold", text: "Für alle, die es geschafft haben.", preis: 100000 },
    { id: "gruen", name: "Die Gegner", text: "Grün. Natürlich grün.", preis: 120000 },
    { id: "eis", name: "Eis", text: "Frostig. Wie dein Mental nach 3 Lost.", preis: 150000 },
    { id: "regenbogen", name: "Regenbogen", text: "Dreht sich. Einfach weil es geht.", preis: 250000 }
  ];
  // Reihenfolge muss zur Liste in supabase-update-6.sql passen!
  const SHOP_SELTEN = [
    { id: "kreidezeit", name: "Kreidezeit", text: "Ein kleiner Dino sitzt auf deinem Bild.", preis: 1500000 },
    { id: "gewitter", name: "Gewitter", text: "Dunkle Wolken, ab und zu ein Blitz.", preis: 2000000 },
    { id: "baron", name: "Baron", text: "Lila, gefährlich, wird ständig gestohlen.", preis: 1000000 },
    { id: "katze", name: "Katze", text: "Die FBL-Katze schläft auf deinem Bild.", preis: 800000 },
    { id: "krone", name: "Krone", text: "Für die Endgegner:innen.", preis: 3000000 },
    { id: "feuer", name: "Feuer", text: "Du bist on fire. Oder dein Rechner.", preis: 1200000 }
  ];
  const SHOP_SKINS = [
    { id: "skin_gruen", name: "Grüne Walzen", text: "Das Casino ist grün. Wie die Gegner.", preis: 100000 },
    { id: "skin_retro", name: "Retro-Automat", text: "Holz, Chrom und Arcade-Gefühl.", preis: 150000 },
    { id: "skin_gold", name: "Goldenes Casino", text: "Alles Gold. Sogar der Drehen-Knopf.", preis: 200000 }
  ];
  const ABZEICHEN = { salz: "🧂", eis: "❄️", kreidezeit: "🦖", gewitter: "⚡", baron: "🪱", katze: "🐈‍⬛", krone: "👑", feuer: "🔥" };

  // =================================================================
  //  HILFEN
  // =================================================================
  const ruhig = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function lies(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function schreib(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* egal */ } }
  function zahl(n) { return Math.round(n).toLocaleString("de-DE"); }
  function kurzZahl(n) {
    if (n >= 1000) return (n / 1000).toLocaleString("de-DE", { maximumFractionDigits: 1 }) + "k";
    return String(Math.round(n));
  }
  function zufall(liste) { return liste[Math.floor(Math.random() * liste.length)]; }
  function heute() { return new Date().toISOString().slice(0, 10); }
  function el(tag, klasse, text) {
    const e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (text !== undefined && text !== null) e.textContent = text;
    return e;
  }
  function knopf(klasse, text, aktion) {
    const b = el("button", klasse, text); b.type = "button";
    if (aktion) b.addEventListener("click", aktion);
    return b;
  }
  // Datenbank & Nutzer: über js/team.js (TEAM) oder – auf der Draft-Seite – über window.ABLENKUNG_KONTEXT
  function ctx() {
    if (typeof TEAM !== "undefined" && TEAM.db) return { db: TEAM.db, nutzer: TEAM.nutzer, name: TEAM.anzeigeName(), hinweis: TEAM.hinweis };
    return window.ABLENKUNG_KONTEXT;
  }

  // =================================================================
  //  ZUSTAND
  // =================================================================
  let an = false;
  let aura = null;
  let offen = 0;
  let syncLaeuft = false;
  let fehlerGezeigt = false;
  let timer = [];
  let wurzel = null, popupEbene = null, nachrichtEbene = null;
  let auraAnzeigen = [];
  let rangListe = null, statsBox = null;
  let zeitHeute = 0, zeitlimitGezeigt = false, tageAmStueck = 1;
  let dvdFrame = null;
  let mitBild = true;                 // false, solange Update 6 fehlt
  let profil = { ok: false, rahmen: null, skin: null, gekauft: [] };
  let profilBox = null;

  // =================================================================
  //  AURA
  // =================================================================
  function titelFuer(p) {
    if (p < 500) return "NPC-Energie";
    if (p < 2000) return "Iron-Ausstrahlung";
    if (p < 10000) return "Gold-Gefühl";
    if (p < 50000) return "Diamond-Mindset";
    if (p < 250000) return "Master-Aura";
    return "Endgegner:in von Summoner's Rift";
  }

  function auraSetzen(neu) {
    aura = Math.max(0, neu);
    auraAnzeigen.forEach(function (a) { a.textContent = zahl(aura); });
    const casinoStand = document.getElementById("ab-casino-stand");
    if (casinoStand) casinoStand.textContent = zahl(aura);
    zeigeStats();
  }

  function auraAendern(delta) {
    if (aura === null || !delta) return 0;
    if (delta < 0) delta = Math.max(delta, -aura);
    auraSetzen(aura + delta);
    offen += delta;
    if (!ruhig) auraAnzeigen.forEach(function (a) {
      const chip = a.closest(".ab-aura"); if (!chip) return;
      chip.classList.remove("plus", "minus"); void chip.offsetWidth;
      chip.classList.add(delta > 0 ? "plus" : "minus");
    });
    return delta;
  }

  function fehlerHinweis() {
    if (fehlerGezeigt) return;
    fehlerGezeigt = true;
    ctx().hinweis("Aura wird gerade nicht gespeichert (Update 5 in Supabase ausgeführt?)");
  }

  function eigenesBild() {
    const n = ctx().nutzer;
    return (n && n.user_metadata && n.user_metadata.avatar_url) || null;
  }

  // Ruft aura_aendern auf – mit Profilbild (Update 6) oder, falls das fehlt, ohne (Update 5)
  async function auraRpc(delta) {
    if (mitBild) {
      const a = await ctx().db.rpc("aura_aendern", { delta: delta, p_name: ctx().name, p_avatar: eigenesBild() });
      if (!a.error) return a;
      mitBild = false;
    }
    return ctx().db.rpc("aura_aendern", { delta: delta, p_name: ctx().name });
  }

  async function allesSpeichern() {
    for (let i = 0; i < 30 && syncLaeuft; i++) await new Promise(function (r) { setTimeout(r, 100); });
    await speichern();
  }

  async function speichern() {
    if (syncLaeuft || offen === 0) return;
    syncLaeuft = true;
    const d = offen; offen = 0;
    const antwort = await auraRpc(d);
    syncLaeuft = false;
    if (antwort.error) { offen += d; fehlerHinweis(); return; }
    auraSetzen(Number(antwort.data) + offen);
    ladeRangliste();
  }

  async function ladeAura() {
    const antwort = await auraRpc(0);
    if (antwort.error || antwort.data === null || antwort.data === undefined) { auraSetzen(1000); fehlerHinweis(); return; }
    auraSetzen(Number(antwort.data));
    await ladeProfil();
  }

  // Eigene Rahmen/Skins laden (geht nur mit Update 6)
  async function ladeProfil() {
    const ich = ctx().nutzer && ctx().nutzer.id;
    const a = await ctx().db.from("aura").select("rahmen, casino_skin, gekauft").eq("user_id", ich);
    if (a.error || !a.data) { profil.ok = false; zeigeProfil(); return; }
    const z = a.data[0] || {};
    profil = { ok: true, rahmen: z.rahmen || null, skin: z.casino_skin || null, gekauft: z.gekauft || [] };
    zeigeProfil();
  }

  // Profilbild mit Rahmen
  function avatar(url, rahmenId, klasse) {
    const a = el("span", "ab-ava " + (klasse || "") + (rahmenId ? " rahmen-" + rahmenId : ""));
    const innen = el("span", "ab-ava-innen");
    if (url && /^https:\/\/cdn\.discordapp\.com\//.test(url)) {
      const img = el("img"); img.src = url; img.alt = ""; img.referrerPolicy = "no-referrer"; img.loading = "lazy";
      innen.appendChild(img);
    } else innen.textContent = "🌙";
    a.appendChild(innen);
    if (ABZEICHEN[rahmenId]) a.appendChild(el("span", "ab-ava-abzeichen", ABZEICHEN[rahmenId]));
    return a;
  }

  function zeigeProfil() {
    if (!profilBox) return;
    profilBox.textContent = "";
    profilBox.appendChild(avatar(eigenesBild(), profil.rahmen, "gross"));
  }

  async function ladeRangliste() {
    if (!rangListe) return;
    let antwort = await ctx().db.from("aura").select("user_id, name, punkte, avatar_url, rahmen").order("punkte", { ascending: false }).limit(5);
    if (antwort.error) antwort = await ctx().db.from("aura").select("user_id, name, punkte").order("punkte", { ascending: false }).limit(5);
    if (antwort.error || !antwort.data || !rangListe) return;
    rangListe.textContent = "";
    if (!antwort.data.length) { rangListe.appendChild(el("li", "ab-leer", "Noch niemand – sei die erste Aura!")); return; }
    const ich = ctx().nutzer && ctx().nutzer.id;
    antwort.data.forEach(function (z, i) {
      const li = el("li", z.user_id === ich ? "ich" : "");
      li.appendChild(el("span", "platz", i === 0 ? "👑" : String(i + 1)));
      li.appendChild(avatar(z.avatar_url, z.rahmen, "klein"));
      li.appendChild(el("span", "name", z.name));
      li.appendChild(el("span", "punkte", zahl(z.punkte)));
      rangListe.appendChild(li);
    });
  }

  // Schwebende Rückmeldung direkt an der Klick-Stelle
  function blase(x, y, delta, text) {
    if (!wurzel) return;
    const b = el("div", "ab-blase " + (delta > 0 ? "gut" : delta < 0 ? "schlecht" : "neutral"));
    if (delta) b.appendChild(el("strong", "", (delta > 0 ? "+" : "−") + zahl(Math.abs(delta)) + " Aura"));
    if (text) b.appendChild(el("span", "", text));
    wurzel.appendChild(b);
    const breite = b.offsetWidth;
    b.style.left = Math.round(Math.min(Math.max(8, x - breite / 2), window.innerWidth - breite - 8)) + "px";
    b.style.top = Math.round(Math.max(40, y - 20)) + "px";
    setTimeout(function () { b.remove(); }, 2900);
  }

  function klickPunkt(ev, fallbackEl) {
    if (ev && ev.clientX) return { x: ev.clientX, y: ev.clientY };
    const r = (fallbackEl || document.body).getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }

  function antwortGeben(fenster, aenderung, text, ev) {
    const p = klickPunkt(ev, fenster);
    const echt = auraAendern(aenderung);
    blase(p.x, p.y, echt, text);
    fenster.classList.add("weg");
    setTimeout(function () { fenster.remove(); }, ruhig ? 0 : 180);
  }

  // =================================================================
  //  TICKER
  // =================================================================
  function baueTicker() {
    const t = el("div", "ab-ticker");
    t.appendChild(el("span", "ab-ticker-label", "Gerücht"));
    const band = el("div", "ab-ticker-band"); band.setAttribute("aria-hidden", "true");
    const text = el("div", "ab-ticker-text");
    const inhalt = GERUECHTE.slice().sort(function () { return Math.random() - 0.5; }).join("  +++  ") + "  +++  ";
    text.appendChild(el("span", "", inhalt)); text.appendChild(el("span", "", inhalt));
    band.appendChild(text); t.appendChild(band);
    const chip = knopf("ab-aura ab-aura-chip", "", function () { wurzel.classList.toggle("panel-zu"); });
    chip.title = "Aura-Panel ein-/ausklappen";
    chip.appendChild(el("span", "ab-stern", "✦ Aura "));
    const wert = el("strong", "", "…"); auraAnzeigen.push(wert); chip.appendChild(wert);
    t.appendChild(chip);
    return t;
  }

  // =================================================================
  //  HANDY MIT BRAINROT-TIKTOKS
  // =================================================================
  function baueClip(c) {
    const clip = el("div", "ab-clip clip-" + c.typ);
    const text = zufall(c.text);
    if (c.typ === "lauf") {
      clip.appendChild(el("div", "ab-untertitel", text));
      const strasse = el("div", "ab-strasse");
      strasse.appendChild(el("div", "ab-katze-lauf"));
      ["🪙", "🪙", "🧂"].forEach(function (m, i) { const s = el("span", "ab-muenze", m); s.style.animationDelay = (i * 0.7) + "s"; s.style.left = (18 + i * 28) + "%"; strasse.appendChild(s); });
      clip.appendChild(strasse);
    } else if (c.typ === "lesen") {
      clip.appendChild(el("div", "ab-untertitel", text));
      clip.appendChild(el("div", "ab-katze-lesen"));
    } else if (c.typ === "reddit") {
      const karte = el("div", "ab-reddit");
      const kopf = el("div", "ab-reddit-kopf");
      kopf.appendChild(el("span", "ab-reddit-logo", "r/"));
      kopf.appendChild(el("span", "", zufall(["r/PrimeLeague", "r/JhinMains", "r/LeagueDE", "r/BelVethMains"])));
      karte.appendChild(kopf);
      karte.appendChild(el("strong", "", text));
      karte.appendChild(el("div", "ab-reddit-fuss", "▲ " + (10 + Math.floor(Math.random() * 30)) + ",4 Tsd.  💬 " + (100 + Math.floor(Math.random() * 900)) + "  ↗ Teilen"));
      clip.appendChild(karte);
    } else if (c.typ === "gruen") {
      clip.appendChild(el("div", "ab-gruen-text", text));
      clip.appendChild(el("div", "ab-untertitel unten", "(sie waren rot)"));
    } else if (c.typ === "schlaf") {
      clip.appendChild(el("div", "ab-untertitel", text));
      clip.appendChild(el("div", "ab-katze-schlaf"));
      clip.appendChild(el("div", "ab-zzz", "z Z z"));
    } else if (c.typ === "baron") {
      const zahlEl = el("div", "ab-countdown", "3");
      clip.appendChild(el("div", "ab-untertitel", "Baron in …"));
      clip.appendChild(zahlEl);
      [["2", 1200], ["1", 2400], ["gestohlen.", 3600]].forEach(function (s) {
        setTimeout(function () { zahlEl.textContent = s[0]; if (s[0] === "gestohlen.") zahlEl.classList.add("klein"); }, ruhig ? 0 : s[1]);
      });
    } else if (c.typ === "sprung") {
      clip.appendChild(el("div", "ab-untertitel", text));
      clip.appendChild(el("div", "ab-katze-sprung"));
      for (let i = 0; i < 4; i++) { const h = el("span", "ab-clip-herz", "❤"); h.style.left = (25 + i * 15) + "%"; h.style.animationDelay = (i * 0.5) + "s"; clip.appendChild(h); }
    } else if (c.typ === "disco") {
      clip.appendChild(el("div", "ab-untertitel", text));
      clip.appendChild(el("div", "ab-disco-kugel", "🪩"));
      for (let i = 0; i < 3; i++) clip.appendChild(el("span", "ab-spot s" + i));
      clip.appendChild(el("div", "ab-katze-tanz"));
    } else if (c.typ === "chat") {
      clip.appendChild(el("div", "ab-untertitel", text));
      const verlauf = el("div", "ab-chatverlauf");
      clip.appendChild(verlauf);
      CHAT.forEach(function (m, i) {
        setTimeout(function () {
          if (!verlauf.isConnected && i > 0) return;
          const z = el("div", "ab-chatzeile");
          z.appendChild(el("b", "", m[0])); z.appendChild(el("span", "", m[1]));
          verlauf.appendChild(z);
          while (verlauf.children.length > 6) verlauf.removeChild(verlauf.firstChild);
        }, ruhig ? 0 : 300 + i * 700);
      });
    } else if (c.typ === "quiz") {
      clip.appendChild(el("div", "ab-untertitel", text));
      const name = el("div", "ab-quiz", "?");
      clip.appendChild(name);
      const ende = zufall(QUIZ);
      let n = 0;
      const iv = setInterval(function () {
        n += 1;
        if (!name.isConnected && n > 1) { clearInterval(iv); return; }
        if (n > 22 || ruhig) { clearInterval(iv); name.textContent = "Du bist: " + ende; name.classList.add("fertig"); return; }
        name.textContent = zufall(QUIZ);
      }, 120);
    } else if (c.typ === "wetter") {
      clip.appendChild(el("div", "ab-untertitel", text));
      const karte = el("div", "ab-wetter");
      [["Toplane", "🌫", "Nebel, kein Toplaner"], ["Jungle", "🌧", "Gank-Wahrscheinlichkeit 3 %"], ["Midlane", "⛈", "Hwei-Combos möglich"], ["Botlane", "🧂", "100 % Salz"], ["Gegner", "🟢", "grün"]]
        .forEach(function (w) { const z = el("div", "ab-wetterzeile"); z.appendChild(el("span", "", w[1])); z.appendChild(el("b", "", w[0])); z.appendChild(el("small", "", w[2])); karte.appendChild(z); });
      clip.appendChild(karte);
    } else if (c.typ === "rezept") {
      clip.appendChild(el("div", "ab-untertitel", text));
      const liste = el("ol", "ab-rezept");
      ["Salz", "mehr Salz", "Game verlieren", "noch mehr Salz 🧂", "„ff 15“ tippen", "servieren"].forEach(function (z, i) {
        const li = el("li", "", z); li.style.animationDelay = (ruhig ? 0 : 0.4 + i * 0.8) + "s"; liste.appendChild(li);
      });
      clip.appendChild(liste);
      clip.appendChild(el("div", "ab-salzstreuer", "🧂"));
    } else if (c.typ === "wand") {
      clip.appendChild(el("div", "ab-untertitel", text));
      clip.appendChild(el("div", "ab-wand"));
      clip.appendChild(el("div", "ab-katze-wand"));
      clip.appendChild(el("div", "ab-flash", "FLASH"));
    } else if (c.typ === "fakten") {
      clip.appendChild(el("div", "ab-untertitel", text));
      const f = zufall(FAKTEN);
      const box = el("div", "ab-fakten");
      f.forEach(function (z, i) { const d = el("div", "ab-fakt", (i + 1) + ". " + z); d.style.animationDelay = (ruhig ? 0 : 0.5 + i * 1.5) + "s"; box.appendChild(d); });
      clip.appendChild(box);
    } else if (c.typ === "tierliste") {
      clip.appendChild(el("div", "ab-untertitel", text));
      const box = el("div", "ab-tierliste");
      TIERLISTE.forEach(function (t, i) {
        const z = el("div", "ab-tier t" + t[0]); z.appendChild(el("b", "", t[0])); z.appendChild(el("span", "", t[1]));
        z.style.animationDelay = (ruhig ? 0 : 0.3 + i * 0.9) + "s"; box.appendChild(z);
      });
      clip.appendChild(box);
    } else if (c.typ === "minions") {
      clip.appendChild(el("div", "ab-untertitel", text));
      const reihe = el("div", "ab-minions");
      for (let i = 0; i < 6; i++) { const m = el("span", i % 2 ? "rot" : "blau"); m.style.animationDelay = (i * 0.35) + "s"; reihe.appendChild(m); }
      clip.appendChild(reihe);
      clip.appendChild(el("div", "ab-cs", "CS: 10/10 ✔"));
    }
    return clip;
  }

  function baueHandy(clips, seite) {
    const box = el("div", "ab-handy-box " + seite);
    const h = el("div", "ab-handy");
    h.setAttribute("aria-hidden", "true");
    const kopf = el("div", "ab-handy-kopf");
    kopf.appendChild(el("span", "ab-live", "LIVE"));
    const zuschauer = el("span", "ab-zuschauer", "");
    kopf.appendChild(zuschauer);
    h.appendChild(kopf);
    const bildschirm = el("div", "ab-bildschirm");
    h.appendChild(bildschirm);
    const teil = el("span", "ab-teil", "");
    h.appendChild(teil);
    const leisteRechts = el("div", "ab-seitenleiste");
    const likes = el("span", "", "");
    leisteRechts.appendChild(el("span", "ab-avatar", seite === "rechts" ? "📺" : "🐈‍⬛"));
    leisteRechts.appendChild(likes);
    leisteRechts.appendChild(el("span", "", "💬"));
    leisteRechts.appendChild(el("span", "", "↗"));
    h.appendChild(leisteRechts);
    const unten = el("div", "ab-handy-unten");
    const handle = el("div", "ab-handle", "@katze.fbl");
    unten.appendChild(handle);
    const kommentare = el("ul", "ab-kommentare");
    unten.appendChild(kommentare);
    h.appendChild(unten);
    box.appendChild(h);

    // Steuerknöpfe unter dem Handy
    const leiste = el("div", "ab-handy-knoepfe");
    leiste.appendChild(knopf("ab-mini", "⤢ Groß", function () { box.classList.toggle("gross"); }));
    const ton = knopf("ab-mini", "🔇", function (ev) {
      ton.textContent = ton.textContent === "🔇" ? "🔊" : "🔇";
      const p = klickPunkt(ev, ton); blase(p.x, p.y, 0, "Es gibt keinen Ton. Aber danke.");
    });
    leiste.appendChild(ton);
    leiste.appendChild(knopf("ab-mini", "⏭", function () { naechsterClip(); }));
    box.appendChild(leiste);

    let nr = Math.floor(Math.random() * clips.length);
    let zahlZuschauer = 9000 + Math.floor(Math.random() * 9000);
    let likeZahl = 120000 + Math.floor(Math.random() * 50000);
    function naechsterClip() {
      nr = (nr + 1) % clips.length;
      const alt = bildschirm.firstChild;
      bildschirm.appendChild(baueClip(clips[nr]));
      teil.textContent = "Teil " + (1 + Math.floor(Math.random() * 3)) + "/3";
      handle.textContent = seite === "rechts" ? zufall(["@rift.news", "@fbl.highlights", "@jhin.4.schuss", "@baron.stealer", "@gruene.gegner"])
                                              : zufall(["@katze.fbl", "@fbl.clips", "@brainrot.rift", "@jng.diff.tv", "@salz.lysoqa"]);
      if (alt) { alt.classList.add("raus"); setTimeout(function () { alt.remove(); }, ruhig ? 0 : 450); }
    }
    function tick() {
      zahlZuschauer = Math.max(500, zahlZuschauer + Math.floor(Math.random() * 300 - 140));
      likeZahl += Math.floor(Math.random() * 400);
      zuschauer.textContent = zahl(zahlZuschauer) + " schauen zu";
      likes.textContent = "♥ " + kurzZahl(likeZahl);
      const k = zufall(KOMMENTARE);
      const li = el("li");
      li.appendChild(el("b", "", k[0] + " ")); li.appendChild(document.createTextNode(k[1]));
      kommentare.appendChild(li);
      while (kommentare.children.length > 2) kommentare.removeChild(kommentare.firstChild);
    }
    naechsterClip(); tick();
    timer.push(setInterval(tick, 2200));
    timer.push(setInterval(naechsterClip, seite === "rechts" ? 8000 : 7000));
    return box;
  }

  // =================================================================
  //  AURA-PANEL
  // =================================================================
  function zeigeStats() {
    if (!statsBox || aura === null) return;
    const min = Math.floor(zeitHeute / 60), sek = zeitHeute % 60;
    const pegel = Math.min(100, Math.round(zeitHeute / 12));   // 20 Minuten = 100 %
    const stufe = pegel < 10 ? "roh" : pegel < 30 ? "leicht angebraten" : pegel < 55 ? "medium" : pegel < 85 ? "gut durch" : "verkohlt";
    statsBox.titel.textContent = titelFuer(aura);
    statsBox.zeit.textContent = "⌛ " + min + " min " + sek + " s heute";
    statsBox.tage.textContent = "🔥 " + tageAmStueck + (tageAmStueck === 1 ? " Tag" : " Tage am Stück");
    statsBox.balken.style.width = Math.max(3, pegel) + "%";
    statsBox.stufe.textContent = stufe;
  }

  function bauePanel() {
    const p = el("aside", "ab-panel");
    p.setAttribute("aria-label", "Aura");
    const kopf = el("div", "ab-aura ab-panel-aura");
    profilBox = el("span", "ab-profil");
    kopf.appendChild(profilBox);
    const auraText = el("span", "ab-panel-auratext");
    auraText.appendChild(el("span", "ab-stern", "✦ Aura"));
    const wert = el("strong", "", "…"); auraAnzeigen.push(wert); auraText.appendChild(wert);
    kopf.appendChild(auraText);
    p.appendChild(kopf);
    zeigeProfil();
    const titel = el("div", "ab-rangtitel", "");
    const balkenBox = el("div", "ab-balken"); const balken = el("span"); balkenBox.appendChild(balken);
    const zeit = el("div", "ab-statzeile", ""), tage = el("div", "ab-statzeile", "");
    const pegelZeile = el("div", "ab-statzeile", "Brainrot-Pegel");
    const stufe = el("div", "ab-stufe", "");
    [titel, zeit, tage, pegelZeile, balkenBox, stufe].forEach(function (x) { p.appendChild(x); });
    statsBox = { titel: titel, zeit: zeit, tage: tage, balken: balken, stufe: stufe };
    p.appendChild(el("p", "ab-tipp", "Pop-ups richtig wegklicken = Aura. Falsch = Aura weg."));

    p.appendChild(el("h3", "ab-titel", "🏆 Rangliste"));
    rangListe = el("ol", "ab-rang");
    p.appendChild(rangListe);

    const leiste = el("div", "ab-panel-knoepfe");
    leiste.appendChild(knopf("ab-btn ab-btn-pink", "🎰 Casino", oeffneCasino));
    leiste.appendChild(knopf("ab-btn ab-btn-gelb", "🛍 Shop", oeffneShop));
    leiste.appendChild(knopf("ab-btn", "Aus", function () { schalten(false); }));
    p.appendChild(leiste);
    return p;
  }

  // =================================================================
  //  POP-UPS
  // =================================================================
  function platziere(f) {
    const breite = f.offsetWidth, hoehe = f.offsetHeight;
    f.style.left = Math.round(12 + Math.random() * Math.max(0, window.innerWidth - breite - 24)) + "px";
    f.style.top = Math.round(44 + Math.random() * Math.max(0, window.innerHeight - hoehe - 60)) + "px";
  }

  function rahmen(art, titel, xAura, xText) {
    const f = el("div", "ab-popup art-" + art);
    f.setAttribute("role", "dialog");
    f.setAttribute("aria-label", titel);
    const x = knopf("ab-x", "×", function (ev) { antwortGeben(f, xAura || 0, xText || "Weggeklickt. Neutral.", ev); });
    x.setAttribute("aria-label", "Schließen");
    f.appendChild(x);
    return f;
  }

  function knopfLeiste(f, liste) {
    const leiste = el("div", "ab-popup-knoepfe");
    liste.forEach(function (k) {
      leiste.appendChild(knopf(k.klein ? "ab-link" : "ab-btn" + (k.haupt ? " haupt" : ""), k.t, function (ev) { antwortGeben(f, k.aura, k.antwort, ev); }));
    });
    return leiste;
  }

  function popupKlassisch(d) {
    const f = rahmen(d.art, d.titel, d.xAura, d.xAntwort);
    if (d.art === "anzeige") f.appendChild(el("span", "ab-label", "Anzeige"));
    f.appendChild(el("h4", "", d.titel));
    f.appendChild(el("p", "", d.text));
    if (d.sterne) {
      const leiste = el("div", "ab-popup-knoepfe sterne");
      for (let i = 1; i <= 5; i++) {
        const s = knopf("ab-stern-knopf", "★", function (ev) {
          if (i === 5) antwortGeben(f, 120, "5 Sterne! Nötskal hookt dich zur Belohnung.", ev);
          else antwortGeben(f, -40 * (5 - i), i + " Sterne?! Nötskal geht jetzt WoW spielen.", ev);
        });
        s.setAttribute("aria-label", i + " Sterne");
        leiste.appendChild(s);
      }
      f.appendChild(leiste);
    } else if (d.captcha) {
      const raster = el("div", "ab-captcha");
      ["🌲", "🐺", "🌲", "🦂", "🌲", "🐸"].forEach(function (bild) {
        const b = knopf("", bild, function () { b.classList.toggle("gewaehlt"); });
        raster.appendChild(b);
      });
      f.appendChild(raster);
      const leiste = el("div", "ab-popup-knoepfe");
      leiste.appendChild(knopf("ab-btn ab-btn-blau", "Bestätigen", function (ev) {
        if (!raster.querySelector(".gewaehlt")) antwortGeben(f, 150, "Richtig: Niemand hat rechtzeitig gegankt.", ev);
        else antwortGeben(f, -60, "Falsch – niemand hat rechtzeitig gegankt.", ev);
      }));
      f.appendChild(leiste);
    } else {
      const leiste = knopfLeiste(f, d.knoepfe);
      if (d.cookie) leiste.appendChild(knopf("ab-link", "Nur notwendige", function () { cookieDetails(f); }));
      f.appendChild(leiste);
    }
    return f;
  }

  // Zweiter Schritt des Cookie-Banners: 1.520 „notwendige“ Cookies
  function cookieDetails(f) {
    Array.from(f.children).forEach(function (kind) { if (!kind.classList.contains("ab-x")) kind.remove(); });
    f.classList.add("cookie-liste");
    f.appendChild(el("h4", "", "Notwendige Cookies (1.520)"));
    const liste = el("div", "ab-cookie-liste");
    COOKIES.forEach(function (c) {
      const zeile = el("label", "ab-cookie-zeile");
      const box = el("input"); box.type = "checkbox"; box.checked = true; box.disabled = true;
      zeile.appendChild(box);
      zeile.appendChild(el("span", "", c));
      zeile.appendChild(el("small", "", "notwendig"));
      liste.appendChild(zeile);
    });
    f.appendChild(liste);
    const leiste = el("div", "ab-popup-knoepfe");
    leiste.appendChild(knopf("ab-btn ab-btn-blau breit", "Auswahl speichern", function (ev) {
      antwortGeben(f, 120, "Gespeichert: alle 1.520 notwendig. Aber du hast den kleinen Link gefunden!", ev);
    }));
    f.appendChild(leiste);
  }

  // Fake-Handyspiel-Werbung: Pin ziehen – wirklich spielbar
  function popupSpiel() {
    const f = rahmen("spiel", "Mini-Spiel", 30, "Werbung geschlossen. Stark.");
    f.appendChild(el("span", "ab-label", "Anzeige · Spiel"));
    f.appendChild(el("h4", "", zufall(["99 % ziehen den falschen", "Nur 1 % schaffen das!", "IQ-Test: Welchen Pin ziehst du?"])));
    f.appendChild(el("p", "", zufall(["Rette die Katze vor der Lava!", "Rette den Toplaner vor der Lava!", "Rette den Jungler (er kommt eh nicht)!"])));
    const feld = el("div", "ab-pin-feld");
    const lavaLinks = Math.random() < 0.5;
    let fertig = false;
    function ziehen(seite, ev) {
      if (fertig) return;
      fertig = true;
      feld.classList.add("gezogen-" + seite);
      const istLava = (seite === "links") === lavaLinks;
      const p = klickPunkt(ev, feld);
      setTimeout(function () {
        if (istLava) { feld.classList.add("verloren"); blase(p.x, p.y, auraAendern(-67), "99 % ziehen den falschen. Du auch."); }
        else { feld.classList.add("gewonnen"); blase(p.x, p.y, auraAendern(150), "Gerettet! Du gehörst zum 1 %."); }
      }, ruhig ? 0 : 750);
    }
    ["links", "rechts"].forEach(function (seite) {
      const kammer = el("div", "ab-kammer " + seite);
      const lava = (seite === "links") === lavaLinks;
      const inhalt = el("div", "ab-inhalt " + (lava ? "lava" : "muenzen"));
      if (!lava) for (let i = 0; i < 9; i++) inhalt.appendChild(el("i"));
      kammer.appendChild(inhalt);
      const pin = knopf("ab-pin " + seite, "", function (ev) { ziehen(seite, ev); });
      pin.setAttribute("aria-label", "Pin " + seite + " ziehen");
      kammer.appendChild(pin);
      feld.appendChild(kammer);
    });
    feld.appendChild(el("div", "ab-figur"));
    f.appendChild(feld);
    f.appendChild(knopf("ab-store", "Level 2 im Store", function (ev) {
      antwortGeben(f, -30, "Es gibt kein Level 2. Es gab nie ein Level 2.", ev);
    }));
    return f;
  }

  // „Dein Warenkorb wartet“ – Schließen geht erst nach Countdown
  function popupWarenkorb() {
    const f = rahmen("orange", "Dein Warenkorb wartet", 0, "Weggeklickt.");
    const x = f.querySelector(".ab-x"); x.hidden = true;
    f.appendChild(el("span", "ab-label", "Anzeige"));
    f.appendChild(el("h4", "", "Dein Warenkorb wartet"));
    f.appendChild(el("p", "", zufall(WARENKORB) + " Nur noch 2 Minuten reserviert."));
    f.appendChild(knopf("ab-gross-btn orange", "Zur Kasse", function (ev) { antwortGeben(f, -100, "Bestellt. Lieferung: nie. Aura: weg.", ev); }));
    const zu = knopf("ab-countdown-btn", "", function (ev) { antwortGeben(f, 60, "Geduldig gewartet und nichts gekauft. Stark.", ev); });
    zu.disabled = true;
    const rechts = el("div", "ab-popup-knoepfe rechts"); rechts.appendChild(zu); f.appendChild(rechts);
    let rest = 3;
    zu.textContent = "Schließen in 3 s";
    function tick() {
      if (!f.isConnected) return;
      if (rest > 0) { zu.textContent = "Schließen in " + rest + " s"; rest -= 1; setTimeout(tick, 1000); }
      else { zu.textContent = "Schließen"; zu.disabled = false; }
    }
    setTimeout(tick, 50);   // erst starten, wenn das Fenster auf der Seite ist
    return f;
  }

  // „Dein Download ist bereit“ – drei Download-Knöpfe, alle Fake
  function popupDownload() {
    const f = rahmen("gruen-anzeige", "Dein Download ist bereit", 100, "Richtig: Drei Download-Knöpfe sind nie echt.");
    f.appendChild(el("span", "ab-label", "Anzeige"));
    f.appendChild(el("h4", "", "Dein Download ist bereit"));
    f.appendChild(el("p", "ab-datei", zufall(DOWNLOADS)));
    const antworten = ["Du hast 3 Browser-Toolbars installiert. (Nicht wirklich.)", "Download gestartet: virus_final_final.exe", "Das war eine Werbung. Natürlich."];
    for (let i = 0; i < 3; i++) {
      f.appendChild(knopf("ab-gross-btn gruen", "⬇ DOWNLOAD", function (ev) { antwortGeben(f, -80, antworten[i], ev); }));
    }
    return f;
  }

  // Rabattcode – kopiert wirklich, bringt aber nichts
  function popupRabatt() {
    const code = zufall(["FBL67", "GRUEN67", "SALZ4LIFE", "JNGDIFF", "WARDS4FREE", "BARON67", "FF15", "VIERTERSCHUSS"]);
    const f = rahmen("orange", "Rabattcode", 10, "Rabatt verpasst. Es gab ihn eh nicht.");
    f.appendChild(el("span", "ab-label", "Anzeige"));
    f.appendChild(el("h4", "", "Rabattcode: " + code));
    f.appendChild(el("p", "", "67 % auf alles, was es nicht gibt. Gilt nicht im Champ Select, nicht bei Riot und nicht freitags."));
    f.appendChild(knopf("ab-gross-btn orange", "Code kopieren", function (ev) {
      try { if (navigator.clipboard) navigator.clipboard.writeText(code).catch(function () {}); } catch (e) { /* egal */ }
      antwortGeben(f, 5, "„" + code + "“ kopiert. Wofür? Niemand weiß es.", ev);
    }));
    return f;
  }

  // „Ton läuft im Hintergrund“ – es läuft natürlich nichts
  function popupTon() {
    const f = rahmen("rot-anzeige", "Ton läuft im Hintergrund", 0, "Ignoriert. Die „Musik“ läuft weiter. (Tut sie nicht.)");
    f.appendChild(el("span", "ab-label", "Anzeige"));
    const h = el("h4", "", "Ton läuft im Hintergrund ");
    h.appendChild(el("span", "ab-lautsprecher", "🔊"));
    f.appendChild(h);
    f.appendChild(el("p", "", zufall(["Diese Anzeige spielt gerade leise Musik. Ausmachen?", "Im Hintergrund läuft „Baron-Steal-Remix (Lofi)“. Ausmachen?", "Hier läuft gerade ein Coach, der „Wards!“ ruft. Ausmachen?"])));
    f.appendChild(knopf("ab-gross-btn rot", "🔇 Ton aus", function (ev) { antwortGeben(f, 20, "Es lief gar nichts. Aber gut reagiert.", ev); }));
    return f;
  }

  function popupBewerbung(d) {
    const f = rahmen("bewerbung", "Neue Bewerbung", 0, "Ungelesen gelöscht. Die Katze ist enttäuscht.");
    f.appendChild(el("span", "ab-label", "📄 Neue Bewerbung"));
    const kopf = el("div", "ab-bew-kopf");
    kopf.appendChild(el("span", "ab-bew-avatar", d.name.charAt(0).toUpperCase()));
    const infos = el("div");
    infos.appendChild(el("strong", "", d.name));
    infos.appendChild(el("div", "ab-bew-info", d.rolle + " · " + d.rang + " · Main: " + d.main));
    kopf.appendChild(infos);
    f.appendChild(kopf);
    f.appendChild(el("p", "ab-bew-text", "„" + d.text + "“"));
    f.appendChild(knopfLeiste(f, d.knoepfe));
    return f;
  }

  function popupDm(d) {
    const f = rahmen("dm", d.name, 60, "Ignoriert. Auch eine Lösung.");
    const kopf = el("div", "ab-dm-kopf");
    kopf.appendChild(el("span", "ab-dm-avatar", d.name.charAt(0).toUpperCase()));
    const infos = el("div");
    infos.appendChild(el("strong", "", d.name));
    infos.appendChild(el("div", "ab-dm-info", "möchte dir schreiben"));
    kopf.appendChild(infos);
    f.appendChild(kopf);
    const tippt = el("div", "ab-dm-tippt"); tippt.appendChild(el("span")); tippt.appendChild(el("span")); tippt.appendChild(el("span"));
    f.appendChild(tippt);
    const text = el("div", "ab-dm-text", d.text); text.hidden = true;
    f.appendChild(text);
    const leiste = knopfLeiste(f, [{ t: d.gut, aura: 120, antwort: d.gutText }, { t: d.schlecht, aura: -150, antwort: d.schlechtText, haupt: true }]);
    leiste.classList.add("rechts");
    leiste.hidden = true;
    f.appendChild(leiste);
    setTimeout(function () { tippt.remove(); text.hidden = false; leiste.hidden = false; }, ruhig ? 0 : 1400);
    return f;
  }

  function popupExe(d) {
    const f = rahmen("exe", d.titel, 0, "Programm beendet. Problem gelöst?");
    const leiste = el("div", "ab-exe-titel");
    const punkte = el("span", "ab-ampel"); punkte.appendChild(el("i")); punkte.appendChild(el("i")); punkte.appendChild(el("i"));
    leiste.appendChild(punkte);
    leiste.appendChild(el("span", "", d.titel));
    f.appendChild(leiste);
    f.appendChild(el("p", "", d.text));
    const antworten = ["Du wartest. Natürlich.", "Du wartest weiter. Respekt.", "Warten ist auch eine Strategie."];
    const knoepfe = knopfLeiste(f, [{ t: "Warten", aura: 10, antwort: zufall(antworten) }, { t: "Warten", aura: 10, antwort: zufall(antworten), haupt: true }]);
    knoepfe.classList.add("rechts");
    f.appendChild(knoepfe);
    return f;
  }

  function popupMeme(m) {
    const f = rahmen("meme", m[0] + " " + m[1], 0, "Meme ignoriert. Kalt.");
    const bild = el("div", "ab-meme farbe-" + m[2]);
    bild.appendChild(el("span", "oben", m[0]));
    bild.appendChild(el("span", "unten", m[1]));
    f.appendChild(bild);
    f.appendChild(knopfLeiste(f, [
      { t: "😂 Lustig", aura: 25, antwort: zufall(["Humor erkannt.", "Du hast Geschmack.", "Meme-Aura +"]) },
      { t: "😐", aura: -10, antwort: zufall(["Tough crowd.", "Nicht mal ein Schmunzeln?", "Kein Humor erkannt."]) },
      { t: "In die Gruppe schicken", aura: 40, antwort: "Lysoqa hat reagiert: 💀" }
    ]));
    return f;
  }

  // Gemischter Stapel: Jedes Pop-up kommt einmal dran, bevor sich etwas wiederholt.
  // Außerdem nie zweimal dieselbe Art direkt hintereinander.
  let stapel = [], letzteArt = "";
  function neuerStapel() {
    const s = [];
    POPUPS.forEach(function (d) { s.push({ art: "klassisch", bau: function () { return popupKlassisch(d); } }); });
    BEWERBUNGEN.forEach(function (d) { s.push({ art: "bewerbung", bau: function () { return popupBewerbung(d); } }); });
    DMS.forEach(function (d) { s.push({ art: "dm", bau: function () { return popupDm(d); } }); });
    EXES.forEach(function (d) { s.push({ art: "exe", bau: function () { return popupExe(d); } }); });
    MEMES.forEach(function (d) { s.push({ art: "meme", bau: function () { return popupMeme(d); } }); });
    for (let i = 0; i < 3; i++) s.push({ art: "spiel", bau: popupSpiel });
    s.push({ art: "warenkorb", bau: popupWarenkorb }, { art: "download", bau: popupDownload },
           { art: "rabatt", bau: popupRabatt }, { art: "ton", bau: popupTon });
    for (let i = s.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = s[i]; s[i] = s[j]; s[j] = t; }
    return s;
  }
  function naechstesPopup() {
    if (!stapel.length) stapel = neuerStapel();
    let i = stapel.findIndex(function (e) { return e.art !== letzteArt; });
    if (i === -1) i = 0;
    const e = stapel.splice(i, 1)[0];
    letzteArt = e.art;
    return e.bau();
  }

  let nachrichtenStapel = [];
  function naechsteNachricht() {
    if (!nachrichtenStapel.length) nachrichtenStapel = NACHRICHTEN.slice().sort(function () { return Math.random() - 0.5; });
    return nachrichtenStapel.pop();
  }

  function zeigePopup(vorgabe) {
    if (!an || !popupEbene) return;
    const max = window.innerWidth < 700 ? 1 : 3;
    if (popupEbene.children.length >= max) return;
    let f;
    f = vorgabe ? popupKlassisch(vorgabe) : naechstesPopup();
    popupEbene.appendChild(f);
    platziere(f);
  }

  function planePopup() {
    timer.push(setTimeout(function () {
      if (an && !document.hidden) zeigePopup();
      if (an) planePopup();
    }, 7000 + Math.random() * 8000));
  }

  // =================================================================
  //  NACHRICHTEN (oben rechts)
  // =================================================================
  function zeigeNachricht() {
    if (!an || !nachrichtEbene || document.hidden) return;
    const n = naechsteNachricht();
    const k = el("button", "ab-nachricht"); k.type = "button";
    k.appendChild(el("span", "ab-n-icon", "💬"));
    const inhalt = el("span", "ab-n-inhalt");
    const zeile = el("span", "ab-n-zeile");
    zeile.appendChild(el("strong", "", n[0]));
    zeile.appendChild(el("span", "ab-n-zeit", "jetzt"));
    inhalt.appendChild(zeile);
    inhalt.appendChild(el("span", "ab-n-text", n[1]));
    k.appendChild(inhalt);
    k.addEventListener("click", function (ev) {
      const p = klickPunkt(ev, k);
      auraAendern(10);
      blase(p.x, p.y, 10, zufall(["Gelesen ✔✔", "Mit 👍 reagiert", "„ok“ geantwortet", "Auf gelesen gelassen"]));
      k.remove();
    });
    nachrichtEbene.appendChild(k);
    while (nachrichtEbene.children.length > 3) nachrichtEbene.removeChild(nachrichtEbene.firstChild);
    setTimeout(function () { k.classList.add("weg"); setTimeout(function () { k.remove(); }, 400); }, 7000);
  }

  function planeNachricht() {
    timer.push(setTimeout(function () { zeigeNachricht(); if (an) planeNachricht(); }, 11000 + Math.random() * 12000));
  }

  // =================================================================
  //  FLIEGER & DURCHS BILD LAUFENDE SACHEN
  // =================================================================
  const FLUGZEUG_SVG =
    '<svg viewBox="0 0 140 60" width="140" height="60" aria-hidden="true">' +
    '<polygon points="22,22 8,6 30,6 44,24" fill="#8b98a8"/>' +
    '<polygon points="60,30 78,2 92,2 86,30" fill="#9aa7b6"/>' +
    '<polygon points="60,32 78,58 92,58 86,32" fill="#7d8a99"/>' +
    '<ellipse cx="72" cy="31" rx="60" ry="12" fill="#4f8a3c" stroke="#2c4d22" stroke-width="2"/>' +
    '<ellipse cx="102" cy="25" rx="10" ry="5" fill="#bfe3ff" stroke="#2c4d22" stroke-width="1.5"/>' +
    '<circle cx="124" cy="29" r="2.5" fill="#111"/>' +
    '<path d="M112,36 q8,6 18,-1" stroke="#fff" stroke-width="3" fill="none"/>' +
    '</svg>';

  function fliegen() {
    if (!an || !wurzel || document.hidden || ruhig) return;
    const w = Math.random();
    let f;
    if (w < 0.6) {
      f = el("button", "ab-flieger"); f.type = "button";
      f.appendChild(el("span", "ab-banner", zufall(BANNER)));
      f.appendChild(el("span", "ab-seil"));
      const flugzeug = el("span", "ab-flugzeug"); flugzeug.innerHTML = FLUGZEUG_SVG;   // fester SVG-Text, keine Nutzereingabe
      f.appendChild(flugzeug);
      f.style.top = Math.round(50 + Math.random() * (window.innerHeight * 0.5)) + "px";
      f.addEventListener("click", function (ev) {
        if (f.dataset.weg) return; f.dataset.weg = "1";
        auraAendern(40); blase(ev.clientX, ev.clientY, 40, "Banner gelesen. Botschaft angekommen.");
      });
    } else if (w < 0.85) {
      f = el("button", "ab-renn-katze"); f.type = "button"; f.setAttribute("aria-label", "Katze");
      f.addEventListener("click", function (ev) {
        if (f.dataset.weg) return; f.dataset.weg = "1";
        auraAendern(67); blase(ev.clientX, ev.clientY, 67, "Katze gefangen! 🐈‍⬛");
      });
    } else {
      f = el("button", "ab-krabbe", "🦀"); f.type = "button"; f.setAttribute("aria-label", "Scuttle Crab");
      f.style.bottom = Math.round(10 + Math.random() * 120) + "px";
      f.addEventListener("click", function (ev) {
        if (f.dataset.weg) return; f.dataset.weg = "1";
        auraAendern(80); blase(ev.clientX, ev.clientY, 80, "Scuttle gesichert. Vision-Bonus!");
        f.textContent = "💨";
      });
    }
    wurzel.appendChild(f);
    f.addEventListener("animationend", function (e) { if (e.target === f) f.remove(); });
  }

  function planeFlieger() {
    timer.push(setTimeout(function () { fliegen(); if (an) planeFlieger(); }, 16000 + Math.random() * 18000));
  }

  // =================================================================
  //  AURA-DROPS – kleine Belohnung, wer schnell klickt
  // =================================================================
  function auraDrop() {
    if (!an || !wurzel || document.hidden) return;
    const menge = zufall([5, 5, 10, 10, 15, 20, 25, 67]);
    const d = el("button", "ab-drop"); d.type = "button";
    d.appendChild(el("span", "ab-drop-icon", "✦"));
    const t = el("span", "ab-drop-text");
    t.appendChild(el("strong", "", "+" + menge + " Aura"));
    t.appendChild(el("small", "", zufall(["schnell!", "fang mich!", "nur kurz!", "gratis!"])));
    d.appendChild(t);
    d.style.left = Math.round(20 + Math.random() * Math.max(10, window.innerWidth - 220)) + "px";
    d.style.top = Math.round(60 + Math.random() * Math.max(10, window.innerHeight - 160)) + "px";
    d.addEventListener("click", function (ev) {
      if (d.dataset.weg) return; d.dataset.weg = "1";
      blase(ev.clientX, ev.clientY, auraAendern(menge), zufall(["Gefangen!", "Schnell wie Flash.", "Reflexe: Challenger."]));
      d.remove();
    });
    wurzel.appendChild(d);
    setTimeout(function () { if (d.isConnected) { d.classList.add("weg"); setTimeout(function () { d.remove(); }, 300); } }, 3500);
  }

  function planeDrop() {
    timer.push(setTimeout(function () { auraDrop(); if (an) planeDrop(); }, 15000 + Math.random() * 25000));
  }

  // =================================================================
  //  „JNG DIFF“ – hüpft wie das DVD-Logo
  // =================================================================
  function starteDvd() {
    const d = knopf("ab-dvd", "JNG DIFF", null);
    d.setAttribute("aria-label", "JNG DIFF – klick für Aura");
    wurzel.appendChild(d);
    const farben = ["#ff4fd8", "#4fd8ff", "#ffd84d", "#34d399", "#ff6b4f", "#a78bfa"];
    let farbe = 0;
    let x = Math.random() * Math.max(10, window.innerWidth - 200), y = 80 + Math.random() * Math.max(10, window.innerHeight - 200);
    let vx = 1.4, vy = 1.1, letzte = null, gesperrt = false;
    d.style.color = farben[0];
    d.addEventListener("click", function (ev) {
      if (gesperrt) { blase(ev.clientX, ev.clientY, 0, "Gap schon gefunden. Warte kurz."); return; }
      gesperrt = true; setTimeout(function () { gesperrt = false; }, 15000);
      auraAendern(67); blase(ev.clientX, ev.clientY, 67, "Gap gefunden!");
      d.textContent = zufall(DIFFS);
    });
    function schritt(zeit) {
      if (!an) return;
      const dt = letzte === null ? 1 : Math.min(3, (zeit - letzte) / 16.7);
      letzte = zeit;
      const b = d.offsetWidth, h = d.offsetHeight;
      x += vx * dt; y += vy * dt;
      let stoss = false;
      if (x <= 0) { x = 0; vx = Math.abs(vx); stoss = true; }
      if (x + b >= window.innerWidth) { x = window.innerWidth - b; vx = -Math.abs(vx); stoss = true; }
      if (y <= 34) { y = 34; vy = Math.abs(vy); stoss = true; }
      if (y + h >= window.innerHeight) { y = window.innerHeight - h; vy = -Math.abs(vy); stoss = true; }
      if (stoss) { farbe = (farbe + 1) % farben.length; d.style.color = farben[farbe]; }
      d.style.transform = "translate(" + Math.round(x) + "px," + Math.round(y) + "px)";
      dvdFrame = requestAnimationFrame(schritt);
    }
    if (ruhig) { d.style.transform = "translate(" + Math.round(x) + "px," + Math.round(y) + "px)"; return; }
    dvdFrame = requestAnimationFrame(schritt);
  }

  // =================================================================
  //  ZEIT IM MODUS
  // =================================================================
  function zeitTick() {
    if (document.hidden) return;
    zeitHeute += 1;
    if (zeitHeute % 10 === 0) schreib("fbl-ablenkung-zeit", heute() + "|" + zeitHeute);
    zeigeStats();
    if (zeitHeute >= 240 && !zeitlimitGezeigt) {
      zeitlimitGezeigt = true;
      zeigePopup({ art: "system", titel: "⌛ Zeitlimit erreicht",
        text: "Du hast heute schon " + Math.floor(zeitHeute / 60) + " min im Ablenkungsmodus verbracht. Dein Limit lag bei 4 Minuten.",
        knoepfe: [{ t: "OK, zurück an die Arbeit", aura: 100, antwort: "Disziplin! Aura für dich." },
                  { t: "Noch eine Minute", aura: 0, antwort: "Klar. „Eine Minute.“" },
                  { t: "Limit ignorieren", aura: -67, antwort: "Brainrot-Pegel steigt." }] });
    }
  }

  function zaehleTage() {
    const gestern = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    const s = (lies("fbl-ablenkung-tage") || "").split("|");
    if (s[0] === heute()) tageAmStueck = parseInt(s[1], 10) || 1;
    else if (s[0] === gestern) tageAmStueck = (parseInt(s[1], 10) || 0) + 1;
    else tageAmStueck = 1;
    schreib("fbl-ablenkung-tage", heute() + "|" + tageAmStueck);
  }

  // =================================================================
  //  CASINO
  // =================================================================
  function muenzRegen(box) {
    if (ruhig) return;
    for (let i = 0; i < 26; i++) {
      const m = el("span", "ab-muenzflug", zufall(["🪙", "✦", "🪙", "💎"]));
      const winkel = Math.random() * Math.PI * 2, weite = 120 + Math.random() * 220;
      m.style.setProperty("--dx", Math.round(Math.cos(winkel) * weite) + "px");
      m.style.setProperty("--dy", Math.round(Math.sin(winkel) * weite - 80) + "px");
      m.style.animationDelay = (Math.random() * 0.15) + "s";
      box.appendChild(m);
      setTimeout(function () { m.remove(); }, 1400);
    }
  }

  function oeffneCasino() {
    if (document.getElementById("ab-casino")) return;
    let ausstehend = 0;          // Gewinn, der noch auf „Nehmen“ oder „Rad“ wartet
    const hinter = el("div", "ab-casino-hinter"); hinter.id = "ab-casino";
    const box = el("div", "ab-casino" + (profil.skin ? " " + profil.skin.replace("_", "-") : ""));
    box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Casino");

    function schliessen() {
      if (ausstehend) { auraAendern(ausstehend); ausstehend = 0; }
      hinter.remove();
    }
    const zu = knopf("ab-x", "×", schliessen); zu.setAttribute("aria-label", "Casino schließen");
    box.appendChild(zu);
    box.appendChild(el("h3", "ab-casino-titel", "🎰 Fallen Slots"));
    const stand = el("p", "ab-casino-info");
    stand.appendChild(document.createTextNode("Deine Aura: "));
    const standWert = el("strong", "", aura === null ? "…" : zahl(aura)); standWert.id = "ab-casino-stand";
    stand.appendChild(standWert);
    box.appendChild(stand);

    // Lichterkette
    const lichter = el("div", "ab-lichter");
    for (let i = 0; i < 18; i++) lichter.appendChild(el("i"));
    box.appendChild(lichter);

    // Walzen
    const walzen = el("div", "ab-walzen");
    const baender = [0, 1, 2].map(function () {
      const w = el("div", "ab-walze"); const band = el("div", "ab-band");
      band.appendChild(el("div", "ab-symbol", zufall(SYMBOLE)));
      w.appendChild(band); walzen.appendChild(w); return band;
    });
    box.appendChild(walzen);

    // Glücksrad (erst nach einem Gewinn sichtbar)
    const radBox = el("div", "ab-rad-box"); radBox.hidden = true;
    const rad = el("div", "ab-rad");
    radBox.appendChild(el("div", "ab-rad-zeiger"));
    radBox.appendChild(rad);
    box.appendChild(radBox);

    const ergebnis = el("div", "ab-ergebnis");
    const ergText = el("span", "", "Setz deine Aura. Was soll schon passieren?");
    const ergZahl = el("strong", "", "");
    ergebnis.appendChild(ergText); ergebnis.appendChild(ergZahl);
    box.appendChild(ergebnis);

    let einsatz = 67;
    const einsatzLeiste = el("div", "ab-einsaetze");
    EINSAETZE.forEach(function (e) {
      const b = knopf("ab-einsatz" + (e === einsatz ? " aktiv" : "") + (e === "all" ? " allin" : ""), e === "all" ? "All-in" : kurzZahl(e), function () {
        einsatz = e;
        einsatzLeiste.querySelectorAll(".ab-einsatz").forEach(function (x) { x.classList.remove("aktiv"); });
        b.classList.add("aktiv");
      });
      einsatzLeiste.appendChild(b);
    });
    box.appendChild(einsatzLeiste);

    const drehen = knopf("ab-drehen", "Drehen", null);
    box.appendChild(drehen);
    const gewinnLeiste = el("div", "ab-gewinn-leiste");
    const nehmen = knopf("ab-drehen", "Nehmen", null);
    const radKnopf = knopf("ab-rad-knopf", "🎡 Drehen – alles oder nichts", null);
    gewinnLeiste.appendChild(nehmen); gewinnLeiste.appendChild(radKnopf);
    box.appendChild(gewinnLeiste);
    const weiter = knopf("ab-drehen", "Weiter", null);
    box.appendChild(weiter);
    box.appendChild(el("p", "ab-casino-regeln", "2 gleiche = ×1,5 · 3 gleiche = ×10 · 3× 👑 = ×25 · Nach jedem Gewinn: Nehmen oder Glücksrad. Nur Spaß-Punkte."));

    function modus(m) {   // "spielen" | "gewinn" | "rad"
      walzen.hidden = m === "rad";
      lichter.hidden = m === "rad";
      radBox.hidden = m !== "rad";
      einsatzLeiste.hidden = m !== "spielen";
      drehen.hidden = m !== "spielen";
      gewinnLeiste.hidden = m !== "gewinn";
      weiter.hidden = true;
    }

    function zeigeErgebnis(text, netto, gross) {
      ergText.textContent = text;
      ergZahl.textContent = netto === null ? "" : (netto >= 0 ? "+" : "−") + zahl(Math.abs(netto)) + " Aura";
      ergebnis.className = "ab-ergebnis" + (netto === null ? "" : netto >= 0 ? " gut" : " schlecht");
      if (gross && !ruhig) { void ergebnis.offsetWidth; ergebnis.classList.add("knall"); }
    }

    function walzeDrehen(band, ziel, dauer) {
      return new Promise(function (fertig) {
        if (ruhig) { band.textContent = ""; band.appendChild(el("div", "ab-symbol", ziel)); fertig(); return; }
        const anzahl = 18;
        const start = band.dataset.letztes || band.textContent || zufall(SYMBOLE);
        band.textContent = "";
        band.appendChild(el("div", "ab-symbol", start));
        for (let i = 0; i < anzahl; i++) band.appendChild(el("div", "ab-symbol", zufall(SYMBOLE)));
        band.appendChild(el("div", "ab-symbol", ziel));
        band.style.transition = "none";
        band.style.transform = "translateY(0)";
        void band.offsetHeight;
        const hoehe = band.firstChild.offsetHeight;
        band.style.transition = "transform " + dauer + "ms cubic-bezier(.12,.65,.22,1.06)";
        band.style.transform = "translateY(-" + ((anzahl + 1) * hoehe) + "px)";
        setTimeout(function () {
          band.style.transition = "none"; band.style.transform = "translateY(0)";
          band.textContent = ""; band.appendChild(el("div", "ab-symbol", ziel));
          band.dataset.letztes = ziel;
          fertig();
        }, dauer + 30);
      });
    }

    drehen.addEventListener("click", function () {
      if (aura === null) return;
      const betrag = einsatz === "all" ? aura : einsatz;
      if (betrag <= 0 || betrag > aura) {
        zeigeErgebnis(aura <= 0 ? "Pleite. Klick ein paar Pop-ups richtig weg und komm wieder." : "So viel Aura hast du nicht.", null);
        return;
      }
      auraAendern(-betrag);
      drehen.disabled = true;
      box.classList.add("laeuft");
      zeigeErgebnis("Dreht …", null);
      const end = [zufall(SYMBOLE), zufall(SYMBOLE), zufall(SYMBOLE)];
      Promise.all(baender.map(function (b, i) { return walzeDrehen(b, end[i], 1100 + i * 450); })).then(function () {
        drehen.disabled = false;
        box.classList.remove("laeuft");
        let gewinn = 0, text;
        if (end[0] === end[1] && end[1] === end[2]) {
          gewinn = betrag * (end[0] === "👑" ? 25 : 10);
          text = end[0] === "👑" ? "PENTAKILL! 👑" : "TRIPLE KILL!";
        } else if (end[0] === end[1] || end[1] === end[2] || end[0] === end[2]) {
          gewinn = Math.floor(betrag * 1.5);
          text = "Double Kill!";
        } else {
          zeigeErgebnis(zufall(VERLOREN), -betrag);
          if (!ruhig) { box.classList.remove("wackeln"); void box.offsetWidth; box.classList.add("wackeln"); }
          return;
        }
        ausstehend = gewinn;
        zeigeErgebnis(text + " Gewonnen:", gewinn, true);
        nehmen.textContent = "Nehmen +" + zahl(gewinn);
        muenzRegen(box);
        modus("gewinn");
      });
    });

    nehmen.addEventListener("click", function () {
      const betrag = ausstehend;
      auraAendern(betrag);
      ausstehend = 0;
      modus("spielen");
      zeigeErgebnis("Eingesackt. Kluge Entscheidung.", betrag);
    });

    radKnopf.addEventListener("click", function () {
      const basis = ausstehend;
      modus("rad");
      const stueck = 360 / RAD.length;
      rad.textContent = "";
      rad.style.background = "conic-gradient(" + RAD.map(function (m, i) {
        return RAD_FARBE[m] + " " + (i * stueck) + "deg " + ((i + 1) * stueck) + "deg";
      }).join(", ") + ")";
      RAD.forEach(function (m, i) {
        const l = el("span", "ab-rad-label" + (m === 0 ? " tot" : ""), m === 0 ? "💀" : kurzZahl(Math.floor(basis * m)));
        l.style.transform = "translate(-50%, -50%) rotate(" + (i * stueck + stueck / 2) + "deg) translateY(-112px) rotate(-90deg)";
        rad.appendChild(l);
      });
      rad.style.transition = "none"; rad.style.transform = "rotate(0deg)"; void rad.offsetHeight;
      zeigeErgebnis("Das Rad dreht sich …", null);
      const feld = Math.floor(Math.random() * RAD.length);
      const zielWinkel = 360 * 6 + (360 - (feld * stueck + stueck / 2)) + (Math.random() * 12 - 6);
      rad.style.transition = ruhig ? "none" : "transform 4.6s cubic-bezier(.12,.8,.2,1)";
      rad.style.transform = "rotate(" + zielWinkel + "deg)";
      setTimeout(function () {
        const mult = RAD[feld];
        const auszahlung = Math.floor(basis * mult);
        ausstehend = 0;
        if (auszahlung) auraAendern(auszahlung);
        if (mult === 0) zeigeErgebnis("💀 Alles weg. Das Rad hat Hunger.", -basis);
        else { zeigeErgebnis("×" + mult.toLocaleString("de-DE") + "! Das Rad meint es " + (mult >= 2 ? "gut." : "okay."), auszahlung, mult >= 2); if (mult >= 2) muenzRegen(box); }
        weiter.hidden = false;
      }, ruhig ? 50 : 4750);
    });

    weiter.addEventListener("click", function () { modus("spielen"); zeigeErgebnis("Nochmal? Was soll schon passieren.", null); });

    hinter.addEventListener("click", function (e) { if (e.target === hinter) schliessen(); });
    hinter.appendChild(box);
    wurzel.appendChild(hinter);
    hinter.schliessen = schliessen;
    modus("spielen");
    drehen.focus();
  }

  // =================================================================
  //  AURA-SHOP
  // =================================================================
  function seltenJetzt() {
    const woche = Math.floor(Date.now() / 604800000);
    return [SHOP_SELTEN[(woche * 2) % 6], SHOP_SELTEN[(woche * 2 + 1) % 6]];
  }
  function tageBisWechsel() {
    const woche = Math.floor(Date.now() / 604800000);
    return Math.max(1, Math.ceil(((woche + 1) * 604800000 - Date.now()) / 86400000));
  }

  function oeffneShop() {
    if (document.getElementById("ab-shop")) return;
    const hinter = el("div", "ab-casino-hinter"); hinter.id = "ab-shop";
    const box = el("div", "ab-shop");
    box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Aura-Shop");
    function schliessen() { hinter.remove(); }
    hinter.schliessen = schliessen;
    const zu = knopf("ab-x", "×", schliessen); zu.setAttribute("aria-label", "Shop schließen");
    box.appendChild(zu);
    const kopf = el("div", "ab-shop-kopf");
    kopf.appendChild(el("h3", "", "🛍 Aura-Shop"));
    const stand = el("span", "ab-shop-stand");
    stand.appendChild(el("span", "", "✦ "));
    const standWert = el("strong", "", aura === null ? "…" : zahl(aura)); auraAnzeigen.push(standWert);
    stand.appendChild(standWert);
    kopf.appendChild(stand);
    box.appendChild(kopf);
    box.appendChild(el("p", "ab-shop-info", "Rahmen für dein Profilbild (siehst du rechts und in der Rangliste) und Skins fürs Casino. Gekauft ist gekauft – auch seltene Rahmen bleiben dir."));
    const meldung = el("p", "ab-shop-meldung", "");
    box.appendChild(meldung);
    const inhalt = el("div");
    box.appendChild(inhalt);

    function karte(item, art) {
      const k = el("div", "ab-shop-karte" + (art === "selten" ? " selten" : ""));
      if (art === "skin") {
        const vorschau = el("div", "ab-skin-vorschau " + item.id.replace("_", "-"));
        vorschau.appendChild(el("span", "", "🐈‍⬛")); vorschau.appendChild(el("span", "", "👑")); vorschau.appendChild(el("span", "", "🧂"));
        k.appendChild(vorschau);
      } else {
        k.appendChild(avatar(eigenesBild(), item.id, "shop"));
      }
      const titel = el("div", "ab-shop-name", item.name);
      if (art === "selten") titel.appendChild(el("span", "ab-selten", "Selten"));
      k.appendChild(titel);
      k.appendChild(el("p", "", item.text));
      k.appendChild(el("div", "ab-shop-preis", "✦ " + zahl(item.preis)));

      const hat = profil.gekauft.indexOf(item.id) !== -1;
      const aktiv = art === "skin" ? profil.skin === item.id : profil.rahmen === item.id;
      let b;
      if (!profil.ok) {
        b = knopf("ab-shop-btn", "Update 6 fehlt", null); b.disabled = true;
      } else if (hat && aktiv) {
        b = knopf("ab-shop-btn aktiv", "✓ Ausgerüstet (ablegen)", function () { ausruesten(art === "skin" ? "skin_standard" : "kein"); });
      } else if (hat) {
        b = knopf("ab-shop-btn", "Ausrüsten", function () { ausruesten(item.id); });
      } else if ((aura || 0) < item.preis) {
        b = knopf("ab-shop-btn", "Fehlen " + zahl(item.preis - (aura || 0)), null); b.disabled = true;
      } else {
        b = knopf("ab-shop-btn kaufen", "Kaufen", function () {
          if (b.dataset.sicher !== "ja") {
            b.dataset.sicher = "ja"; b.textContent = "Wirklich? −" + zahl(item.preis);
            setTimeout(function () { if (b.isConnected) { b.dataset.sicher = ""; b.textContent = "Kaufen"; } }, 3000);
            return;
          }
          kaufen(item);
        });
      }
      k.appendChild(b);
      return k;
    }

    function zeichnen() {
      inhalt.textContent = "";
      const s1 = el("div", "ab-shop-abschnitt");
      s1.appendChild(el("h4", "", "Selten, nur diese Woche"));
      s1.appendChild(el("span", "ab-shop-uhr", "⏱ wechselt in " + tageBisWechsel() + (tageBisWechsel() === 1 ? " Tag" : " Tagen")));
      inhalt.appendChild(s1);
      const r1 = el("div", "ab-shop-raster");
      seltenJetzt().forEach(function (i) { r1.appendChild(karte(i, "selten")); });
      inhalt.appendChild(r1);
      const s2 = el("div", "ab-shop-abschnitt"); s2.appendChild(el("h4", "", "Rahmen – immer im Shop")); inhalt.appendChild(s2);
      const r2 = el("div", "ab-shop-raster");
      SHOP_RAHMEN.forEach(function (i) { r2.appendChild(karte(i, "rahmen")); });
      inhalt.appendChild(r2);
      // gekaufte seltene Rahmen aus anderen Wochen bleiben sichtbar
      const alteSeltene = SHOP_SELTEN.filter(function (i) { return profil.gekauft.indexOf(i.id) !== -1 && seltenJetzt().indexOf(i) === -1; });
      if (alteSeltene.length) {
        const s4 = el("div", "ab-shop-abschnitt"); s4.appendChild(el("h4", "", "Deine seltenen Rahmen")); inhalt.appendChild(s4);
        const r4 = el("div", "ab-shop-raster");
        alteSeltene.forEach(function (i) { r4.appendChild(karte(i, "selten")); });
        inhalt.appendChild(r4);
      }
      const s3 = el("div", "ab-shop-abschnitt"); s3.appendChild(el("h4", "", "Casino-Skins")); inhalt.appendChild(s3);
      const r3 = el("div", "ab-shop-raster");
      SHOP_SKINS.forEach(function (i) { r3.appendChild(karte(i, "skin")); });
      inhalt.appendChild(r3);
    }

    async function kaufen(item) {
      meldung.textContent = "Kaufe …"; meldung.className = "ab-shop-meldung";
      await allesSpeichern();
      const a = await ctx().db.rpc("aura_kaufen", { p_item: item.id });
      if (a.error) {
        const t = (a.error.message || "");
        meldung.textContent = t.indexOf("Zu wenig") !== -1 ? "Zu wenig Aura (Stand wurde neu geladen)." :
          t.indexOf("Schon gekauft") !== -1 ? "Hast du schon." :
          t.indexOf("nicht im Shop") !== -1 ? "Dieser Rahmen ist diese Woche nicht im Shop." : "Kauf hat nicht geklappt. Ist Update 6 in Supabase ausgeführt?";
        meldung.className = "ab-shop-meldung fehler";
        await ladeAura();
        zeichnen();
        return;
      }
      auraSetzen(Number(a.data) + offen);
      profil.gekauft = profil.gekauft.concat([item.id]);
      await ausruesten(item.id, true);
      meldung.textContent = "🎉 " + item.name + " gekauft und ausgerüstet!"; meldung.className = "ab-shop-meldung gut";
      if (!ruhig) muenzRegen(box);
      ladeRangliste();
    }

    async function ausruesten(id, still) {
      const a = await ctx().db.rpc("aura_ausruesten", { p_item: id });
      if (a.error) { meldung.textContent = "Ausrüsten hat nicht geklappt."; meldung.className = "ab-shop-meldung fehler"; return; }
      if (id.indexOf("skin_") === 0) profil.skin = id === "skin_standard" ? null : id;
      else profil.rahmen = id === "kein" ? null : id;
      if (!still) { meldung.textContent = id === "kein" || id === "skin_standard" ? "Abgelegt." : "Ausgerüstet!"; meldung.className = "ab-shop-meldung gut"; }
      zeigeProfil(); zeichnen(); ladeRangliste();
    }

    zeichnen();
    hinter.addEventListener("click", function (e) { if (e.target === hinter) schliessen(); });
    hinter.appendChild(box);
    wurzel.appendChild(hinter);
    zu.focus();
  }

  // =================================================================
  //  AN / AUS
  // =================================================================
  function schalten(neu) {
    an = neu;
    schreib("fbl-ablenkung", an ? "an" : "aus");
    const k = document.getElementById("ab-schalter");
    if (k) { k.classList.toggle("aktiv", an); k.setAttribute("aria-pressed", an ? "true" : "false"); }
    document.body.classList.toggle("ablenkung", an);
    if (an) starten(); else stoppen();
  }

  function starten() {
    if (wurzel) return;
    const gespeichert = (lies("fbl-ablenkung-zeit") || "").split("|");
    zeitHeute = gespeichert[0] === heute() ? (parseInt(gespeichert[1], 10) || 0) : 0;
    zeitlimitGezeigt = zeitHeute >= 240;
    zaehleTage();

    wurzel = el("div", "ab-wurzel");
    if (window.innerWidth < 900) wurzel.classList.add("panel-zu");
    wurzel.appendChild(baueTicker());
    wurzel.appendChild(baueHandy(CLIPS, "links"));
    wurzel.appendChild(baueHandy(CLIPS_RECHTS, "rechts"));
    wurzel.appendChild(bauePanel());
    nachrichtEbene = el("div", "ab-nachrichten");
    wurzel.appendChild(nachrichtEbene);
    popupEbene = el("div", "ab-popups");
    wurzel.appendChild(popupEbene);
    document.body.appendChild(wurzel);
    starteDvd();

    ladeAura().then(ladeRangliste);
    timer.push(setInterval(speichern, 2500));
    timer.push(setInterval(ladeRangliste, 20000));
    timer.push(setInterval(zeitTick, 1000));
    timer.push(setTimeout(function () { zeigePopup(); }, 2500));
    timer.push(setTimeout(zeigeNachricht, 6000));
    timer.push(setTimeout(fliegen, 4000));
    planePopup(); planeNachricht(); planeFlieger(); planeDrop();
  }

  function stoppen() {
    timer.forEach(function (t) { clearInterval(t); clearTimeout(t); });
    timer = [];
    if (dvdFrame) cancelAnimationFrame(dvdFrame);
    dvdFrame = null;
    const casino = document.getElementById("ab-casino");
    if (casino && casino.schliessen) casino.schliessen();
    speichern();
    schreib("fbl-ablenkung-zeit", heute() + "|" + zeitHeute);
    if (wurzel) wurzel.remove();
    wurzel = null; popupEbene = null; nachrichtEbene = null; rangListe = null; statsBox = null; profilBox = null; auraAnzeigen = [];
  }

  document.addEventListener("visibilitychange", function () { if (document.hidden) speichern(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") ["ab-casino", "ab-shop"].forEach(function (id) { const c = document.getElementById(id); if (c && c.schliessen) c.schliessen(); });
  });

  // =================================================================
  //  SCHALTER IN DER TEAM-NAVIGATION
  // =================================================================
  function init() {
    const nav = document.querySelector("#teamnav .container");
    if (!nav || document.getElementById("ab-schalter")) return;
    const k = knopf("ab-schalter", "🌀 Ablenkungsmodus", function () { schalten(!an); });
    k.id = "ab-schalter";
    k.setAttribute("aria-pressed", "false");
    nav.appendChild(k);
    if (lies("fbl-ablenkung") === "an") schalten(true);
  }

  window.ABLENKUNG = { init: init, schalten: schalten, popup: zeigePopup, nachricht: zeigeNachricht, flieger: fliegen, casino: oeffneCasino, shop: oeffneShop, drop: auraDrop,
    extra: function (n) { if (!popupEbene) return; const f = [popupWarenkorb, popupDownload, popupRabatt, popupTon][n](); popupEbene.appendChild(f); platziere(f); },
    spiel: function () { if (popupEbene) { const f = popupSpiel(); popupEbene.appendChild(f); platziere(f); } } };
  init();
})();
