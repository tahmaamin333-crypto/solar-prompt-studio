/* واجهة الأداة — كل الحساب في المتصفح، مفيش سيرفر */
(function () {
  "use strict";
  var C = window.SPS_CONFIG, L = window.SPS_LABELS, P = window.SPS_PROMPT,
      PL = window.SPS_PLANNER, S = window.SPS_SHEET, SC = window.SPS_SCAFFOLD;

  var state = { series: null, rows: [], ep: "all", q: "", scaffold: null };

  function $(sel) { return document.querySelector(sel); }
  function ar(n) { return P.toArabicDigits(String(n)); }
  function esc(s) {
    return String(s === undefined || s === null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function toast(msg) {
    var t = $("#toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "toast"; t.className = "toast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._h);
    t._h = setTimeout(function () { t.classList.remove("show"); }, 3200);
  }

  function saveBlob(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = filename; a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(url); if (a.parentNode) a.parentNode.removeChild(a); }, 3000);
  }

  function downloadSheet(series, rows, filename) {
    var wb = S.buildWorkbook(series, rows);
    var out = XLSX.write(wb, { bookType: "xlsx", type: "array", compression: true });
    var blob = new Blob([out], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
    saveBlob(blob, filename);
    toast("بدأ التحميل: " + filename);
  }

  function downloadJson(obj, filename) {
    var blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json;charset=utf-8" });
    saveBlob(blob, filename);
    toast("بدأ التحميل: " + filename);
  }

  function copyText(text) {
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", "");
      ta.style.position = "fixed"; ta.style.top = "-1000px";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); toast("اتنسخ"); } catch (e) { toast("مش قادر أنسخ — حدد النص وانسخه بالإيد"); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast("اتنسخ"); }, fallback);
    } else { fallback(); }
  }

  /* ------------------------------------------------------------------ */
  /* تبويب الشيت                                                         */
  /* ------------------------------------------------------------------ */
  function renderSheetTab() {
    var series = state.series, rows = state.rows;
    var totalMin = Math.round(rows.reduce(function (a, r) { return a + r.seconds; }, 0) / 60);
    var html = "";
    html += '<div class="card hero">' +
      '<p class="eyebrow">الشيت الجاهز</p>' +
      '<h2>فيديوهات ذكاء اصطناعي.xlsx</h2>' +
      '<p>٤ تابات، و٧٢ صف — صف لكل مشهد: البرومبت الجرافيكي الكامل بالإنجليزي، الكابشن العربي المصري، ' +
      'الكاميرا، الإضاءة، المزاج، المؤثر الصوتي، والوصل مع المشهد اللي قبله.</p>' +
      '<div class="stats">' +
        '<div class="stat"><b>' + ar(series.episodes.length) + '</b><span>حلقة</span></div>' +
        '<div class="stat"><b>' + ar(rows.length) + '</b><span>مشهد</span></div>' +
        '<div class="stat"><b>' + ar(totalMin) + '</b><span>دقيقة</span></div>' +
        '<div class="stat"><b>٤</b><span>تابات</span></div>' +
      '</div>' +
      '<button class="btn btn-primary" id="dl-main" type="button">' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/></svg>' +
        'نزّل الشيت (xlsx)</button>' +
      '<p class="hint"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v5h1"/></svg>' +
        'الملف بيتولّد في المتصفح نفسه على جهازك. على الموبايل هتلاقيه في «الملفات / التنزيلات»، ويفتح بـ Excel أو Google Sheets.</p>' +
      '</div>';

    html += '<div class="card"><h3>التابات الأربعة</h3><ul class="clean">' +
      '<li><b>' + esc(S.SHEET_MAIN) + '</b> — ٧٢ صف، صف لكل مشهد، ٢١ عمود.</li>' +
      '<li><b>' + esc(S.SHEET_STYLE) + '</b> — الشخصية، اللبس، الخلفيات، عناصر الـHUD، الكاميرا، الإضاءة، الصوت، البرومبت السلبي.</li>' +
      '<li><b>' + esc(S.SHEET_EPISODES) + '</b> — خريطة الـ١٢ حلقة: العنوان، المدة، الخلفيات، الكابشنات بالترتيب، كارت الدرس.</li>' +
      '<li><b>' + esc(S.SHEET_RULES) + '</b> — القواعد اللي الأداة بتفرضها.</li>' +
      '</ul></div>';

    var eps = PL.episodeSummary(rows, series);
    html += '<div class="card"><h3>الحلقات الـ١٢</h3>';
    eps.forEach(function (ep) {
      html += '<div class="ep"><div class="num">' + ar(ep.index) + '</div><div class="t">' +
        '<b>' + esc(ep.title) + '</b>' +
        '<span>' + ar(ep.scenes) + ' مشاهد · ' + ar(ep.seconds) + ' ثانية · الدرس رقم ' + ar(ep.lesson_no) + '</span>' +
        '</div></div>';
    });
    html += '</div>';
    $("#panel-sheet").innerHTML = html;
    $("#dl-main").addEventListener("click", function () {
      downloadSheet(state.series, state.rows, "فيديوهات ذكاء اصطناعي.xlsx");
    });
  }

  /* ------------------------------------------------------------------ */
  /* تبويب المشاهد                                                       */
  /* ------------------------------------------------------------------ */
  function sceneCard(r) {
    var isIntro = r.role === "intro";
    var h = '<article class="scene' + (isIntro ? " intro" : "") + '">';
    h += '<div class="scene-top">' +
      '<span class="badge">حلقة ' + ar(r.episode_index) + ' · مشهد ' + ar(r.scene_index) + '/' + ar(r.scenes_in_episode) + '</span>' +
      (isIntro ? '<span class="badge role">مقدمة المجموعة</span>' : '') +
      '<span class="badge time" dir="ltr">' + PL.mmss(r.time_in) + ' – ' + PL.mmss(r.time_out) + '</span>' +
      '</div>';
    h += '<h3 class="cap">' + esc(r.caption) + '</h3>';
    h += '<div class="meta">' +
      '<div><span>الخلفية</span><b>' + esc(L.BG_AR[r.bg]) + '</b></div>' +
      '<div><span>اللبس</span><b>' + esc(L.WARDROBE_AR[r.wardrobe]) + (r.wardrobe_note ? ' — ' + esc(r.wardrobe_note) : '') + '</b></div>' +
      '<div><span>الكاميرا</span><b>' + esc(L.CAMERA_AR[r.camera]) + '</b></div>' +
      '<div><span>الإضاءة</span><b>' + esc(L.LIGHTING_AR[r.lighting]) + '</b></div>' +
      '<div><span>المزاج</span><b>' + esc(L.MOOD_AR[r.mood]) + '</b></div>' +
      '<div><span>الصوت</span><b>' + esc(r.sfx.map(function (s) { return L.SFX_AR[s]; }).join("، ")) + '</b></div>' +
      '<div><span>رقم التليفون في الكادر</span><b dir="ltr">' + esc(C.PHONE_NUMBER) + ' — ' + esc(L.PLACEMENT_AR[r.bg] || "") + '</b></div>' +
      '<div><span>رقم الدرس على الشاشة</span><b>' + (r.lesson_text ? esc(r.lesson_text) : '—') + '</b></div>' +
      '</div>';
    if (r.hud.length) {
      h += '<div class="hudrow">' + r.hud.map(function (k) {
        return '<span class="h">' + esc(L.HUD_AR[k]) + '</span>';
      }).join("") + '</div>';
    }
    h += '<details class="dark"><summary>البرومبت الجرافيكي الكامل (English)</summary><div class="body">' +
      '<pre class="prompt">' + esc(r.prompt) + '</pre>' +
      '<button class="copy" type="button" data-copy="' + esc(r.row_no) + '">انسخ البرومبت</button></div></details>';
    h += '<details><summary>نسخة مختصرة (لو الأداة ليها حد للحروف)</summary><div class="body">' +
      '<pre class="prompt">' + esc(r.prompt_short) + '</pre>' +
      '<button class="copy" type="button" data-copy-short="' + esc(r.row_no) + '">انسخ النسخة المختصرة</button></div></details>';
    h += '<div class="handoff"><b>الوصل:</b> ' + esc(r.handoff) + '</div>';
    h += '</article>';
    return h;
  }

  function renderScenesTab() {
    var panel = $("#panel-scenes");
    var chips = '<div class="chips" id="ep-chips">' +
      '<button class="chip' + (state.ep === "all" ? " is-on" : "") + '" data-ep="all" type="button">الكل</button>';
    for (var i = 1; i <= state.series.episodes.length; i++) {
      chips += '<button class="chip' + (state.ep === i ? " is-on" : "") + '" data-ep="' + i + '" type="button">' + ar(i) + '</button>';
    }
    chips += '</div>';
    panel.innerHTML = '<div class="filters">' + chips +
      '<input class="search" id="q" type="search" placeholder="دوّر في الكابشن أو البرومبت…" value="' + esc(state.q) + '">' +
      '<p class="small muted" id="count"></p></div><div id="scene-list"></div>';

    panel.querySelectorAll("#ep-chips .chip").forEach(function (b) {
      b.addEventListener("click", function () {
        state.ep = b.getAttribute("data-ep") === "all" ? "all" : parseInt(b.getAttribute("data-ep"), 10);
        renderScenesTab();
      });
    });
    var q = $("#q");
    q.addEventListener("input", function () {
      state.q = q.value.trim();
      paintScenes();
    });
    paintScenes();
  }

  function paintScenes() {
    var q = state.q.toLowerCase();
    var list = state.rows.filter(function (r) {
      if (state.ep !== "all" && r.episode_index !== state.ep) return false;
      if (!q) return true;
      return (r.caption + " " + r.action + " " + r.prompt + " " + r.bg_text + " " + r.hud_ar).toLowerCase().indexOf(q) !== -1;
    });
    var box = $("#scene-list");
    box.innerHTML = list.map(sceneCard).join("") || '<p class="card">مفيش مشهد مطابق للبحث.</p>';
    $("#count").textContent = list.length + " من " + state.rows.length + " مشهد";
    box.querySelectorAll("[data-copy]").forEach(function (b) {
      b.addEventListener("click", function () {
        var r = state.rows[parseInt(b.getAttribute("data-copy"), 10) - 1];
        copyText(r.prompt);
      });
    });
    box.querySelectorAll("[data-copy-short]").forEach(function (b) {
      b.addEventListener("click", function () {
        var r = state.rows[parseInt(b.getAttribute("data-copy-short"), 10) - 1];
        copyText(r.prompt_short);
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* تبويب دليل الستايل                                                  */
  /* ------------------------------------------------------------------ */
  function kv(pairs) {
    return '<dl class="kv">' + pairs.map(function (p) {
      return '<div><dt>' + esc(p[0]) + '</dt><dd>' + p[1] + '</dd></div>';
    }).join("") + '</dl>';
  }

  function renderStyleTab() {
    var h = "";
    h += '<div class="card"><h2>دليل الستايل</h2><p class="small muted">كل حاجة هنا مستخرجة من الـ١٨ فيديو بتوع قناة شمس النيل، وهي نفس اللي بيتكتب في تاب «' + esc(S.SHEET_STYLE) + '» جوه الشيت.</p></div>';

    h += '<details open><summary>الشخصية والصوت والنبرة</summary><div class="body">' + kv([
      ["الشخصية", esc(C.CHARACTER)],
      ["قفل الشخصية", esc(C.CHARACTER_LOCK)],
      ["الصوت", esc(C.VOICE)],
      ["اللهجة", esc(C.DIALECT)],
      ["الواقعية", esc(C.HOLOGRAM_REALISM)],
      ["النبرة", esc(C.TONE)],
      ["سياسة اللبس", esc(C.WARDROBE_POLICY)],
      ["رقم الدرس", esc(C.LESSON_NUMBER_RULE.replace("{text}", "الدرس رقم ٠١"))],
      ["رقم التواصل", '<b dir="ltr">' + esc(C.PHONE_NUMBER) + '</b> — لوحة معدنية ثابتة في كل مشهد']
    ]) + '</div></details>';

    h += '<details><summary>اللبس (٩ نسخ)</summary><div class="body">' + kv(
      Object.keys(C.WARDROBE).map(function (k) { return [k, '<b>' + esc(L.WARDROBE_AR[k]) + '</b><br><span class="ltr">' + esc(C.WARDROBE[k]) + '</span>']; })
    ) + '</div></details>';

    h += '<details><summary>الكابشن العربي المدمج</summary><div class="body">' +
      '<p class="small">' + esc(C.CAPTION_STYLE) + '</p><ul class="clean">' +
      C.CAPTION_RULES_AR.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join("") + '</ul></div></details>';

    h += '<details><summary>الخلفيات (٢٠)</summary><div class="body">' + kv(
      Object.keys(C.BACKGROUNDS).map(function (k) { return [L.BG_AR[k], '<span class="ltr">' + esc(C.BACKGROUNDS[k]) + '</span>']; })
    ) + '</div></details>';

    h += '<details><summary>عناصر HUD والهولوجرام (٢٨)</summary><div class="body">' + kv(
      Object.keys(C.HUD).map(function (k) { return [L.HUD_AR[k], '<span class="ltr">' + esc(C.HUD[k]) + '</span>']; })
    ) + '</div></details>';

    h += '<details><summary>الكاميرا والإضاءة والمزاج</summary><div class="body">' +
      '<h3 class="small">الكاميرا</h3>' + kv(Object.keys(C.CAMERA).map(function (k) { return [L.CAMERA_AR[k], '<span class="ltr">' + esc(C.CAMERA[k]) + '</span>']; })) +
      '<h3 class="small">الإضاءة</h3>' + kv(Object.keys(C.LIGHTING).map(function (k) { return [L.LIGHTING_AR[k], '<span class="ltr">' + esc(C.LIGHTING[k]) + '</span>']; })) +
      '<h3 class="small">المزاج</h3>' + kv(Object.keys(C.MOOD).map(function (k) { return [L.MOOD_AR[k], '<span class="ltr">' + esc(C.MOOD[k]) + '</span>']; })) +
      '</div></details>';

    h += '<details><summary>المؤثرات الصوتية (١٨)</summary><div class="body">' + kv(
      Object.keys(C.SFX).map(function (k) { return [L.SFX_AR[k], '<span class="ltr">' + esc(C.SFX[k]) + '</span>']; })
    ) + '</div></details>';

    h += '<details><summary>قواعد الحركة والبرومبت السلبي</summary><div class="body">' + kv([
      ["الكاميرا دايمًا متحركة", esc(C.CAMERA_MOTION_RULE)],
      ["الهولوجرام دايمًا حي", esc(C.HOLOGRAM_MOTION)],
      ["البرومبت السلبي", '<span class="ltr">' + esc(C.NEGATIVE_PROMPT) + '</span>']
    ]) + '</div></details>';

    $("#panel-style").innerHTML = h;
  }

  /* ------------------------------------------------------------------ */
  /* تبويب سلسلة جديدة                                                   */
  /* ------------------------------------------------------------------ */
  function episodesHtml(eps, note) {
    var h = note ? '<p class="small muted">' + esc(note) + '</p>' : "";
    h += '<div class="card"><h3>الحلقات الـ١٢</h3>';
    eps.forEach(function (ep) {
      h += '<div class="ep"><div class="num">' + ar(ep.index) + '</div><div class="t">' +
        '<b>' + esc(ep.title) + '</b>' +
        '<span>' + esc(ep.topic) + ' · الدرس رقم ' + ar(ep.lesson_no) + '</span>' +
        '<span class="small muted">' + esc(ep.captions.filter(function (c) { return c; }).join(" / ")) + '</span>' +
        '</div></div>';
    });
    return h + '</div>';
  }

  function renderNewTab() {
    $("#panel-new").innerHTML =
      '<div class="card"><h2>سلسلة جديدة</h2>' +
      '<p>اختار السلسلة الجاهزة، أو اكتب موضوع والسلسلة تتولد ١٢ حلقة حقيقية: عناوين ومواضيع وكابشنات ' +
      'وحركة لكل مشهد — بمحتوى كامل. الشيت بيطلع بنفس شكل <span class="ltr">data/series-data.js</span> ' +
      'عشان الـplanner والشيت يشتغلوا عليه من غير أي تغيير.</p>' +
      '<label class="field"><span>نوع السلسلة</span>' +
      '<select id="series-mode">' +
        '<option value="preset">أساسيات الكهرباء والطاقة الشمسية — سلسلة جاهزة</option>' +
        '<option value="topic">سلسلة جديدة من موضوع</option>' +
      '</select></label>' +
      '<div id="topic-box" hidden>' +
        '<label class="field"><span>موضوع السلسلة</span>' +
        '<input id="topic" type="text" placeholder="مثال: البطاريات، الإنفرترات، حساب الأحمال" autocomplete="off"></label>' +
        '<div class="btn-row"><button class="btn btn-primary" id="gen" type="button">اعمل السلسلة</button></div>' +
      '</div>' +
      '<div id="new-out"></div></div>';

    var mode = $("#series-mode"), box = $("#topic-box");

    function downloadButtons(prefix, data, series, rows) {
      var id = prefix + "-xlsx";
      return '<div class="btn-row">' +
        '<button class="btn btn-gold" id="' + id + '" type="button">نزّل السلسلة (xlsx)</button>' +
        '<button class="btn btn-ghost" id="' + prefix + '-json" type="button">نزّل السلسلة (JSON)</button></div>';
    }

    function wireDownloads(prefix, data, series, rows, baseName) {
      var x = document.getElementById(prefix + "-xlsx");
      var j = document.getElementById(prefix + "-json");
      if (x) x.addEventListener("click", function () {
        downloadSheet(series, rows, baseName + ".xlsx");
      });
      if (j) j.addEventListener("click", function () {
        downloadJson(data, baseName + ".json");
      });
    }

    function showPreset() {
      var out = $("#new-out");
      try {
        var s = PL.load(window.SPS_DATA);
        var rows = PL.plan(s);
        var eps = PL.episodeSummary(rows, s);
        var h = '<div class="card okmsg"><b>السلسلة الجاهزة:</b> ' + ar(s.episodes.length) + ' حلقة × ' +
          ar(C.SERIES_RULES.scenes_per_episode) + ' مشاهد = ' + ar(rows.length) + ' صف. ' +
          'نفس محتوى تاب «الشيت» بالظبط.</div>';
        h += episodesHtml(eps, "أساسيات الكهرباء والطاقة الشمسية");
        h += downloadButtons("preset", window.SPS_DATA, s, rows);
        out.innerHTML = h;
        wireDownloads("preset", window.SPS_DATA, s, rows, "فيديوهات ذكاء اصطناعي — أساسيات الكهرباء");
      } catch (e) {
        out.innerHTML = '<div class="card err"><b>مشكلة:</b> ' + esc(e.message) + '</div>';
      }
    }

    function generate() {
      var topic = $("#topic").value.trim();
      if (!topic) { toast("اكتب موضوع السلسلة الأول"); $("#topic").focus(); return; }
      var out = $("#new-out");
      try {
        var gen = SC.generate(topic);
        var s = PL.load(gen.data);
        var rows = PL.plan(s);
        state.scaffold = { raw: gen.data, series: s, rows: rows, topic: gen.meta.topic, meta: gen.meta };
        var eps = PL.episodeSummary(rows, s);
        var h = '<div class="card okmsg"><b>السلسلة جاهزة:</b> ' + ar(s.episodes.length) + ' حلقة × ' +
          ar(C.SERIES_RULES.scenes_per_episode) + ' مشاهد = ' + ar(rows.length) + ' صف — بمحتوى كامل، مفيش صفوف فاضية.' +
          '<br><span class="small muted">الموضوع: <b>' + esc(gen.meta.topic) + '</b> · القوس المستخدم: ' +
          esc(gen.meta.profileLabel) + '</span></div>';
        h += episodesHtml(eps, "");
        h += downloadButtons("gen", gen.data, s, rows);
        h += '<p class="hint small muted">الزرارين دول بينزّلوا السلسلة اللي ولّدتها. تاب «الشيت» فوق ' +
          'فضل للسلسلة الجاهزة (أساسيات الكهرباء). والـJSON بنفس شكل ملف المحتوى اللي الأداة الأصلية بتقراه، ' +
          'فتقدر تشغّل <span class="ltr">python run.py --content …</span> عليه على طول.</p>';
        out.innerHTML = h;
        wireDownloads("gen", gen.data, s, rows, "فيديوهات ذكاء اصطناعي — " + gen.meta.topic);
        toast("السلسلة اتولدت");
        return gen.meta;
      } catch (e) {
        out.innerHTML = '<div class="card err"><b>مشكلة:</b> ' + esc(e.message) + '</div>';
        return null;
      }
    }

    function paintMode() {
      var isTopic = mode.value === "topic";
      box.hidden = !isTopic;
      if (isTopic) { $("#new-out").innerHTML = ""; setTimeout(function () { $("#topic").focus(); }, 0); }
      else showPreset();
    }

    mode.addEventListener("change", paintMode);
    $("#gen").addEventListener("click", generate);
    $("#topic").addEventListener("keydown", function (e) { if (e.key === "Enter") generate(); });
    paintMode();
    window.SPS_NEWTAB = { generate: generate, showPreset: showPreset };
  }

  /* ------------------------------------------------------------------ */
  /* تبويبات                                                             */
  /* ------------------------------------------------------------------ */
  function showTab(name) {
    document.querySelectorAll("#tabs .tab").forEach(function (b) {
      b.classList.toggle("is-on", b.getAttribute("data-tab") === name);
    });
    document.querySelectorAll(".panel").forEach(function (p) {
      p.classList.toggle("is-on", p.id === "panel-" + name);
    });
  }

  function bindTabs() {
    document.querySelectorAll("#tabs .tab").forEach(function (b) {
      b.addEventListener("click", function () {
        showTab(b.getAttribute("data-tab"));
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  function boot() {
    try {
      state.series = PL.load(window.SPS_DATA);
      state.rows = PL.plan(state.series);
    } catch (e) {
      $("#panel-sheet").innerHTML = '<div class="card err"><b>مشكلة في بيانات السلسلة:</b> ' + esc(e.message) + '</div>';
      return;
    }
    renderSheetTab();
    renderScenesTab();
    renderStyleTab();
    renderNewTab();
    bindTabs();
    window.SPS_APP = { state: state, downloadSheet: downloadSheet, showTab: showTab };

    // لينك مباشر: ?topic=البطاريات — يفتح تاب السلسلة الجديدة ويولّد على طول
    var params = new URLSearchParams(window.location.search);
    var deep = params.get("topic");
    if (deep) {
      showTab("new");
      var mode = $("#series-mode"), topic = $("#topic");
      if (mode) mode.value = "topic";
      if (mode) mode.dispatchEvent(new Event("change"));
      if (topic) topic.value = deep;
      if (window.SPS_NEWTAB) window.SPS_NEWTAB.generate();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else { boot(); }
})();
