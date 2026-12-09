(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- screen table, generated from the original single file ---------- */
  var SCREENS = [{"id": "home", "name": "Home", "heur": "P1 P8"}, {"id": "checkHub", "name": "Check · results, assessment, quick input", "heur": "P1 P6 P8"}, {"id": "assess", "name": "Health check · intro", "heur": "P5 P10"}, {"id": "check", "name": "Health check · 12 items", "heur": "P3 P5 P6 P9"}, {"id": "quickCapture", "name": "Check · scan or say it", "heur": "P5 P6 P9"}, {"id": "report", "name": "Health report", "heur": "P1 P4 P6"}, {"id": "redflag", "name": "Red-flag escalation", "heur": "P1 P5"}, {"id": "plan", "name": "Today's plan", "heur": "P1 P6"}, {"id": "vitals", "name": "Vitals log & trends", "heur": "P1 P6"}, {"id": "activity", "name": "Exercise · Run & Walk", "heur": "P1 P6"}, {"id": "walk", "name": "Exercise · walk in progress", "heur": "P1 P3"}, {"id": "exercise", "name": "Exercise · adaptive plan", "heur": "P1 P3 P6"}, {"id": "map", "name": "Resource map", "heur": "P1 P6"}, {"id": "facility", "name": "Facility detail", "heur": "P2 P6"}, {"id": "nav", "name": "Route", "heur": "P1 P8"}, {"id": "arClinic", "name": "Mind · AR clinic guide", "heur": "P1 P5 P7"}, {"id": "eatHub", "name": "Eat · scan or cook", "heur": "P1 P6"}, {"id": "scan", "name": "Food · scan and confirm", "heur": "P5 P6 P9"}, {"id": "recipes", "name": "Food · generated meals", "heur": "P4 P6 P8"}, {"id": "mindHub", "name": "Mind · settle, talk, find care", "heur": "P1 P6"}, {"id": "calm", "name": "Mind · breathe or watch", "heur": "P3 P8"}, {"id": "calmSession", "name": "Mind · session", "heur": "P1 P8"}, {"id": "mindChat", "name": "Mind · talk it through", "heur": "P3 P8 P10"}, {"id": "more", "name": "More · the rest of the product", "heur": "P1 P6 P8"}, {"id": "hub", "name": "Library", "heur": "P4 P6"}, {"id": "article", "name": "Reader", "heur": "P3 P7 P8"}, {"id": "reminders", "name": "Reminders", "heur": "P3 P5"}, {"id": "profile", "name": "Profile and reports", "heur": "P3 P6 P10"}, {"id": "settings", "name": "Settings and language", "heur": "P3 P7"}, {"id": "portal", "name": "Clinic portal", "heur": "P3 P7"}, {"id": "about", "name": "About and impact", "heur": "P2 P8"}];
  var N = SCREENS.length;

  function fileFor(id) {
    var inScreens = /\/screens\//.test(location.pathname);
    if (id === "home") return inScreens ? "../index.html" : "index.html";
    return inScreens ? id + ".html" : "screens/" + id + ".html";
  }
  function posOf(id) { for (var i = 0; i < N; i++) { if (SCREENS[i].id === id) return i; } return -1; }
  var ALIAS = { eat: "eatHub", mind: "mindHub", exercise: "exerciseHub" };
  function go(id, from, filter) {
    if (posOf(id) < 0) return;
    var q = [];
    if (from) q.push("from=" + from);
    if (filter) q.push("filter=" + filter);
    location.href = fileFor(id) + (q.length ? "?" + q.join("&") : "");
  }
  function goNext() { location.href = fileFor(SCREENS[(posOf(current) + 1) % N].id); }
  function goPrev() { location.href = fileFor(SCREENS[(posOf(current) - 1 + N) % N].id); }

  var phone = $("#phone");
  var screenEl = $(".screen");
  var current = screenEl ? screenEl.dataset.id : "home";
  var tabbar = $("#tabbar");

  /* ---------- state that survives page changes ---------- */
  var DEF = { lang: "en", score: 78, diet: "balanced", water: 5, stress: 6, sleep: 6,
              bpSys: 118, symptoms: [], speakDefault: false, fs: 1, hc: false, reduce: false,
              planDone: false, calmMode: "breath", calmSound: true, qStep: 1 };
  var state = loadState();
  function loadState() {
    var s = {};
    try { s = JSON.parse(sessionStorage.getItem("sh.state") || "{}") || {}; } catch (e) { s = {}; }
    for (var k in DEF) { if (!(k in s)) s[k] = DEF[k]; }
    return s;
  }
  function saveState() {
    try { sessionStorage.setItem("sh.state", JSON.stringify(state)); } catch (e) {}
  }

  /* ---------- tabs ---------- */
  var TABS = [
    { id: "home", label: "Home" },
    { id: "checkHub", hub: "checkHub", label: "Check" },
    { id: "exercise", hub: "activity", label: "Exercise" },
    { id: "eat", hub: "eatHub", label: "Eat" },
    { id: "mind", hub: "mindHub", label: "Mind" }
  ];
  var ICON = {
    home: '<path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
    check: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    checkHub: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    exercise: '<path d="M13 2L3 14h7l-1 8 11-13h-7z"/>',
    eat: '<path d="M4 12h16a8 8 0 0 1-16 0z"/><path d="M8 20h8"/><path d="M12 3v5"/>',
    mind: '<path d="M12 21s-7-4.6-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.4-7 10-7 10z"/>'
  };
  if (tabbar) {
    tabbar.innerHTML = TABS.map(function (t) {
      return '<button data-go="' + (t.hub || t.id) + '" data-tabbtn="' + t.id + '" aria-label="' + t.label + '">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + ICON[t.id] + "</svg>" +
        "<span data-tablabel>" + t.label + "</span></button>";
    }).join("");
  }

  /* ---------- audio ---------- */
  var actx = null;
  function ctx() {
    if (!actx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      actx = new AC();
    }
    if (actx.state === "suspended") actx.resume();
    return actx;
  }
  function tone(freq, dur, type, gain) {
    var c = ctx(); if (!c) return;
    var o = c.createOscillator(), g = c.createGain();
    o.type = type || "triangle";
    o.frequency.value = freq;
    g.gain.value = 0;
    o.connect(g); g.connect(c.destination);
    var t = c.currentTime;
    g.gain.linearRampToValueAtTime(gain || 0.045, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + (dur || 0.09));
    o.start(t); o.stop(t + (dur || 0.09) + 0.02);
  }
  function cue(kind) {
    if (document.body.classList.contains("reduce")) return;
    if (kind === "ok") { tone(660, 0.08, "sine", 0.05); setTimeout(function () { tone(880, 0.12, "sine", 0.045); }, 80); }
    else if (kind === "warn") { tone(240, 0.16, "sawtooth", 0.035); }
    else { tone(520, 0.05, "triangle", 0.03); }
  }
  function speak(text, el) {
    if (!("speechSynthesis" in window)) { toast("Read-aloud is not available in this browser."); return; }
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = state.lang === "ms" ? "ms-MY" : (state.lang === "zh" ? "zh-CN" : "en-MY");
    u.rate = 0.98; u.pitch = 1;
    var wrap = el ? el.closest(".readbar, .partner") : null;
    var wave = wrap ? wrap.querySelector(".wave") : null;
    if (wave) wave.classList.add("on");
    if (el) el.classList.add("playing");
    u.onend = u.onerror = function () {
      if (wave) wave.classList.remove("on");
      if (el) el.classList.remove("playing");
    };
    window.speechSynthesis.speak(u);
  }

  /* ---------- toast ---------- */
  var toastEl = $("#toast"), toastT = null;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove("show"); }, 2300);
  }

  /* ---------- webgl ---------- */
  var GLSTORE = new WeakMap();
  var VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.0,1.0);}";
  function glInit(canvas, frag) {
    if (!canvas) return null;
    if (GLSTORE.has(canvas)) return GLSTORE.get(canvas);
    var gl = null;
    try { gl = canvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: false }); } catch (e) { gl = null; }
    if (!gl) { GLSTORE.set(canvas, null); return null; }
    function sh(type, src) {
      var s = gl.createShader(type);
      gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null;
      return s;
    }
    var vs = sh(gl.VERTEX_SHADER, VERT), fs = sh(gl.FRAGMENT_SHADER, frag);
    if (!vs || !fs) { GLSTORE.set(canvas, null); return null; }
    var p = gl.createProgram();
    gl.attachShader(p, vs); gl.attachShader(p, fs); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { GLSTORE.set(canvas, null); return null; }
    gl.useProgram(p);
    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(p, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    var o = { gl: gl, p: p, u: function (n) { return gl.getUniformLocation(p, n); } };
    GLSTORE.set(canvas, o);
    return o;
  }

  var RING_FRAG = [
    "precision highp float;",
    "uniform vec2 uRes;uniform float uP;uniform vec3 uCol;",
    "void main(){",
    " vec2 uv=(gl_FragCoord.xy-uRes*0.5)/(min(uRes.x,uRes.y)*0.5);",
    " float d=length(uv);float r=0.78;",
    " float a=mod(atan(uv.y,uv.x)+1.5707963+6.2831853,6.2831853);",
    " float p=clamp(uP,0.0,1.0);",
    " float on=step(a,p*6.2831853)*step(0.0005,p);",
    " float ring=smoothstep(0.20,0.13,abs(d-r));",
    " float glow=smoothstep(0.42,0.0,abs(d-r))*0.40*on;",
    " float track=smoothstep(0.16,0.11,abs(d-r))*0.16;",
    " float al=ring*on+glow+track;",
    " gl_FragColor=vec4(uCol,al);",
    "}"
  ].join("\n");

  function ring2D(cv, p, col) {
    var c = cv.getContext("2d"); if (!c) return;
    var w = cv.width, h = cv.height, r = Math.min(w, h) / 2 * 0.78, cx = w / 2, cy = h / 2;
    c.clearRect(0, 0, w, h);
    c.lineCap = "round";
    c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2);
    c.strokeStyle = col.replace("rgb", "rgba").replace(")", ",0.14)");
    c.lineWidth = Math.max(6, w * 0.032); c.stroke();
    c.beginPath(); c.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(0, Math.min(1, p)));
    c.strokeStyle = col; c.lineWidth = Math.max(7, w * 0.036); c.stroke();
  }
  function drawRing(sel, p, rgb) {
    var cv = typeof sel === "string" ? $(sel) : sel;
    if (!cv) return;
    var w = cv.width, h = cv.height;
    var o = glInit(cv, RING_FRAG);
    if (!o) { ring2D(cv, p, "rgb(" + rgb.join(",") + ")"); return; }
    var gl = o.gl;
    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(o.p);
    gl.uniform2f(o.u("uRes"), w, h);
    gl.uniform1f(o.u("uP"), p);
    gl.uniform3f(o.u("uCol"), rgb[0] / 255, rgb[1] / 255, rgb[2] / 255);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  var MAP_FRAG = [
    "precision highp float;",
    "uniform vec2 uRes;uniform float uT;",
    "float ln(float x,float c,float w){return smoothstep(w,0.0,abs(x-c));}",
    "void main(){",
    " vec2 uv=gl_FragCoord.xy/uRes;",
    " vec3 bg=mix(vec3(0.918,0.953,0.929),vec3(0.867,0.922,0.894),uv.y);",
    " vec2 g=abs(fract(uv*vec2(9.0,14.0))-0.5);",
    " float blocks=smoothstep(0.42,0.5,max(g.x,g.y))*0.05;",
    " float r1=ln(uv.y,0.30,0.013)+ln(uv.y,0.71,0.009);",
    " float r2=ln(uv.x,0.26,0.011)+ln(uv.x,0.64,0.013);",
    " float r3=ln(uv.y-0.52*uv.x,0.16,0.009);",
    " float roads=clamp(r1+r2+r3,0.0,1.0);",
    " vec3 col=bg+blocks*vec3(0.0,0.05,0.03);",
    " col=mix(col,vec3(0.80,0.87,0.84),roads*0.35);",
    " col=mix(col,vec3(1.0),roads*0.72);",
    " float park=step(length((uv-vec2(0.60,0.34))*vec2(1.0,1.45)),0.11);",
    " col=mix(col,vec3(0.78,0.92,0.82),park*0.95);",
    " float water=step(length((uv-vec2(0.16,0.86))*vec2(1.0,1.6)),0.09);",
    " col=mix(col,vec3(0.80,0.90,0.95),water*0.9);",
    " gl_FragColor=vec4(col,1.0);",
    "}"
  ].join("\n");

  function map2D(cv) {
    var c = cv.getContext("2d"); if (!c) return;
    var w = cv.width, h = cv.height;
    var grd = c.createLinearGradient(0, 0, 0, h);
    grd.addColorStop(0, "#EAF3ED"); grd.addColorStop(1, "#DDECE4");
    c.fillStyle = grd; c.fillRect(0, 0, w, h);
    c.fillStyle = "rgba(199,229,211,.85)";
    c.beginPath(); c.ellipse(w * 0.60, h * 0.34, w * 0.16, h * 0.16 * 1.45, 0, 0, 7); c.fill();
    c.strokeStyle = "#F7FBF9"; c.lineWidth = Math.max(6, w * 0.028);
    [[0.30], [0.71]].forEach(function (y) { c.beginPath(); c.moveTo(0, h * y[0]); c.lineTo(w, h * y[0]); c.stroke(); });
    [[0.26], [0.64]].forEach(function (x) { c.beginPath(); c.moveTo(w * x[0], 0); c.lineTo(w * x[0], h); c.stroke(); });
    c.strokeStyle = "rgba(214,232,222,.9)"; c.lineWidth = Math.max(3, w * 0.012);
    c.beginPath(); c.moveTo(0, h * 0.8); c.lineTo(w, h * 0.32); c.stroke();
  }
  function drawMap(cv) {
    if (!cv) return;
    var o = glInit(cv, MAP_FRAG);
    if (!o) { map2D(cv); return; }
    var gl = o.gl;
    gl.viewport(0, 0, cv.width, cv.height);
    gl.useProgram(o.p);
    gl.uniform2f(o.u("uRes"), cv.width, cv.height);
    gl.uniform1f(o.u("uT"), 0.0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  var CALM_FRAG = [
    "precision mediump float;",
    "uniform vec2 uRes;uniform float uB;",
    "void main(){",
    " vec2 uv=(gl_FragCoord.xy-uRes*0.5)/min(uRes.x,uRes.y);",
    " float d=length(uv);",
    " float r=mix(0.16,0.40,uB);",
    " float body=1.0-smoothstep(r*0.16,r,d);",
    " vec3 col=mix(vec3(0.027,0.137,0.102),vec3(0.118,0.620,0.443),body);",
    " float halo=(1.0-smoothstep(r*0.92,r*1.65,d))*0.34;",
    " col+=vec3(0.25,0.90,0.62)*halo;",
    " float vig=1.0-smoothstep(0.30,1.05,length(uv));",
    " vec3 base=vec3(0.027,0.137,0.102);",
    " gl_FragColor=vec4(mix(base,col,vig),1.0);",
    "}"
  ].join("\n");

  function drawCalm(b) {
    var cv = $("#calmGl"); if (!cv) return;
    var w = cv.width, h = cv.height;
    var o = glInit(cv, CALM_FRAG);
    if (!o) {
      var c = cv.getContext("2d"); if (!c) return;
      c.fillStyle = "#07231A"; c.fillRect(0, 0, w, h);
      var rr = Math.min(w, h) * (0.16 + 0.24 * b) * 1.6;
      var g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, rr);
      g.addColorStop(0, "rgba(30,158,113,.95)");
      g.addColorStop(0.55, "rgba(18,110,79,.50)");
      g.addColorStop(1, "rgba(7,35,26,0)");
      c.fillStyle = g; c.beginPath(); c.arc(w / 2, h / 2, rr, 0, 7); c.fill();
      return;
    }
    var gl = o.gl;
    gl.viewport(0, 0, w, h);
    gl.useProgram(o.p);
    gl.uniform2f(o.u("uRes"), w, h);
    gl.uniform1f(o.u("uB"), b);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  /* ---------- score ---------- */
  function computeScore() {
    var dietPen = { balanced: 0, carb: 6, fried: 11, skip: 9, unsure: 2 }[state.diet] || 0;
    var sleepPen = state.sleep < 7 ? (7 - state.sleep) * 4 : 0;
    var stressPen = state.stress * 2;
    var waterPen = Math.max(0, 8 - state.water) * 2;
    var sys = parseFloat(state.bpSys) || 0;
    var bpPen = sys >= 140 ? 8 : (sys >= 130 ? 4 : 0);
    var s = 100 - dietPen - sleepPen - stressPen - waterPen - bpPen;
    return Math.max(28, Math.min(99, Math.round(s)));
  }
  function badgeFor(s) {
    if (s >= 85) return "Excellent · keep it up";
    if (s >= 70) return "Good · keep going";
    if (s >= 55) return "Fair · one change helps";
    return "Needs attention · see a clinic";
  }

  /* ---------- delegated clicks ---------- */
  document.addEventListener("click", function (e) {
    var goBtn = e.target.closest("[data-go]");
    var toastBtn = e.target.closest("[data-toast]");
    var speakBtn = e.target.closest("[data-speak]");
    var task = e.target.closest("[data-task]");
    var sw = e.target.closest(".sw");
    var opt = e.target.closest(".opt");
    var langEl = e.target.closest("[data-lang]");

    if (speakBtn) { speak(speakBtn.dataset.speak, speakBtn); return; }
    if (langEl) { setLang(langEl.dataset.lang); return; }
    var showBtn = e.target.closest("[data-show]");
    if (showBtn) {
      var shw = document.querySelector(showBtn.dataset.show);
      var hid = document.querySelector(showBtn.dataset.hide || "");
      if (shw) shw.hidden = false;
      if (hid) hid.hidden = true;
      if (shw && shw.querySelector("#exRing")) drawRing("#exRing", 0.32, [11, 110, 79]);
      cue("tap");
      return;
    }
    var stepBtn = e.target.closest("[data-goto-step]");
    if (stepBtn) { showStep(parseInt(stepBtn.dataset.gotoStep, 10)); cue("tap"); return; }
    if (sw) { sw.classList.toggle("on"); cue("tap"); return; }
    var chip = e.target.closest(".chip");
    if (chip && !chip.closest(".maptop") && !chip.hasAttribute("data-ask") && !chip.hasAttribute("data-arlang")) { chip.classList.toggle("on"); cue("tap"); return; }
    var histBtn = e.target.closest("[data-histback]");
    if (histBtn) {
      cue("tap");
      if (history.length > 1) history.back();
      else location.href = fileFor("home");
      return;
    }
    var arSeg = e.target.closest("[data-ar]");
    if (arSeg) {
      $$(".seg").forEach(function (s) { s.classList.toggle("on", s === arSeg); });
      $$(".arpane").forEach(function (p) { p.classList.toggle("on", p.dataset.pane === arSeg.dataset.ar); });
      cue("tap"); return;
    }
    var arLang = e.target.closest("[data-arlang]");
    if (arLang) {
      AR_LANG = arLang.dataset.arlang;
      $$("[data-arlang]").forEach(function (c) { c.classList.toggle("on", c === arLang); });
      renderAR(); sayIn(AR_SIGNS[0][AR_LANG] || AR_SIGNS[0].en, AR_LANG); return;
    }
    var sayBtn = e.target.closest("[data-say]");
    if (sayBtn) {
      var idx = parseInt(sayBtn.dataset.sayIndex || "0", 10);
      if (sayBtn.dataset.say === "sign") sayIn(AR_SIGNS[idx][AR_LANG] || AR_SIGNS[idx].en, AR_LANG);
      else if (sayBtn.dataset.say === "step") sayIn((AR_STEPS[AR_LANG] || AR_STEPS.en)[idx], AR_LANG);
      else if (sayBtn.dataset.say === "all") sayIn((AR_STEPS[AR_LANG] || AR_STEPS.en).join(" "), AR_LANG);
      else sayIn("Walk straight for one hundred metres, then turn right at the corridor. Registration is counter two.", AR_LANG);
      return;
    }
    if (goBtn) { cue("tap"); go(goBtn.dataset.go, goBtn.dataset.from, goBtn.dataset.filter, goBtn.dataset.m); return; }
    if (toastBtn) { toast(toastBtn.dataset.toast); cue("tap"); return; }
    if (task) {
      task.classList.toggle("done");
      task.querySelector(".st").textContent = task.classList.contains("done") ? "Done" : "2 pm";
      cue("ok");
      return;
    }
    if (opt && opt.hasAttribute("data-lang")) { setLang(opt.dataset.lang); }
    else if (opt && opt.hasAttribute("data-val")) {
      $$(".opt", opt.parentNode).forEach(function (o) { o.classList.remove("on"); });
      opt.classList.add("on");
      state.diet = opt.dataset.val;
      saveState();
      cue("tap");
      return;
    }
    else if (opt) {
      $$(".opt", opt.parentNode).forEach(function (o) { o.classList.remove("on"); });
      opt.classList.add("on"); cue("tap");
    }
  });

  /* ---------- questionnaire ---------- */
  $$("[data-water]").forEach(function (b) {
    b.addEventListener("click", function () {
      var d = parseInt(b.dataset.water, 10);
      state.water = Math.max(0, Math.min(12, state.water + d));
      saveState();
      var v = $("#waterVal"); if (v) v.textContent = state.water;
      cue("tap");
    });
  });
  $$("[data-sleep]").forEach(function (b) {
    b.addEventListener("click", function () {
      var d = parseInt(b.dataset.sleep, 10);
      state.sleep = Math.max(3, Math.min(12, state.sleep + d));
      saveState();
      var v = $("#sleepVal"); if (v) v.textContent = state.sleep;
      cue("tap");
    });
  });
  var STRESS_LABELS = ["Calm", "Calm", "Mild", "Mild", "Moderate", "Moderate", "Fairly stressed", "High", "High", "Very high", "Overwhelmed"];
  var sr = $("#stressRange");
  if (sr) sr.addEventListener("input", function () {
    state.stress = parseInt(sr.value, 10);
    saveState();
    var v = $("#stressVal"); if (v) v.textContent = state.stress;
    var l = $("#stressLabel"); if (l) l.textContent = STRESS_LABELS[state.stress];
  });
  $$("[data-sym] input").forEach(function (i) {
    i.addEventListener("change", function () {
      i.closest(".check").classList.toggle("on", i.checked);
      state.symptoms = $$("[data-sym] input:checked").map(function (x) { return x.value; });
      saveState();
      cue("tap");
    });
  });
  var bp = $("#bpSys");
  if (bp) bp.addEventListener("input", function () {
    state.bpSys = parseFloat(bp.value) || 0;
    saveState();
  });

  /* ---------- generate report ---------- */
  var gen = $("#genReport");
  if (gen) gen.addEventListener("click", function () {
    state.symptoms = $$("[data-sym] input:checked").map(function (x) { return x.value; });
    var flagged = state.symptoms.some(function (v) { return v === "chest" || v === "breath" || v === "faint"; });
    if (flagged) { saveState(); cue("warn"); go("redflag"); return; }
    state.score = computeScore();
    saveState();
    cue("ok");
    go("report");
  });

  /* ---------- plan ---------- */
  var mark = $("#markDone");
  if (mark) mark.addEventListener("click", function () {
    state.planDone = true;
    saveState();
    toast("Nice — today is complete.");
    cue("ok");
    setTimeout(function () { go("plan"); }, 620);
  });

  /* ---------- map ---------- */
  var FACS = [
    { n: "Klinik Kesihatan Subang Jaya", m: "1.2 km · Free · Open until 5:00 pm · Malay, English, Tamil", t: "Sample", c: "green" },
    { n: "Klinik Desa Puchong", m: "3.6 km · Free · Open until 4:30 pm · Malay, English", t: "Sample", c: "green" }
  ];
  $$(".marker").forEach(function (mk) {
    mk.addEventListener("click", function () {
      var f = FACS[parseInt(mk.dataset.fac, 10)] || FACS[0];
      $$(".marker").forEach(function (x) { x.classList.remove("on"); });
      mk.classList.add("on");
      var a = $("#facName"); if (a) a.textContent = f.n;
      var b2 = $("#facMeta"); if (b2) b2.textContent = f.m;
      var tag = $("#facTag");
      if (tag) { tag.textContent = f.t; tag.className = "pill " + f.c; }
      var ft = $("#facTitle"); if (ft) ft.textContent = f.n;
      cue("tap");
    });
  });
  $$("[data-filter]").forEach(function (ch) {
    ch.addEventListener("click", function () {
      $$("[data-filter]").forEach(function (x) { x.classList.remove("on"); });
      ch.classList.add("on");
      var f = ch.dataset.filter;
      $$(".marker").forEach(function (mk) {
        var show = f === "all" || mk.dataset.kind === f || (f === "free" && mk.dataset.kind !== "gym");
        mk.style.display = show ? "" : "none";
      });
      cue("tap");
    });
  });

  /* ---------- route overlay ---------- */
  (function () {
    var canvas = $("#navgl"); if (!canvas) return;
    var wrap = canvas.parentNode;
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 390 300");
    svg.setAttribute("style", "position:absolute;inset:0;width:100%;height:100%;z-index:4");
    svg.innerHTML =
      '<path d="M86 236 L86 168 Q86 148 108 148 L226 148 Q248 148 248 126 L248 74" fill="none" stroke="#0B6E4F" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 14" opacity=".92"/>' +
      '<circle cx="86" cy="236" r="7" fill="#0B6E4F" stroke="#fff" stroke-width="3"/>' +
      '<circle cx="248" cy="74" r="8" fill="#F5A524" stroke="#fff" stroke-width="3"/>';
    wrap.appendChild(svg);
  })();

  /* ---------- reader text size ---------- */
  $$("#textSize button").forEach(function (b) {
    b.addEventListener("click", function () {
      $$("#textSize button").forEach(function (x) { x.classList.remove("on"); });
      b.classList.add("on");
      var scale = parseFloat(b.dataset.size);
      var body = $("#readerBody");
      if (body) body.style.fontSize = (13.5 * scale) + "px";
      cue("tap");
    });
  });

  /* ---------- accessibility settings ---------- */
  function applyPrefs() {
    if (state.fs && state.fs !== 1) {
      document.documentElement.style.fontSize = (16 * state.fs) + "px";
      document.body.classList.toggle("bigtext", state.fs > 1.08);
    }
    document.body.classList.toggle("hc", !!state.hc);
    document.body.classList.toggle("reduce", !!state.reduce);
  }
  var fsR = $("#fsRange");
  if (fsR) fsR.addEventListener("input", function () {
    state.fs = parseFloat(fsR.value);
    saveState();
    document.documentElement.style.fontSize = (16 * state.fs) + "px";
    document.body.classList.toggle("bigtext", state.fs > 1.08);
  });
  var sc = $("#swContrast");
  if (sc) sc.addEventListener("click", function () {
    state.hc = !state.hc; saveState();
    document.body.classList.toggle("hc", state.hc);
  });
  var sm = $("#swMotion");
  if (sm) sm.addEventListener("click", function () {
    state.reduce = !state.reduce; saveState();
    document.body.classList.toggle("reduce", state.reduce);
  });
  var ss = $("#swSpeak");
  if (ss) ss.addEventListener("click", function () {
    state.speakDefault = !state.speakDefault; saveState();
  });

  /* ---------- language ---------- */
  var L = {
    en: { home: "Home", assess: "Check", plan: "Plan", map: "Map", hub: "Library" },
    ms: { home: "Utama", assess: "Semak", plan: "Pelan", map: "Peta", hub: "Pustaka" },
    zh: { home: "首页", assess: "检查", plan: "计划", map: "地图", hub: "资料库" },
    ta: { home: "முகப்பு", assess: "பரிசோதனை", plan: "திட்டம்", map: "வரைபடம்", hub: "நூலகம்" }
  };
  function setLang(lang, silent) {
    state.lang = lang;
    saveState();
    $$("#tabbar [data-tablabel]").forEach(function (el, i) {
      el.textContent = L[lang][TABS[i].id];
    });
    $$("#langList .opt").forEach(function (o) {
      o.classList.toggle("on", o.dataset.lang === lang);
      var pill = o.querySelector(".pill");
      if (pill) {
        pill.textContent = o.dataset.lang === lang ? "Active" : "";
        if (!pill.textContent) pill.remove();
      }
    });
    $$("#langgrid button").forEach(function (b) { b.classList.toggle("on", b.dataset.lang === lang); });
    if (silent) return;
    cue("ok");
    toast(lang === "ms" ? "Bahasa Malaysia dipilih (demo: label sahaja)." :
          lang === "zh" ? "已切换到中文界面（演示：仅标签）" :
          "Interface language set to English.");
  }

  /* ---------- calm session ---------- */
  var calmTimer = null, calmRAF = null, calmLeft = 180, calmSoundOn = true, calmMinutes = 3;

  function calmClock() {
    var m = Math.floor(Math.max(0, calmLeft) / 60), s = Math.max(0, calmLeft) % 60;
    var el = $("#calmTime");
    if (el) el.textContent = m + ":" + (s < 10 ? "0" : "") + s;
  }
  function stopCalm() {
    if (calmTimer) { clearInterval(calmTimer); calmTimer = null; }
    if (calmRAF) { cancelAnimationFrame(calmRAF); calmRAF = null; }
  }
  function startCalm() {
    stopCalm();
    calmLeft = calmMinutes * 60;
    calmClock();
    var phases = [["Breathe in", 4], ["Hold", 2], ["Breathe out", 6]];
    var idx = 0, count = phases[0][1];
    var ph = $("#calmPhase"), cn = $("#calmCount");
    if (ph) ph.textContent = phases[0][0];
    if (cn) cn.textContent = count;
    calmTimer = setInterval(function () {
      calmLeft--;
      count--;
      if (count <= 0) {
        idx = (idx + 1) % phases.length;
        count = phases[idx][1];
        if (ph) ph.textContent = phases[idx][0];
        if (calmSoundOn && !document.body.classList.contains("reduce")) {
          tone(idx === 0 ? 392 : (idx === 1 ? 330 : 262), 0.55, "sine", 0.012);
        }
      }
      if (cn) cn.textContent = count;
      calmClock();
      if (calmLeft <= 0) { stopCalm(); location.href = "calm.html?done=1"; }
    }, 1000);

    var t0 = performance.now();
    function frame(t) {
      var el2 = (t - t0) / 1000, cycle = el2 % 12, b;
      if (cycle < 4) b = cycle / 4;
      else if (cycle < 6) b = 1;
      else b = 1 - (cycle - 6) / 6;
      drawCalm(document.body.classList.contains("reduce") ? 0.62 : b);
      calmRAF = requestAnimationFrame(frame);
    }
    drawCalm(0.2);
    calmRAF = requestAnimationFrame(frame);
  }

  var csBtn = $("#calmSound");
  if (csBtn) csBtn.addEventListener("click", function () {
    calmSoundOn = !calmSoundOn;
    state.calmSound = calmSoundOn; saveState();
    csBtn.textContent = calmSoundOn ? "Sound on" : "Sound off";
  });
  $$("#calmDur button").forEach(function (b) {
    b.addEventListener("click", function () {
      $$("#calmDur button").forEach(function (x) { x.classList.remove("on"); });
      b.classList.add("on");
      calmMinutes = parseInt(b.dataset.min, 10) || 3;
      cue("tap");
    });
  });

  /* which layer guides the session: light only, light + music, light + video */
  var calmModes = $("#calmModes");
  if (calmModes) calmModes.addEventListener("click", function (e) {
    var o = e.target.closest(".opt");
    if (!o) return;
    state.calmMode = o.dataset.mode || "breath";
    saveState();
    var dw = $("#calmDurWrap");
    if (dw) dw.hidden = state.calmMode === "media";
  });

  function fadeAudio(a, target) {
    var start = a.volume, t0 = Date.now();
    if (a._fade) clearInterval(a._fade);
    a._fade = setInterval(function () {
      var k = Math.min(1, (Date.now() - t0) / 1200);
      a.volume = start + (target - start) * k;
      if (k >= 1) { clearInterval(a._fade); a._fade = null; }
    }, 70);
  }

  function initCalmSession() {
    var qm = (location.search.match(/[?&]calm=(breath|media)/) || [])[1];
    if (qm) state.calmMode = qm;
    if (state.calmMode === "video" || state.calmMode === "sound") state.calmMode = "media";
    var mode = state.calmMode === "media" ? "media" : "breath";

    var breath = $("#calmBreath"), media = $("#calmMedia");
    if (mode === "media") {
      if (breath) breath.hidden = true;
      if (media) { media.hidden = false; media.classList.add("on"); }
      playMedia();
    } else {
      if (media) { media.hidden = true; media.classList.remove("on"); }
      if (breath) breath.hidden = false;
      startCalm();
    }
  }

  function playMedia() {
    var v = $("#calmVideo"), a = $("#calmAudio"), box = $("#calmMedia"), btn = $("#mmPlay");
    if (v) v.addEventListener("error", function () { if (box) box.classList.add("novideo"); });
    if (a) a.volume = 0;

    /* one tap starts the picture and the music together, which is also the gesture
       browsers require before audio is allowed to play */
    function start() {
      if (v) {
        var pv = v.play();
        if (pv && pv.catch) pv.catch(function () { if (box) box.classList.add("novideo"); });
      }
      if (a) {
        var pa = a.play();
        if (pa && pa.catch) pa.catch(function () {});
        fadeAudio(a, 0.28);
      }
      if (box) box.classList.add("playing");
      var sb = $("#mediaSound");
      if (sb) sb.textContent = "Music on";
    }

    if (btn) btn.addEventListener("click", start);

    var mb = $("#mediaSound");
    if (mb && a) mb.addEventListener("click", function () {
      if (a.paused) {
        var p = a.play();
        if (p && p.catch) p.catch(function () {});
        fadeAudio(a, 0.28);
        mb.textContent = "Music on";
      } else {
        a.pause();
        mb.textContent = "Music off";
      }
    });
  }

  /* ---------- Nielsen coverage panel ---------- */
  var PRINCIPLES = [
    ["1", "Visibility of system status",
      "The step bar and the written position (4 of 12), the selected state that survives the tap, the saved-on-device badge and the 2 of 3 plan ring all tell the user where they are and whether the last action worked."],
    ["2", "Match between system and the real world",
      "Glasses of water, stress out of ten, walking minutes, cost bands and a good or fair badge replace clinical vocabulary and percentiles."],
    ["3", "User control and freedom",
      "Every screen after the first has a back control, the check can be paused, the plan is editable and the emergency screen offers a genuine way back."],
    ["4", "Consistency and standards",
      "One header pattern, one solid primary button per screen, the same five tabs in the same order, and platform controls rather than invented ones."],
    ["5", "Error prevention",
      "Checkboxes for symptoms, a bounded stress slider, a plausible-range check on blood pressure and a not-sure option on every question."],
    ["6", "Recognition rather than recall",
      "Each finding restates the sleep hours, stress level and reading that produced it, and the facility sheet repeats name, hours and distance beside the action."],
    ["7", "Flexibility and efficiency of use",
      "A guest path and a saved path, map plus list, three text-size presets, keyboard control and read-aloud for users who do not read comfortably."],
    ["8", "Aesthetic and minimalist design",
      "One headline, one action, no advertisements, banners or carousels; three findings on the report and three actions in the plan."],
    ["9", "Help users recognise, diagnose and recover from errors",
      "Messages name the problem and the recovery step in plain language, and a wrong facility record can be reported from the record itself."],
    ["10", "Help and documentation",
      "A pre-check briefing states time, privacy and limits, each question carries one line of help, and the library explains the reasoning in text and audio."]
  ];

  function buildHeur() {
    var body = $("#heurBody");
    if (!body) return;
    body.innerHTML = PRINCIPLES.map(function (pr) {
      var num = pr[0];
      var scr = SCREENS.filter(function (s) {
        return (" " + (s.heur || "") + " ").indexOf(" P" + num + " ") > -1;
      }).map(function (s) {
        var i = posOf(s.id);
        return String(i + 1).padStart(2, "0") + " " + (s.name.split("·")[0] || "").trim();
      }).join("  ·  ");
      return '<div class="hp-row"><div><b>' + num + ". " + pr[1] + "</b><small>Nielsen heuristic " + num +
        '</small></div><div><p>' + pr[2] + '</p><span class="scr">' + scr + "</span></div></div>";
    }).join("");
  }

  var hp = $("#heurPanel");
  var hb = $("#heurBtn");
  if (hb) hb.addEventListener("click", function () { buildHeur(); hp.classList.add("open"); });
  var hc = $("#heurClose");
  if (hc) hc.addEventListener("click", function () { hp.classList.remove("open"); });
  if (hp) hp.addEventListener("click", function (e) { if (e.target === hp) hp.classList.remove("open"); });

  /* ---------- all screens panel ---------- */
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function buildAll() {
    var grid = $("#allGrid");
    if (!grid || grid.dataset.built) return;
    grid.innerHTML = SCREENS.map(function (s, i) {
      return '<a href="' + fileFor(s.id) + '"' + (s.id === current ? ' class="on"' : "") + ">" +
        "<b>" + String(i + 1).padStart(2, "0") + "</b><span>" + esc(s.name) + "</span></a>";
    }).join("");
    grid.dataset.built = "1";
  }
  var ap = $("#allPanel");
  var ab = $("#allBtn");
  if (ab) ab.addEventListener("click", function () { buildAll(); ap.classList.add("open"); });
  var ac = $("#allClose");
  if (ac) ac.addEventListener("click", function () { ap.classList.remove("open"); });
  if (ap) ap.addEventListener("click", function (e) { if (e.target === ap) ap.classList.remove("open"); });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (hp) hp.classList.remove("open");
      if (ap) ap.classList.remove("open");
      return;
    }
    if (e.key === "ArrowRight") goNext();
    if (e.key === "ArrowLeft") goPrev();
  });

  /* deep link used for screenshots and for linking straight to a panel */
  if (/[?&]shot=1/.test(location.search)) document.body.classList.add("shot");
  var qp = location.search;
  if (qp.indexOf("panel=all") > -1) { buildAll(); if (ap) ap.classList.add("open"); }
  else if (qp.indexOf("panel=nielsen") > -1) { buildHeur(); if (hp) hp.classList.add("open"); }

  /* ---------- prototype coach: canned answers, source on every reply ---------- */
  var COACH = {
    sleep: {
      a: "Sleep comes first because it is the cheapest thing to change and it feeds the other two. Six hours added about four points, and short sleep tends to raise the stress you report. Pick one fixed wind-down time and keep it for a week instead of trying to catch up at the weekend.",
      s: "Source: your own answers (6 hours, stress 6 of 10) and the rule set in this prototype. Not a diagnosis."
    },
    salt: {
      a: "128/82 is inside the normal range but on the high side, so the guidance is about salt rather than medicine. The healthy-plate material asks for under one teaspoon of added salt a day, which in practice means fewer packaged sauces and instant noodles. Taste before adding salt for a week, then recheck.",
      s: "Source: Ministry of Health healthy-plate guidance in the reviewed corpus. Not a diagnosis."
    },
    walk: {
      a: "Yes. Three twelve-minute brisk walks are the plan because they fit a working day, and the evidence for that amount of movement is stronger than for a hard session you will skip. If walking hurts, the plan steps down to eight minutes and asks you to mention it at the next visit.",
      s: "Source: WHO physical-activity guidance, adapted to the plan on this device. Not a diagnosis."
    }
  };

  var coachCard = $("#coachCard");
  if (coachCard) coachCard.addEventListener("click", function (e) {
    var b = e.target.closest("[data-ask]");
    if (!b) return;
    var item = COACH[b.dataset.ask];
    if (!item) return;
    $$("[data-ask]", coachCard).forEach(function (x) { x.classList.toggle("on", x === b); });
    var box = $("#coachAnswer");
    if (box) {
      box.hidden = false;
      box.innerHTML = item.a + "<small>" + item.s + "</small>";
    }
    cue("tap");
  });

  function showStep(n) {
    if (!document.querySelector(".qstep")) return;
    n = Math.max(1, Math.min(4, n || 1));
    state.qStep = n; saveState();
    $$(".qstep").forEach(function (s) { s.classList.toggle("active", parseInt(s.dataset.step, 10) === n); });
    $$("#qDots i").forEach(function (d, i) { d.className = (i < n - 1) ? "on" : (i === n - 1 ? "now" : ""); });
    var counts = { 1: "4 / 12", 2: "7 / 12", 3: "9 / 12", 4: "12 / 12" };
    var qc = $("#qCount"); if (qc) qc.textContent = counts[n];
    var qn = $("#qStepNo"); if (qn) qn.textContent = n;
    var sc = $(".screen"); if (sc) sc.scrollTop = 0;
  }


  /* ---------- mind chat: canned replies, each one sourced ---------- */
  var REPLIES = {
    fixed: "Keep one wake time for seven days, including the weekend, and move bedtime earlier only after that holds. Waking at three is usually a stress pattern, not a sleep-debt one.<small>Source: Ministry of Health sleep guidance in the reviewed corpus · not a diagnosis</small>",
    breathe: "The two-minute breathing session is designed for exactly this moment. Open Mind, choose Breathing light, and use the three-minute version before bed.<small>Source: the calm session in this prototype · not a diagnosis</small>",
    clinic: "There is a free clinic 1.2 km away, open until five. The map shows clinics with cost and the languages spoken.<small>Source: sample facility data in KKM format · not a live feed</small>"
  };
  var chatLog = $("#chatLog");
  if (chatLog) document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-chat]");
    if (!b) return;
    var q = { fixed: "I will try a fixed wind-down time.", breathe: "How does the breathing exercise work?",
              clinic: "I think I should see someone." }[b.dataset.chat] || "Tell me more.";
    var u = document.createElement("div");
    u.className = "msg user";
    u.innerHTML = '<div class="bubble">' + q + "</div>";
    var r = document.createElement("div");
    r.className = "msg bot";
    r.innerHTML = '<div class="bubble">' + (REPLIES[b.dataset.chat] || "") + "</div>";
    chatLog.appendChild(u); chatLog.appendChild(r);
    var sc = $(".screen"); if (sc) sc.scrollTop = sc.scrollHeight;
    cue("tap");
  });

  /* ---------- live walk ---------- */
  function startWalk() {
    if (!$("#walkMap")) return;
    drawMap($("#walkMap"));
    var t = 0;
    var tick = setInterval(function () {
      if (!$("#walkTimer")) { clearInterval(tick); return; }
      t += 1;
      var m = Math.floor(t / 60), s = t % 60;
      $("#walkTimer").textContent = (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
      var km = t * 1.35 / 1000;                 // 4.9 km/h average pace
      var pace = km > 0.01 ? (t / 60) / km : 0;
      $("#walkDist").textContent = km.toFixed(2);
      $("#walkPace").textContent = pace.toFixed(1);
      $("#walkKcal").textContent = Math.round(t * 0.12);
    }, 1000);
  }


  /* ---------- AR clinic guide ---------- */
  var AR_LANG = "en";
  var AR_SIGNS = [
    { code: "PENDAFTARAN", en: "Registration", ms: "Pendaftaran", zh: "挂号处", ta: "பதிவு" },
    { code: "RAWATAN", en: "Treatment room", ms: "Bilik rawatan", zh: "诊室", ta: "சிகிச்சை அறை" },
    { code: "FARMASI", en: "Pharmacy", ms: "Farmasi", zh: "药房", ta: "மருந்தகம்" }
  ];
  var AR_STEPS = {
    en: ["Take a number from the machine by the door.", "Wait for your number on the screen.",
         "Give your IC or passport at counter two.", "Tell the nurse your symptoms and how long you have had them."],
    ms: ["Ambil nombor dari mesin di pintu.", "Tunggu nombor anda di skrin.",
         "Serahkan kad pengenalan atau pasport di kaunter dua.", "Beritahu jururawat simptom dan berapa lama anda mengalaminya."],
    zh: ["在门口的取号机取一个号码。", "看屏幕等待你的号码。", "在二号柜台出示身份证或护照。", "告诉护士你的症状和持续了多久。"],
    ta: ["கதவருகில் உள்ள இயந்திரத்தில் இருந்து ஒரு எண்ணை எடுக்கவும்.", "திரையில் உங்கள் எண்ணுக்காக காத்திருங்கள்.",
         "இரண்டாம் கவுண்டரில் உங்கள் அடையாள அட்டையைக் காட்டுங்கள்.", "உங்கள் அறிகுறிகளையும் எவ்வளவு காலமாக உள்ளது என்பதையும் செவிலியரிடம் சொல்லுங்கள்."]
  };
  function sayIn(text, lang) {
    if (!("speechSynthesis" in window)) { toast("Read-aloud is not available in this browser."); return; }
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = lang === "ms" ? "ms-MY" : (lang === "zh" ? "zh-CN" : (lang === "ta" ? "ta-IN" : "en-MY"));
    u.rate = 0.95; u.pitch = 1;
    window.speechSynthesis.speak(u);
    cue("tap");
  }
  function renderAR() {
    var signs = $("#arSigns"), steps = $("#arSteps");
    if (signs) {
      signs.innerHTML = AR_SIGNS.map(function (s, i) {
        var tr = AR_LANG === "en" ? s.en : s[AR_LANG];
        return '<div class="arsign"><div><b>' + s.code + '</b><div class="tr">' + tr + '</div></div>' +
          '<button class="btn ghost sm" data-say="sign" data-say-index="' + i + '">Read</button></div>';
      }).join("");
      $$("[data-sign]").forEach(function (b) {
        var i = parseInt(b.dataset.sign, 10);
        b.textContent = AR_SIGNS[i].code;
        var t = document.querySelector('[data-sign-en="' + i + '"]');
        if (t) t.textContent = AR_LANG === "en" ? AR_SIGNS[i].en : AR_SIGNS[i][AR_LANG];
      });
    }
    if (steps) {
      steps.innerHTML = (AR_STEPS[AR_LANG] || AR_STEPS.en).map(function (t, i) {
        return '<div class="arsign"><div class="tr" style="font-weight:700;font-size:11.5px">' + (i + 1) + ". " + t + "</div>" +
          '<button class="btn ghost sm" data-say="step" data-say-index="' + i + '">Play</button></div>';
      }).join("");
    }
  }


  /* give every card-as-button a visible chevron */
  function markTappable() {
    var sel = "div.card[data-go],div.card[data-show],div.mod[data-go],div.near[data-go],div.srow[data-go],div.pcard[data-go],div.tile[data-go]";
    Array.prototype.forEach.call(document.querySelectorAll(sel), function (el) {
      if (el.querySelector(".chev, .tapchev, button, a")) return;
      if (el.innerHTML.indexOf("M9 18l6-6") > -1) return;
      el.classList.add("taphost");
      var s = document.createElement("span");
      s.className = "tapchev";
      s.setAttribute("aria-hidden", "true");
      s.textContent = "\u203A";
      el.appendChild(s);
    });
  }


  /* ---------- library reader content ---------- */
  var MODULES = {
    check: {
      n: "Module 1 of 4", mins: "3 min", title: "What your score actually measures",
      sub: "Twelve answers turned into one number — and what that number cannot tell you.",
      audio: "The twelve items cover food and water, stress and sleep, symptoms, and one optional reading. The score is a rule-based sum, not a diagnosis.",
      body: '<h4>1. What the twelve items cover</h4><p>Four blocks: what you ate and drank, how stressed and how rested you are, warning symptoms, and one optional blood pressure reading. Nothing is measured by a sensor.</p>' +
            '<h4>2. What the number is not</h4><p>It is a rule-based sum, not a diagnosis and not a prediction. It cannot detect an illness, and a good score does not mean nothing is wrong.</p>' +
            '<h4>3. How to read a sub-score</h4><p>Sleep, stress and nutrition are scored separately. A high total with a low sleep score means the sleep block is the one to change first.</p>' +
            '<h4>4. When to stop reading</h4><p>Chest pain, fainting or breathlessness are not score questions. Call 999 or go to the nearest emergency department.</p>'
    },
    exercise: {
      n: "Module 2 of 4", mins: "4 min", title: "Movement in 10-minute blocks",
      sub: "Why a short walk still counts, and why the plan adds time before speed.",
      audio: "Ten minutes of walking already gives most of the benefit a sedentary person can get. Add minutes first and speed last.",
      body: '<h4>1. Ten minutes counts</h4><p>For someone who currently walks nothing, ten minutes a day is the largest single improvement available. The benefit comes from starting, not from the length.</p>' +
            '<h4>2. Time before intensity</h4><p>The plan adds two minutes a week, not two kilometres an hour. Intensity raises the risk of injury and chest symptoms; duration mostly raises the benefit.</p>' +
            '<h4>3. Rest days are part of the plan</h4><p>Rest days are drawn as dashes, not as empty bars. A week with two rest days is a completed week, not a failed one.</p>' +
            '<h4>4. Stop signals</h4><p>Chest pain, dizziness or breathlessness mean stop and seek help. A walk is never worth pushing through a warning sign.</p>'
    },
    eat: {
      n: "Module 3 of 4", mins: "3 min", title: "Eating well on a budget",
      sub: "Rice, vegetables and protein — the KKM healthy plate, priced for a student.",
      audio: "Half your plate vegetables, a quarter rice, a quarter protein. Frozen vegetables and eggs are cheap and just as good.",
      body: '<h4>1. Start with the plate, not the calories</h4><p>Half the plate vegetables, a quarter rice, a quarter protein. This is the same guidance a clinic gives, without needing to weigh anything.</p>' +
            '<h4>2. Cheap does not mean fried</h4><p>Eggs, tofu, sardines and frozen vegetables cost less per serving than most packaged snacks. They also keep you full for longer, because they contain fibre and protein.</p>' +
            '<h4>3. Watch the drinks</h4><p>A sweetened drink with every meal adds up quietly. Water, or tea with less sugar, is the easiest swap and needs no planning.</p>' +
            '<h4>4. What to do tomorrow</h4><ul><li>Buy one bag of frozen vegetables for the week.</li><li>Keep eggs at home for a fast meal.</li><li>Choose water once a day instead of a sweet drink.</li></ul>'
    },
    mind: {
      n: "Module 4 of 4", mins: "5 min", title: "Sleep and stress: what six hours costs",
      sub: "What short sleep does to stress, and the two things that reliably help.",
      audio: "Most adults need between seven and nine hours. Below six, stress rises and appetite changes. A fixed wake time helps more than an early bedtime.",
      body: '<h4>1. Six hours is the line</h4><p>Most adults need seven to nine hours. Below six, reported stress rises, appetite changes and concentration drops — the pattern the check usually finds first.</p>' +
            '<h4>2. A fixed wake time beats an early bedtime</h4><p>Choose one wake time and keep it for a week, including the weekend. Move bedtime earlier only after the wake time holds.</p>' +
            '<h4>3. Two ways to settle</h4><p>Follow a rhythm with the breathing light, or watch the snow with music and follow nothing at all. Both are allowed; neither is a streak.</p>' +
            '<h4>4. When it is more than stress</h4><p>Two weeks of low mood, or any thought of harming yourself, is a reason to talk to someone today. Befrienders KL 03-7627 2929 · Talian HEAL 15555.</p>'
    }
  };
  function renderModule() {
    var body = $("#readerBody");
    if (!body) return;
    var key = (location.search.match(/[?&]m=(check|exercise|eat|mind)/) || [])[1] || "eat";
    var mod = MODULES[key] || MODULES.eat;
    body.innerHTML = mod.body;
    body.dataset.module = key;
    var t = $("#modTitle"), s = $("#modSub"), meta = $("#modMeta"), aud = $("#modAudio");
    if (t) t.textContent = mod.title;
    if (s) s.textContent = mod.sub;
    if (meta) meta.textContent = mod.n + " of 4 · " + mod.mins;
    if (meta) meta.textContent = mod.n + " · " + mod.mins;
    if (aud) { aud.dataset.speak = mod.audio; }
  }

  /* ---------- boot ---------- */
  function boot() {
    if (!screenEl) return;
    markTappable();
    if ($("#readerBody")) renderModule();

    var strip = screenEl.dataset.strip || "";
    var sb = $("#statusbg");
    if (sb) sb.style.background = strip || "#F5FAF7";
    if (phone) {
      phone.dataset.tab = screenEl.dataset.tab === "on" ? "on" : "off";
      phone.classList.toggle("dark", !!strip);
    }
    var sel = screenEl.dataset.tabsel || "";
    var fromTab = (location.search.match(/[?&]from=(home|check|exercise|eat|mind)/) || [])[1];
    if (fromTab) sel = fromTab;
    $$("#tabbar button").forEach(function (b) { b.classList.toggle("on", b.dataset.tabbtn === sel); });

    applyPrefs();
    if (state.lang !== "en") setLang(state.lang, true);

    /* restore any control that belongs to this page */
    if (current === "check") {
      var wv = $("#waterVal"); if (wv) wv.textContent = state.water;
      var sl = $("#sleepVal"); if (sl) sl.textContent = state.sleep;
      var rb = $("#stressRange"); if (rb) { rb.value = state.stress; }
      var sv = $("#stressVal"); if (sv) sv.textContent = state.stress;
      var slab = $("#stressLabel"); if (slab) slab.textContent = STRESS_LABELS[state.stress];
      $$("[data-sym] input").forEach(function (i) {
        i.checked = state.symptoms.indexOf(i.value) > -1;
        i.closest(".check").classList.toggle("on", i.checked);
      });
      showStep(state.qStep || 1);
    }
    if (current === "walk") startWalk();
    if ($("#arSigns")) { renderAR(); }
    if (current === "map") {
      var mf = (location.search.match(/[?&]filter=(clinic|free)/) || [])[1];
      if (mf) { var chip = document.querySelector('[data-filter="' + mf + '"]'); if (chip) chip.click(); }
    }
    if (current === "calm" && location.search.indexOf("done=1") > -1) {
      var setup = $("#calmSetup"), out = $("#calmDone");
      if (setup) setup.hidden = true;
      if (out) out.hidden = false;
    }
    if (current === "calm" && $("#calmModes")) {
      $$("#calmModes .opt").forEach(function (o) {
        o.classList.toggle("on", o.dataset.mode === (state.calmMode || "breath"));
      });
      var dw0 = $("#calmDurWrap");
      if (dw0) dw0.hidden = state.calmMode === "media";
    }
    if (current === "check") { var b4 = $("#bpSys"); if (b4) b4.value = state.bpSys; }
    if (current === "settings") {
      if (fsR) fsR.value = state.fs;
      if (sc) sc.classList.toggle("on", !!state.hc);
      if (sm) sm.classList.toggle("on", !!state.reduce);
      if (ss) ss.classList.toggle("on", !!state.speakDefault);
    }

    if (current === "home") {
      var hs = $("#heroScore"); if (hs) hs.textContent = state.score;
      drawRing("#heroRing", state.score / 100, [143, 240, 196]);
    }
    if (current === "report") {
      if (!state.score) state.score = computeScore();
      var bs = $("#bigScore"); if (bs) bs.textContent = state.score;
      var bg = $("#scoreBadge"); if (bg) bg.textContent = badgeFor(state.score);
      drawRing("#bigRing", state.score / 100, [143, 240, 196]);
    }
    if (current === "plan") {
      if (state.planDone) {
        var pct = $("#planPct"); if (pct) pct.textContent = "3/3";
        var bar = $("#planBar"); if (bar) bar.style.width = "100%";
        drawRing("#planRing", 1, [11, 110, 79]);
      } else {
        drawRing("#planRing", 2 / 3, [11, 110, 79]);
      }
    }
    if (current === "exerciseSession") drawRing("#exRing", 0.32, [11, 110, 79]);

    if (current === "calmSession") initCalmSession();
    drawMap($("#mapgl"));
  }

  boot();
})();
