
(function () {
  "use strict";

 

  var DIG_STARTS = [0x0966, 0x09E6, 0x0A66, 0x0AE6, 0x0D66];

  function asciiDigits(s) {
    return s.replace(/[\u0966-\u096F\u09E6-\u09EF\u0A66-\u0A6F\u0AE6-\u0AEF\u0D66-\u0D6F]/g, function (ch) {
      var c = ch.charCodeAt(0);
      for (var i = 0; i < DIG_STARTS.length; i++) {
        if (c >= DIG_STARTS[i] && c <= DIG_STARTS[i] + 9) return String(c - DIG_STARTS[i]);
      }
      return ch;
    });
  }

  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\\/]/g, "\\$&"); }

  function normalize(raw) {
    return asciiDigits(String(raw).toLowerCase()).replace(/(\d),(?=\d)/g, "$1").replace(/\s+/g, " ").trim();
  }

  var MULT = [
    [1e3, ["thousand", "hazar", "hazaar", "हजार", "হাজার", "ആയിരം", "ਹਜ਼ਾਰ", "હજાર"]],
    [1e5, ["lakhs", "lakh", "lac", "लाख", "লাখ", "লক্ষ", "ലക്ഷം", "ਲੱਖ", "લાખ"]],
    [1e7, ["crores", "crore", "करोड़", "करोड", "কোটি", "കോടി", "ਕਰੋੜ", "કરોડ"]]
  ];
  var MULT_WORDS = [];
  MULT.forEach(function (m) { m[1].forEach(function (w) { MULT_WORDS.push(w); }); });
  MULT_WORDS.sort(function (a, b) { return b.length - a.length; });

  var NUM_RE = new RegExp("(\\d+(?:\\.\\d+)?)(?:\\s*(" + MULT_WORDS.map(esc).join("|") + ")(?![a-z]))?", "g");
  var PCT_RE = /^\s*(%|percent|per cent|प्रतिशत|फीसदी|फ़ीसदी|শতাংশ|ശതമാനം|ਪ੍ਰਤੀਸ਼ਤ|ટકા|टक्के|टक्का)/;

  function multiplierOf(word) {
    for (var i = 0; i < MULT.length; i++) if (MULT[i][1].indexOf(word) >= 0) return MULT[i][0];
    return 1;
  }

  
  function numbers(text) {
    var out = [], m;
    NUM_RE.lastIndex = 0;
    while ((m = NUM_RE.exec(text))) {
      var v = parseFloat(m[1]);
      if (m[2]) v *= multiplierOf(m[2]);
      out.push({ v: v, pct: PCT_RE.test(text.slice(NUM_RE.lastIndex)), at: m.index });
    }
    return out;
  }

  var MONTHS = {
    january: 1, jan: 1, february: 2, feb: 2, march: 3, mar: 3, april: 4, apr: 4, may: 5, june: 6, jun: 6,
    july: 7, jul: 7, august: 8, aug: 8, september: 9, sept: 9, sep: 9, october: 10, oct: 10,
    november: 11, nov: 11, december: 12, dec: 12,
    "जनवरी": 1, "फरवरी": 2, "फ़रवरी": 2, "मार्च": 3, "अप्रैल": 4, "मई": 5, "जून": 6, "जुलाई": 7,
    "अगस्त": 8, "सितंबर": 9, "सितम्बर": 9, "अक्टूबर": 10, "नवंबर": 11, "नवम्बर": 11, "दिसंबर": 12, "दिसम्बर": 12
  };
  var MONTH_ALT = Object.keys(MONTHS).sort(function (a, b) { return b.length - a.length; }).map(esc).join("|");
  var RE_DMY_NAME = new RegExp("(\\d{1,2})(?:st|nd|rd|th)?\\s*(?:of\\s+)?(" + MONTH_ALT + ")[\\s,]*(\\d{4})");
  var RE_NAME_DMY = new RegExp("(" + MONTH_ALT + ")\\s*(\\d{1,2})(?:st|nd|rd|th)?[\\s,]*(\\d{4})");

  function validDate(y, m, d) {
    if (y < 1900 || y > 2100 || m < 1 || m > 12 || d < 1 || d > 31) return null;
    var dt = new Date(Date.UTC(y, m - 1, d));
    return (dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d) ? { y: y, m: m, d: d } : null;
  }

  function parseDate(t) {
    var m;
    if ((m = t.match(/(\d{4})-(\d{1,2})-(\d{1,2})/))) return validDate(+m[1], +m[2], +m[3]);
    if ((m = t.match(/(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{4})/))) return validDate(+m[3], +m[2], +m[1]);
    if ((m = t.match(RE_DMY_NAME))) return validDate(+m[3], MONTHS[m[2]], +m[1]);
    if ((m = t.match(RE_NAME_DMY))) return validDate(+m[3], MONTHS[m[1]], +m[2]);
    if ((m = t.match(/(\d{1,2}) (\d{1,2}) (\d{4})/))) return validDate(+m[3], +m[2], +m[1]);
    return null;
  }

  var RE = {
    emi: /\bemi\b|\bloan\b|ईएमआई|इएमआई|ईएमआइ|लोन|ऋण|कर्ज|কিস্তি|ইএমআই|ঋণ|ലോൺ|വായ്പ|ਲੋਨ|ਕਰਜ਼ਾ|ਕਰਜ਼ੇ|લોન|ઇએમઆઇ/,
    bmi: /\bbmi\b|बीएमआई|বিএমআই|ബിഎംഐ|ਬੀਐਮਆਈ|બીએમઆઈ|\bheight\b|\bweight\b|ऊंचाई|ऊँचाई|उंची|उचाइ|वजन|तौल|উচ্চতা|ওজন|ഉയരം|ഭാരം|ਕੱਦ|ਭਾਰ|ઊંચાઈ|વજન/,
    age: /\bage\b|\bborn\b|birth|उम्र|आयु|जन्म|বয়স|জন্ম|പ്രായം|ജനനം|ਉਮਰ|ਜਨਮ|ઉંમર|જન્મ|उमेर|उमिर/,
    disc: /discount|\boff\b|\bsale\b|छूट|डिस्काउंट|सवलत|ছাড়|ছাড|ডিসকাউন্ট|ৰেহাই|ഡിസ്കൗണ്ട്|കിഴിവ്|ਛੋਟ|ડિસ્કાઉન્ટ/,
    sale: /\bsale\b|\bsold\b|\bafter\b|\bfinal\b|बिक्री|विक्रय|বিক্রয়|বিক্ৰী|വിൽപ്പന|ਵਿਕਰੀ|વેચાણ/,
    months: /\bmonths?\b|महीने|महीना|মাস|মাহ|മാസം|ਮਹੀਨ|મહિન|महिन/,
    pounds: /\bpounds?\b|\blbs?\b|पाउंड|পাউন্ড|പൗണ്ട്|ਪੌਂਡ|પાઉન્ડ/,
    heightWord: /\bheight\b|ऊंचाई|ऊँचाई|उंची|उचाइ|উচ্চতা|ഉയരം|ਕੱਦ|ઊંચાઈ/,
    weightWord: /\bweight\b|वजन|तौल|ওজন|ഭാരം|ਭਾਰ|વજન/
  };

  function detectTab(t, active) {
    if (RE.emi.test(t)) return "emi";
    if (RE.bmi.test(t)) return "bmi";
    if (RE.age.test(t)) return "age";
    if (RE.disc.test(t)) return "discount";
    if (parseDate(t)) return "age";   // a bare date means "age"
    return active || null;            // otherwise use the calculator that is open
  }

  function parse(raw, active) {
    var t = normalize(raw);
    var tab = detectTab(t, active);
    if (!tab) return null;

    if (tab === "age") {
      var dob = parseDate(t);
      return dob ? { tab: "age", dob: dob } : null;
    }

    var nums = numbers(t);

    if (tab === "emi") {
      var rateIdx = -1;
      nums.forEach(function (n, i) { if (n.pct && rateIdx < 0) rateIdx = i; });
      var amount, rate, tenure;
      if (rateIdx >= 0) {
        rate = nums[rateIdx].v;
        var rest = nums.filter(function (n, i) { return i !== rateIdx; });
        amount = rest[0] && rest[0].v;
        tenure = rest[1] && rest[1].v;
      } else {
        amount = nums[0] && nums[0].v;
        rate = nums[1] && nums[1].v;
        tenure = nums[2] && nums[2].v;
      }
      if (!(amount > 0) || rate === undefined || !(tenure > 0)) return null;
      return { tab: "emi", amount: amount, rate: rate, tenure: tenure, unit: RE.months.test(t) ? "months" : "years" };
    }

    if (tab === "bmi") {
      if (nums.length < 2) return null;
      var h = nums[0].v, w = nums[1].v;
      var hw = t.search(RE.heightWord), ww = t.search(RE.weightWord);
      if (hw >= 0 && ww >= 0 && ww < hw) { var tmp = h; h = w; w = tmp; }   // "weight 65 height 170"
      var cm;
      if (h < 3) cm = h * 100;                                              // metres
      else if (h <= 9) { var ft = Math.floor(h); cm = (ft * 12 + Math.round((h - ft) * 10)) * 2.54; } // 5.7 = 5 ft 7 in
      else if (h >= 50 && h <= 280) cm = h;
      else return null;
      var kg = RE.pounds.test(t) ? w * 0.45359237 : w;
      if (!(kg >= 2 && kg <= 500)) return null;
      return { tab: "bmi", cm: Math.round(cm * 10) / 10, kg: Math.round(kg * 10) / 10 };
    }

    if (tab === "discount") {
      var p = null;
      nums.forEach(function (n) { if (n.pct && !p) p = n; });
      if (p) {
        var other = nums.filter(function (n) { return n !== p; })[0];
        return other ? { tab: "discount", mode: "price", price: other.v, pct: p.v } : null;
      }
      if (nums.length < 2) return null;
      if (RE.sale.test(t)) {
        return { tab: "discount", mode: "percent", orig: Math.max(nums[0].v, nums[1].v), sale: Math.min(nums[0].v, nums[1].v) };
      }
      var small = Math.min(nums[0].v, nums[1].v), big = Math.max(nums[0].v, nums[1].v);
      return small <= 100 ? { tab: "discount", mode: "price", price: big, pct: small } : null;
    }
    return null;
  }

  window.cxCalcVoice = { parse: parse };

  
  if (typeof document === "undefined" || !document.addEventListener) return;

  function $(id) { return document.getElementById(id); }
  function I18N() {
    return window.ConvertXI18n || { t: function (k) { return k; }, speechCode: function () { return "en-IN"; }, current: function () { return "en"; } };
  }
  function tt(key, fallback) {
    var s = window.cxCalcT ? window.cxCalcT(key) : undefined;
    return s !== undefined ? s : fallback;
  }

  var statusEl, hintEl, btn, rec, listening = false;

  function showStatus(t) {
    if (!statusEl) return;
    statusEl.textContent = t;
    statusEl.style.display = t ? "block" : "none";
  }
  function label() { return "🎤 " + (listening ? I18N().t("listening") : I18N().t("voice")); }

  function setVal(id, v, evt) {
    var el = $(id);
    el.value = String(v);
    el.dispatchEvent(new Event(evt || "input", { bubbles: true }));
  }

  function fill(c) {
    var tabBtn = document.querySelector('.calc-tabs [data-tab="' + c.tab + '"]');
    if (tabBtn) tabBtn.click();

    if (c.tab === "emi") {
      setVal("emiAmount", c.amount);
      setVal("emiRate", c.rate);
      setVal("emiTenureUnit", c.unit, "change");
      setVal("emiTenure", c.tenure);
    } else if (c.tab === "bmi") {
      setVal("bmiUnit", "metric", "change");
      setVal("bmiCm", c.cm);
      setVal("bmiKg", c.kg);
    } else if (c.tab === "age") {
      var pad = function (n) { return String(n).padStart(2, "0"); };
      setVal("ageDob", c.dob.y + "-" + pad(c.dob.m) + "-" + pad(c.dob.d));
    } else if (c.tab === "discount") {
      if (c.mode === "price") {
        setVal("discMode", "price", "change");
        setVal("discPrice", c.price);
        setVal("discPercent", c.pct);
      } else {
        setVal("discMode", "percent", "change");
        setVal("discOrig", c.orig);
        setVal("discSale", c.sale);
      }
    }
  }

  
  function resultSentence(tab) {
    var parts = [];
    document.querySelectorAll("#panel-" + tab + " .calc-stats:not([hidden]) .calc-stat").forEach(function (box) {
      if (box.closest("[hidden]")) return;
      var l = box.querySelector("span"), v = box.querySelector("strong");
      if (l && v && v.textContent.trim() && v.textContent.trim() !== "-") parts.push(l.textContent.trim() + ": " + v.textContent.trim());
    });
    return parts.join(". ");
  }

  function speak(text) {
    var box = $("voiceReadAloudCalc");
    if (!box || !box.checked || !text || !("speechSynthesis" in window)) return;
    var lang = I18N().speechCode();
    var spoken = lang.indexOf("en") === 0 ? text.replace(/₹/g, "rupees ") : text;
    var u = new SpeechSynthesisUtterance(spoken);
    u.lang = lang;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  }

  function activeTab() {
    var b = document.querySelector(".calc-tabs .tab.active");
    return b ? b.getAttribute("data-tab") : "emi";
  }

  function handle(transcripts) {
    var cmd = null;
    for (var i = 0; i < transcripts.length && !cmd; i++) cmd = parse(transcripts[i], activeTab());
    showStatus("“" + transcripts[0] + "”");
    if (!cmd) { showStatus("“" + transcripts[0] + "”  —  " + tt("voice_fail", "I could not understand that. Try: “EMI 500000 8.5 5”.")); return; }
    fill(cmd);
    setTimeout(function () {
      var sentence = resultSentence(cmd.tab);
      showStatus("✔ " + sentence);
      speak(sentence);
    }, 120);
  }

  function build() {
    var wrap = document.createElement("div");
    wrap.style.cssText = "position:fixed;right:16px;bottom:16px;z-index:50;display:flex;flex-direction:column;align-items:flex-end;gap:8px;max-width:min(92vw,340px);";

    statusEl = document.createElement("div");
    statusEl.setAttribute("aria-live", "polite");
    statusEl.style.cssText = "background:#111827;color:#fff;padding:8px 12px;border-radius:10px;font-size:14px;display:none;";

    hintEl = document.createElement("div");
    hintEl.style.cssText = "background:var(--surface);color:var(--muted);border:1px solid var(--border);border-radius:10px;padding:6px 10px;font-size:12px;";
    hintEl.textContent = "EMI 500000 8.5 5  ·  BMI 170 65  ·  age 15 8 1990  ·  discount 25 on 2000";

    var row = document.createElement("label");
    row.style.cssText = "background:var(--surface);color:var(--text);border:1px solid var(--border);border-radius:10px;padding:6px 10px;font-size:13px;display:flex;gap:6px;align-items:center;";
    var cb = document.createElement("input");
    cb.type = "checkbox";
    cb.id = "voiceReadAloudCalc";
    cb.checked = true;
    cb.style.width = "auto";
    var cbText = document.createElement("span");
    cbText.id = "voiceReadAloudCalcText";
    cbText.textContent = "🔊 " + tt("read_aloud", "Read result aloud");
    row.appendChild(cb);
    row.appendChild(cbText);

    btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-primary";
    btn.style.cssText = "margin:0;border-radius:999px;";
    btn.textContent = label();
    btn.addEventListener("click", toggle);

    [statusEl, hintEl, row, btn].forEach(function (n) { wrap.appendChild(n); });
    document.body.appendChild(wrap);
  }

  function toggle() {
    if (listening) { rec.stop(); return; }
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { showStatus("Voice input is not supported in this browser. Use Chrome or Edge."); return; }
    rec = new SR();
    rec.lang = I18N().speechCode();
    rec.interimResults = false;
    rec.maxAlternatives = 3;
    rec.onstart = function () { listening = true; btn.classList.add("listening"); btn.textContent = label(); showStatus(""); };
    rec.onend = function () { listening = false; btn.classList.remove("listening"); btn.textContent = label(); };
    rec.onerror = function (e) {
      showStatus("Mic error: " + e.error + (e.error === "not-allowed" ? " (allow microphone access, and use http://localhost or https)" : ""));
    };
    rec.onresult = function (e) {
      handle(Array.prototype.map.call(e.results[0], function (a) { return a.transcript; }));
    };
    rec.start();
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (!$("panel-emi")) return;
    build();
    window.addEventListener("convertx:lang", function () {
      btn.textContent = label();
      var t = $("voiceReadAloudCalcText");
      if (t) t.textContent = "🔊 " + tt("read_aloud", "Read result aloud");
    });
  });
})();
