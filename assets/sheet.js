/* كتابة شيت الإكسل «فيديوهات ذكاء اصطناعي» في المتصفح — نقل لـ src/sps/sheet.py على SheetJS */
(function (root) {
  "use strict";
  var C = root.SPS_CONFIG, L = root.SPS_LABELS, P = root.SPS_PROMPT, PL = root.SPS_PLANNER;

  var SHEET_MAIN = "فيديوهات ذكاء اصطناعي";
  var SHEET_STYLE = "دليل الستايل";
  var SHEET_EPISODES = "الحلقات الـ١٢";
  var SHEET_RULES = "قواعد السلسلة";

  var HEADERS = [
    ["م", "row_no", 6],
    ["الحلقة", "episode", 26],
    ["موضوع الحلقة", "topic", 26],
    ["# المشهد", "scene_index", 9],
    ["نوع المشهد", "role", 13],
    ["التوقيت في الحلقة", "time", 14],
    ["المدة (ث)", "seconds", 8],
    ["اللبس (وسبب الاختيار)", "wardrobe", 30],
    ["الخلفية", "bg", 28],
    ["عناصر HUD والهولوجرام", "hud", 32],
    ["حركة الكاميرا", "camera", 24],
    ["الإضاءة", "lighting", 22],
    ["المزاج", "mood", 14],
    ["المؤثر الصوتي / المزيكا", "sfx", 24],
    ["الكابشن العربي (مصري)", "caption", 26],
    ["خطة الحركة بالثانية (Beat sheet)", "beats", 52],
    ["البرومبت الجرافيكي الكامل (English)", "prompt", 100],
    ["نسخة مختصرة (لو الأداة ليها حد للحروف)", "prompt_short", 60],
    ["الوصل مع المشهد اللي قبله", "handoff", 32],
    ["رقم التليفون في الكادر", "phone", 22],
    ["رقم الدرس على الشاشة", "card", 22]
  ];

  var NAVY = "0B1B2B", CYAN = "0E6E8C", LIGHT = "F2F7FA", BAND = "E8F1F6", CARD_FILL = "FFF4DC";
  var SIDE = { style: "thin", color: { rgb: "C9D6DF" } };

  function box() {
    return { top: SIDE, bottom: SIDE, left: SIDE, right: SIDE };
  }

  function headerStyle() {
    return {
      font: { name: "Arial", sz: 11, bold: true, color: { rgb: "FFFFFF" } },
      fill: { patternType: "solid", fgColor: { rgb: NAVY } },
      alignment: { horizontal: "center", vertical: "center", wrapText: true },
      border: box()
    };
  }

  function bodyStyle(horizontal, bold, color, fontName, size, wrap) {
    var st = {
      font: { name: fontName || "Arial", sz: size || 10, color: { rgb: color || "1B2A36" } },
      alignment: { horizontal: horizontal, vertical: "top" }
    };
    if (bold) st.font.bold = true;
    if (wrap) st.alignment.wrapText = true;
    return st;
  }

  function mainCellStyle(key, row, fill) {
    var st;
    if (key === "prompt" || key === "prompt_short" || key === "beats") {
      st = bodyStyle("left", false, "1B2A36", "Consolas", 9, true);
    } else if (key === "caption") {
      st = bodyStyle("center", true, "0B3A4A", "Arial", 12, true);
      st.alignment.vertical = "center";
    } else if (key === "row_no" || key === "scene_index" || key === "seconds") {
      st = bodyStyle("center", false, "33475B", "Arial", 10, false);
    } else if (key === "phone") {
      st = bodyStyle("center", true, "7A3E00", "Arial", 11, true);
    } else if (key === "role") {
      st = bodyStyle("center", row.role === "intro" || row.role === "outro", "1B2A36", "Arial", 10, true);
    } else {
      st = bodyStyle("right", false, "1B2A36", "Arial", 10, true);
    }
    st.border = box();
    st.fill = { patternType: "solid", fgColor: { rgb: fill } };
    return st;
  }

  function paint(ws, rowsCount, colsCount, styleFor) {
    for (var r = 0; r < rowsCount; r++) {
      for (var c = 0; c < colsCount; c++) {
        var addr = XLSX.utils.encode_cell({ r: r, c: c });
        var cell = ws[addr];
        if (!cell) { cell = ws[addr] = { t: "s", v: "" }; }
        cell.s = styleFor(r, c);
      }
    }
  }

  function value(row, key) {
    if (key === "episode") return "الحلقة " + P.toArabicDigits(String(row.episode_index)) + " — " + row.episode_title;
    if (key === "scene_index") return row.scene_index + " / " + row.scenes_in_episode;
    if (key === "role") return L.ROLE_AR[row.role] || row.role;
    if (key === "time") return PL.mmss(row.time_in) + " – " + PL.mmss(row.time_out);
    if (key === "seconds") return row.seconds.toFixed(1);
    if (key === "wardrobe") {
      var note = row.wardrobe_note ? "\n— " + row.wardrobe_note : "";
      return L.WARDROBE_AR[row.wardrobe] + " (" + row.wardrobe + ")" + note;
    }
    if (key === "bg") return L.BG_AR[row.bg];
    if (key === "hud") return row.hud_ar;
    if (key === "camera") return L.CAMERA_AR[row.camera];
    if (key === "lighting") return L.LIGHTING_AR[row.lighting];
    if (key === "mood") return L.MOOD_AR[row.mood];
    if (key === "sfx") return row.sfx.map(function (s) { return L.SFX_AR[s]; }).join("، ");
    if (key === "phone") {
      var place = L.PLACEMENT_AR[row.bg] || "سطح معدني في الكادر";
      return C.PHONE_NUMBER + "\n(لوحة معدنية على " + place + ")";
    }
    if (key === "beats") {
      return P.beats(row).map(function (b) {
        return b[0] + " — " + b[1] + "  [SFX: " + b[2] + "]";
      }).join("\n");
    }
    if (key === "prompt_short") return P.compact(row);
    if (key === "card") return row.lesson_text || "";
    return String(row[key] === undefined || row[key] === null ? "" : row[key]);
  }

  function estimateHeight(values, widths) {
    var lines = 1;
    Object.keys(values).forEach(function (key) {
      var text = values[key];
      if (!text) return;
      var width = Math.max(widths[key] || 20, 8);
      var perLine = Math.max(Math.floor(width * 1.05), 8);
      var needed = 0;
      String(text).split("\n").forEach(function (part) {
        needed += Math.max(1, Math.ceil(part.length / perLine));
      });
      lines = Math.max(lines, needed);
    });
    return Math.min(Math.max(18, lines * 13.2 + 6), 760);
  }

  function mainSheet(series, rows) {
    var aoa = [HEADERS.map(function (h) { return h[0]; })];
    var heights = [36];
    var widths = {};
    HEADERS.forEach(function (h) { widths[h[1]] = h[2]; });
    rows.forEach(function (row) {
      var values = {};
      HEADERS.forEach(function (h) { values[h[1]] = value(row, h[1]); });
      aoa.push(HEADERS.map(function (h) { return values[h[1]]; }));
      heights.push(estimateHeight(values, widths));
    });
    var ws = XLSX.utils.aoa_to_sheet(aoa);
    ws["!cols"] = HEADERS.map(function (h) { return { wch: h[2] }; });
    ws["!rows"] = heights.map(function (h) { return { hpt: h }; });
    ws["!autofilter"] = { ref: "A1:" + XLSX.utils.encode_col(HEADERS.length - 1) + (rows.length + 1) };
    paint(ws, rows.length + 1, HEADERS.length, function (r, c) {
      if (r === 0) return headerStyle();
      var row = rows[r - 1];
      var fill = row.role === "outro" ? CARD_FILL : (row.episode_index % 2 === 0 ? BAND : LIGHT);
      return mainCellStyle(HEADERS[c][1], row, fill);
    });
    return ws;
  }

  function simpleSheet(headers, data, boldFirst) {
    var aoa = [headers.map(function (h) { return h[0]; })];
    var heights = [30];
    var widths = {};
    headers.forEach(function (h, i) { widths[String(i)] = h[1]; });
    data.forEach(function (values) {
      aoa.push(values);
      var keyed = {};
      values.forEach(function (v, i) { keyed[String(i)] = String(v); });
      heights.push(estimateHeight(keyed, widths));
    });
    var ws = XLSX.utils.aoa_to_sheet(aoa);
    ws["!cols"] = headers.map(function (h) { return { wch: h[1] }; });
    ws["!rows"] = heights.map(function (h) { return { hpt: h }; });
    paint(ws, data.length + 1, headers.length, function (r, c) {
      if (r === 0) return headerStyle();
      if (boldFirst && c === 0) return bodyStyle("right", true, CYAN, "Arial", 10, true);
      return bodyStyle("right", false, "1B2A36", "Arial", 10, true);
    });
    return ws;
  }

  function styleSheetRows() {
    var rows = [];
    rows.push(["الشخصية", C.CHARACTER, "نفس الوجه واللحية والنضارة في كل مشهد وكل حلقة"]);
    rows.push(["قفل الشخصية", C.CHARACTER_LOCK, "يتكتب في آخر كل برومبت"]);
    rows.push(["الصوت", C.VOICE, "صوت واحد للسلسلة كلها، ما يتغيرش"]);
    rows.push(["اللهجة", C.DIALECT, "مصري في الكابشن والصوت"]);
    rows.push(["الواقعية", C.HOLOGRAM_REALISM, "كل حاجة حقيقية، الهولوجرام إضاءة فوقها مش بدالها"]);
    rows.push(["النبرة", C.TONE, "تعليمي ومفيد، مش دعائي"]);
    rows.push(["رقم الدرس", C.LESSON_NUMBER_RULE, "نص صغير في أول مشهد بس، من غير كارت ولا وقت زيادة"]);
    rows.push(["رقم التواصل", C.PHONE_NUMBER, "لوحة معدنية ثابتة في كل مشهد، واضحة ومقروءة"]);
    rows.push(["سياسة اللبس", C.WARDROBE_POLICY, "الهدوم بتتغير حسب المشهد، والوش ثابت"]);
    Object.keys(C.WARDROBE).forEach(function (key) {
      rows.push(["اللبس " + key, C.WARDROBE[key], L.WARDROBE_AR[key]]);
    });
    rows.push(["الكابشن", C.CAPTION_STYLE, "عربي مصري، سطر أو سطرين، في التلت السفلي"]);
    C.CAPTION_RULES_AR.forEach(function (rule) {
      rows.push(["قاعدة كابشن", rule, ""]);
    });
    rows.push([
      "الإخراج",
      C.SERIES_RULES.resolution + " عمودي 9:16، " + C.SERIES_RULES.fps + " إطار/ثانية، " +
        C.SERIES_RULES.codec + "، كل مشهد " + C.SERIES_RULES.scene_seconds + " ثواني",
      "الحلقة = ٦ مشاهد = دقيقة"
    ]);
    Object.keys(C.BACKGROUNDS).forEach(function (key) {
      rows.push(["خلفية", key + ": " + C.BACKGROUNDS[key], L.BG_AR[key]]);
    });
    Object.keys(C.HUD).forEach(function (key) {
      rows.push(["عنصر HUD", key + ": " + C.HUD[key], L.HUD_AR[key]]);
    });
    Object.keys(C.CAMERA).forEach(function (key) {
      rows.push(["حركة كاميرا", key + ": " + C.CAMERA[key], L.CAMERA_AR[key]]);
    });
    Object.keys(C.LIGHTING).forEach(function (key) {
      rows.push(["إضاءة", key + ": " + C.LIGHTING[key], L.LIGHTING_AR[key]]);
    });
    Object.keys(C.SFX).forEach(function (key) {
      rows.push(["صوت", key + ": " + C.SFX[key], L.SFX_AR[key]]);
    });
    rows.push(["البرومبت السلبي", C.NEGATIVE_PROMPT, "يتكتب في آخر كل برومبت"]);
    return rows;
  }

  function episodesRows(series, rows) {
    return PL.episodeSummary(rows, series).map(function (ep) {
      return [
        "الحلقة " + P.toArabicDigits(String(ep.index)),
        ep.title,
        ep.seconds.toFixed(0) + " ثانية / " + ep.scenes + " مشاهد",
        ep.backgrounds,
        ep.captions.filter(function (c) { return c; }).join(" / "),
        "الدرس رقم " + P.toArabicDigits(String(ep.lesson_no)) + " — " + ep.card_title
      ];
    });
  }

  function rulesRows(series) {
    var r = C.SERIES_RULES;
    return [
      ["عدد الحلقات", r.episodes_per_series + " حلقة", "السلسلة الأولى: أساسيات الكهرباء والطاقة الشمسية"],
      ["مشاهد الحلقة", r.scenes_per_episode + " مشاهد", "كل مشهد كليب مستقل"],
      ["طول المشهد", r.scene_seconds + " ثانية", "زي ما اتقاس على فيديوهات أمين (١٠.٠٠٥ ثانية)"],
      ["طول الحلقة", r.episode_seconds + " ثانية", "٦ × ١٠ = دقيقة"],
      ["المقدمة", "واحدة للسلسلة", "أول مشهد في الحلقة ١"],
      ["كارت النهاية", "ممنوع", "مفيش كارت نهاية ولا مشهد نهاية في السلسلة كلها"],
      ["مقدمة/نهاية لكل حلقة", "ممنوعة", "الأداة بترفض الملف لو فيها أكتر من مقدمة"],
      ["رقم الدرس", "نص عادي في أول مشهد بس", "«الدرس رقم ٠١» صغير في الكادر، من غير كارت ولا ثانية زيادة"],
      ["الوصل بين المشاهد", "إجباري", "كل مشهد بيبدأ من آخر فريم اللي قبله (عمود الوصل)"],
      ["رقم التواصل", C.PHONE_NUMBER, "لوحة معدنية حقيقية في الخلفية، ثابتة وواضحة في كل مشهد"],
      ["اللهجة", "مصري", "الكابشن والصوت"],
      ["الصوت", "صوت واحد", "نفس الطابع والنبرة في ٧٢ مشهد"],
      ["الواقعية", "كل المكونات حقيقية", "الهولوجرام طبقة إضاءة فوق العناصر الحقيقية"],
      ["النبرة", "تعليمي", "من غير بيع أو وعود أو أسعار"],
      ["المقاس", r.resolution, "عمودي 9:16"],
      ["الفريم ريت", r.fps + " إطار/ثانية", ""],
      ["الكوديك", r.codec, ""],
      ["لغة البرومبت", "إنجليزي", "أدوات التوليد بتفهمها أحسن"],
      ["لغة الكابشن", "عربي مصري", "مدمج في الصورة"],
      ["السلسلة", series.title, series.channel]
    ];
  }

  function buildWorkbook(series, rows) {
    var wb = XLSX.utils.book_new();
    var wsMain = mainSheet(series, rows);
    XLSX.utils.book_append_sheet(wb, wsMain, SHEET_MAIN);
    XLSX.utils.book_append_sheet(wb, simpleSheet(
      [["البند", 18], ["التفاصيل (English)", 95], ["بالعربي", 45]], styleSheetRows(), true), SHEET_STYLE);
    XLSX.utils.book_append_sheet(wb, simpleSheet(
      [["الحلقة", 12], ["العنوان", 34], ["المدة/المشاهد", 18], ["الخلفيات المستخدمة", 40],
       ["الكابشنات بالترتيب", 60], ["كارت الدرس", 30]], episodesRows(series, rows), true), SHEET_EPISODES);
    XLSX.utils.book_append_sheet(wb, simpleSheet(
      [["القاعدة", 26], ["القيمة", 60], ["ملاحظة", 60]], rulesRows(series), true), SHEET_RULES);
    wb.Workbook = { Views: [{ RTL: true }] };
    return wb;
  }

  function writeArrayBuffer(series, rows) {
    var wb = buildWorkbook(series, rows);
    return XLSX.write(wb, { bookType: "xlsx", type: "array", compression: true });
  }

  root.SPS_SHEET = {
    SHEET_MAIN: SHEET_MAIN,
    SHEET_STYLE: SHEET_STYLE,
    SHEET_EPISODES: SHEET_EPISODES,
    SHEET_RULES: SHEET_RULES,
    HEADERS: HEADERS,
    value: value,
    buildWorkbook: buildWorkbook,
    writeArrayBuffer: writeArrayBuffer,
    styleSheetRows: styleSheetRows,
    episodesRows: episodesRows,
    rulesRows: rulesRows
  };
})(typeof window !== "undefined" ? window : globalThis);
