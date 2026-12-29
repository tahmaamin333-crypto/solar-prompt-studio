/* مولّد سلسلة جديدة (١٢ حلقة × ٦ مشاهد) — بيفكّك الموضوع لمحتوى حقيقي مش TODO */
(function (root) {
  "use strict";
  var C = root.SPS_CONFIG;
  var TOPICS = root.SPS_TOPICS;

  /* ستة مشاهد لكل حلقة: ترتيب بصري ثابت زي السلسلة الأصلية */
  var SLOT_PRESET = ["hook", "explain", "macro", "gesture", "compare", "field"];
  var SLOT_WARDROBE = ["A", "E", "A", "H", "B", "A"];
  var SLOT_HUD = [
    ["holo_ring", "particles"],
    ["hud_dashboard", "numeric_readout"],
    ["exploded_view", "datasheet_panel"],
    ["calculator_holo", "numeric_readout"],
    ["twin_devices", "holo_bars"],
    ["flow_diagram", "hud_dashboard"]
  ];
  var SLOT_BG = ["control_room", "control_room", "device_macro", "workshop", "control_room", "rooftop_villa"];

  var WARDROBE_NOTE = {
    A: "مشهد ميداني — لبس شغل وخوذة",
    B: "مقارنة/كشف بطولي — البدلة السودا بالنيون",
    C: "شغل ميداني باليونيفورم الأبيض",
    E: "شرح في غرفة التحكم — جاكيت تقني رمادي",
    H: "داخل البيت/على المكتب — بولو من غير خوذة"
  };

  var SLOT_ACTION = [
    "he stands beside {prop}, sets one hand on it and turns to camera, then opens his palm as the first hologram ignites over it",
    "he draws {key} in the air with both hands and it assembles as a glowing hologram between him and the lens",
    "extreme macro on {prop}: a real hand turns it so the metal catches the light while the overlay traces its parts one by one",
    "he works the numbers on {prop} — a real probe in one hand and a holographic readout in the other as the figure counts up",
    "two versions of {prop} sit on lit pedestals; he points from the wrong one to the right one and the bars split apart",
    "he walks to the installed system, traces the path with one finger and turns to the lens for the handoff"
  ];

  var SLOT_ENDS = [
    "he faces the lens with {prop} still in frame and the rings spinning",
    "the hologram holds between his hands with {key} legible in the frame",
    "the overlay locks on the part while {prop} is still in his hand",
    "the readout settles on the final number with his hand still on the probe",
    "the right version of {prop} stays lit while the wrong one dims",
    "he turns his shoulder to the system with {prop} behind him and the flow lines still running"
  ];

  /* خلفيات افتراضية لكل نوع موضوع */
  var PROFILE_BG = {
    batteries: ["battery_bank", "control_room", "device_macro", "workshop", "battery_bank", "rooftop_villa"],
    inverters: ["inverter_wall", "control_room", "device_macro", "workshop", "control_room", "inverter_wall"],
    loads: ["home_living", "bill_table", "utility_meter", "workshop", "control_room", "rooftop_villa"],
    "الألواح الشمسية": ["roof_install", "control_room", "panel_close", "workshop", "control_room", "solar_farm_golden"],
    "منظم الشحن": ["inverter_wall", "control_room", "device_macro", "workshop", "control_room", "rooftop_villa"]
  };

  var STOP_PREFIX = ["سلسلة", "موضوع", "عن", "فى", "في", "حول"];

  function normalize(text) {
    return String(text || "")
      .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ؤ/g, "و")
      .replace(/ئ/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/[^\p{L}\p{N} ]/gu, " ")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }

  function cleanTopic(text) {
    var out = String(text || "").replace(/\s+/g, " ").trim();
    out = out.replace(/^[«"'\-–—:،.]+|[«"'\-–—:،.]+$/g, "").trim();
    var changed = true;
    while (changed) {
      changed = false;
      for (var i = 0; i < STOP_PREFIX.length; i++) {
        var w = STOP_PREFIX[i];
        if (out.indexOf(w) === 0 && /^[\s:،.\-–—]/.test(out.slice(w.length))) {
          out = out.slice(w.length).replace(/^[\s:،.\-–—]+/, "").trim();
          changed = true;
        }
      }
    }
    return out.replace(/^[«"'\-–—:،.]+|[«"'\-–—:،.]+$/g, "").trim();
  }

  function matchProfile(topic) {
    var n = normalize(topic);
    var best = null, bestScore = 0;
    (TOPICS.PROFILES || []).forEach(function (p) {
      var score = 0;
      (p.keys || []).forEach(function (k) {
        var key = normalize(k);
        if (key && n.indexOf(key) !== -1) score = Math.max(score, key.length);
      });
      if (score > bestScore) { bestScore = score; best = p; }
    });
    return best;
  }

  function fill(template, vars) {
    return String(template || "").replace(/\{([A-Za-z]+)\}/g, function (m, name) {
      return vars[name] !== undefined ? vars[name] : m;
    });
  }

  function englishLabel(topic, profile) {
    if (profile && profile.en) return profile.en;
    return "component of «" + topic + "»";
  }

  function sceneFor(slot, ep, vars, bgs) {
    var i = slot - 1;
    var action = fill(SLOT_ACTION[i], vars);
    var ends = fill(SLOT_ENDS[i], vars);
    return {
      role: "scene",
      preset: SLOT_PRESET[i],
      bg: (ep.v && ep.v.bgs && ep.v.bgs[i]) || bgs[i] || SLOT_BG[i],
      hud: ((ep.v && ep.v.huds && ep.v.huds[i]) || SLOT_HUD[i]).slice(),
      caption: ep.caps[i],
      action: action,
      ends_on: ends,
      wardrobe: SLOT_WARDROBE[i],
      wardrobe_note: WARDROBE_NOTE[SLOT_WARDROBE[i]] || ""
    };
  }

  function buildEpisodes(topic, profile) {
    var stages = TOPICS.GENERIC_STAGES;
    var eps = [];
    for (var i = 0; i < stages.length; i++) {
      var base = stages[i];
      var over = profile && profile.episodes ? profile.episodes[i] : null;
      var en = englishLabel(topic, profile);
      var vars = { T: topic, EN: en };
      var prop = fill(over && over.prop ? over.prop : base.prop, vars);
      var key = fill(over && over.key ? over.key : base.key, vars);
      var caps = (over && over.caps ? over.caps : base.caps).map(function (c) {
        return fill(c, vars);
      });
      eps.push({
        t: fill(over && over.t ? over.t : base.t, vars),
        p: fill(over && over.p ? over.p : base.p, vars),
        c: fill(over && over.c ? over.c : base.c, vars),
        prop: prop,
        key: key,
        caps: caps,
        v: (over && over.v) || (base && base.v) || null
      });
    }
    return eps;
  }

  function generate(topicText) {
    var topic = cleanTopic(topicText);
    if (!topic) throw new Error("اكتب موضوع السلسلة الأول");
    var profile = matchProfile(topic);
    var eps = buildEpisodes(topic, profile);
    var bgs = (profile && (PROFILE_BG[profile.id] || PROFILE_BG[profile.label])) || SLOT_BG;

    var total = C.SERIES_RULES.episodes_per_series;
    var episodes = eps.map(function (ep, idx) {
      var number = idx + 1;
      var vars = { prop: ep.prop, key: ep.key };
      var scenes = [];
      for (var s = 1; s <= C.SERIES_RULES.scenes_per_episode; s++) {
        scenes.push(sceneFor(s, ep, vars, bgs));
      }
      if (number === 1) scenes[0].role = "intro";
      return {
        number: number,
        title: ep.t,
        topic: ep.p,
        lesson_no: (number < 10 ? "0" + number : String(number)),
        card_title: ep.c,
        wardrobe: "A",
        scenes: scenes
      };
    });

    var data = {
      series: {
        title: topic,
        channel: "شمس النيل",
        presenter: "أمين",
        wardrobe_default: "A",
        scene_seconds: C.SERIES_RULES.scene_seconds,
        episodes_per_series: total,
        scenes_per_episode: C.SERIES_RULES.scenes_per_episode
      },
      episodes: episodes
    };

    return {
      data: data,
      meta: {
        topic: topic,
        profile: profile ? profile.id : "generic",
        profileLabel: profile ? profile.label : "قوس تعليمي عام"
      }
    };
  }

  root.SPS_SCAFFOLD = {
    generate: generate,
    scaffold: function (topic) { return generate(topic).data; },
    cleanTopic: cleanTopic,
    matchProfile: matchProfile,
    normalize: normalize,
    SLOT_PRESET: SLOT_PRESET,
    SLOT_WARDROBE: SLOT_WARDROBE
  };
})(typeof window !== "undefined" ? window : globalThis);
