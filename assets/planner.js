/* قراءة ملف المحتوى، التحقق، والتخطيط — نقل حرفي لـ src/sps/schema.py + planner.py */
(function (root) {
  "use strict";
  var C = root.SPS_CONFIG, L = root.SPS_LABELS, P = root.SPS_PROMPT;

  function ContentError(msg) {
    var e = new Error(msg);
    e.name = "ContentError";
    return e;
  }

  function hasLatin(text) {
    return /[a-zA-Z]/.test(String(text));
  }

  function parseScene(raw, where) {
    var preset = raw.preset || "explain";
    if (!C.PRESETS[preset]) {
      throw ContentError("preset غير معروف «" + preset + "» في " + where + ". المتاح: " + Object.keys(C.PRESETS).join(", "));
    }
    if (!raw.bg) throw ContentError("ناقص الحقل «bg» في " + where);
    if (!C.BACKGROUNDS[raw.bg]) {
      throw ContentError("خلفية غير معروفة «" + raw.bg + "» في " + where + ". المتاح: " + Object.keys(C.BACKGROUNDS).join(", "));
    }
    var hud = raw.hud || [];
    hud.forEach(function (h) {
      if (!C.HUD[h]) throw ContentError("عنصر HUD غير معروف «" + h + "» في " + where);
    });
    [["camera", C.CAMERA, "حركة كاميرا"], ["lighting", C.LIGHTING, "إضاءة"], ["mood", C.MOOD, "مزاج"]].forEach(function (pair) {
      var v = raw[pair[0]];
      if (v && !pair[1][v]) throw ContentError(pair[2] + " غير معروفة «" + v + "» في " + where);
    });
    (raw.sfx || []).forEach(function (s) {
      if (!C.SFX[s]) throw ContentError("مؤثر صوتي غير معروف «" + s + "» في " + where);
    });
    if (raw.caption && hasLatin(raw.caption)) {
      throw ContentError("الكابشن لازم يكون عربي بالكامل في " + where + ": «" + raw.caption + "»");
    }
    return {
      preset: preset,
      bg: raw.bg,
      hud: hud.slice(),
      caption: raw.caption || "",
      action: raw.action || "",
      camera: raw.camera || null,
      lighting: raw.lighting || null,
      mood: raw.mood || null,
      sfx: raw.sfx || null,
      shot: raw.shot || null,
      presenter: (raw.presenter === undefined ? null : raw.presenter),
      ends_on: raw.ends_on || "",
      role: raw.role || "scene",
      seconds: (raw.seconds === undefined ? null : raw.seconds),
      wardrobe: raw.wardrobe || "",
      wardrobe_note: raw.wardrobe_note || ""
    };
  }

  function load(raw) {
    var meta = raw.series || {};
    if (!meta.title) throw ContentError("ناقص الحقل «title» في series");
    var series = {
      title: meta.title,
      channel: meta.channel || "",
      presenter: meta.presenter || "",
      wardrobe_default: meta.wardrobe_default || "A",
      meta: meta,
      episodes: []
    };
    if (!C.WARDROBE[series.wardrobe_default]) {
      throw ContentError("لبس افتراضي غير معروف: " + series.wardrobe_default);
    }
    var eps = raw.episodes || [];
    if (!eps.length) throw ContentError("مفيش أي حلقة (episodes) في الملف");

    eps.forEach(function (eraw, i) {
      var where = "الحلقة " + (i + 1);
      if (!eraw.title) throw ContentError("ناقص الحقل «title» في " + where);
      var episode = {
        number: (eraw.number === undefined ? i + 1 : eraw.number),
        title: eraw.title,
        topic: eraw.topic || "",
        lesson_no: String(eraw.lesson_no === undefined ? "" : eraw.lesson_no),
        card_title: eraw.card_title || eraw.title,
        wardrobe: eraw.wardrobe || series.wardrobe_default,
        scenes: []
      };
      if (!C.WARDROBE[episode.wardrobe]) throw ContentError("لبس غير معروف «" + episode.wardrobe + "» في " + where);
      var scenes = eraw.scenes || [];
      if (!scenes.length) throw ContentError(where + ": مفيهاش مشاهد");
      scenes.forEach(function (sraw, j) {
        var scene = parseScene(sraw, where + " / مشهد " + (j + 1));
        if (scene.wardrobe && !C.WARDROBE[scene.wardrobe]) {
          throw ContentError("لبس غير معروف «" + scene.wardrobe + "» في " + where + " / مشهد " + (j + 1));
        }
        episode.scenes.push(scene);
      });
      series.episodes.push(episode);
    });

    validate(series);
    return series;
  }

  function validate(series) {
    var rules = C.SERIES_RULES;
    if (series.episodes.length !== rules.episodes_per_series) {
      throw ContentError("السلسلة فيها " + series.episodes.length + " حلقة، ولازم " + rules.episodes_per_series);
    }
    var intro = 0, outro = 0;
    series.episodes.forEach(function (e) {
      e.scenes.forEach(function (s) {
        if (s.role === "intro") intro++;
        if (s.role === "outro") outro++;
      });
    });
    if (intro > rules.intro_per_series) throw ContentError("في " + intro + " مقدمة، ولازم مقدمة واحدة للسلسلة");
    if (outro > rules.outro_per_series) {
      throw ContentError("القاعدة: مفيش كارت نهاية ولا مشهد نهاية. شيل مشهد النهاية (" + outro + " موجود)");
    }
    series.episodes.forEach(function (episode, i) {
      if (episode.scenes.length !== rules.scenes_per_episode) {
        throw ContentError("الحلقة «" + episode.title + "» فيها " + episode.scenes.length + " مشهد، ولازم " + rules.scenes_per_episode + " مشاهد × ١٠ ثواني");
      }
      episode.scenes.forEach(function (scene, j) {
        if (scene.role === "intro" && !(i === 0 && j === 0)) {
          throw ContentError("مقدمة السلسلة لازم تكون أول مشهد في الحلقة الأولى");
        }
        if (scene.role === "scene" && !scene.caption) {
          throw ContentError("مشهد في «" + episode.title + "» مفيهوش كابشن عربي");
        }
      });
    });
  }

  function resolve(scene) {
    var preset = C.PRESETS[scene.preset];
    return {
      shot: scene.shot || preset.shot,
      camera: scene.camera || preset.camera,
      lighting: scene.lighting || preset.lighting,
      mood: scene.mood || preset.mood,
      sfx: (scene.sfx && scene.sfx.length ? scene.sfx : preset.sfx).slice(),
      presenter: (scene.presenter === null || scene.presenter === undefined) ? preset.presenter : scene.presenter
    };
  }

  function syntheticIntro(series, episode) {
    var first = episode.scenes[0];
    return {
      preset: "hook",
      bg: first.bg,
      hud: ["holo_ring", "particles", "hud_dashboard"],
      caption: "١٢ حلقة… نبدأ من الأول: " + series.title,
      action: "a fast ten-second montage of the series' three key visuals — the " +
        "presenter turning to camera on the solar array, a panel surface in " +
        "close-up and one hologram reveal — cut on the beat, ending on him " +
        "looking straight into the lens",
      ends_on: "the presenter facing camera, hologram rings still spinning, panel rows behind him",
      role: "intro",
      seconds: 10.0,
      camera: null, lighting: null, mood: null, sfx: null, shot: null, presenter: null,
      wardrobe: "", wardrobe_note: ""
    };
  }

  function mmss(seconds) {
    var m = Math.floor(seconds / 60);
    var s = seconds - m * 60;
    var sStr = s.toFixed(1);
    while (sStr.length < 4) sStr = "0" + sStr;
    return (m < 10 ? "0" + m : String(m)) + ":" + sStr;
  }

  function plan(series) {
    var rows = [];
    var rules = C.SERIES_RULES;
    var sceneSeconds = Number(series.meta && series.meta.scene_seconds ? series.meta.scene_seconds : rules.scene_seconds);
    var rowNo = 0, prevEnd = "";

    series.episodes.forEach(function (episode, ei0) {
      var ei = ei0 + 1;
      var scenes = episode.scenes.slice();
      var hasIntro = scenes.some(function (s) { return s.role === "intro"; });
      if (ei === 1 && !hasIntro) scenes.unshift(syntheticIntro(series, episode));

      if (scenes.length !== rules.scenes_per_episode) {
        throw ContentError("الحلقة «" + episode.title + "» بقيت " + scenes.length +
          " مشهد بعد إضافة المقدمة/النهاية، ولازم " + rules.scenes_per_episode +
          " بالظبط. شيل مشهد من الحلقة دي.");
      }

      var cursor = 0.0;
      scenes.forEach(function (scene, si0) {
        var si = si0 + 1;
        rowNo += 1;
        var res = resolve(scene);
        var secs = Number(scene.seconds || sceneSeconds);
        var handoff;

        if (rowNo === 1) {
          handoff = "cold open: this is the first frame of the series, so it already " +
            "carries the whole look (palette, caption style, phone plate, HUD language)";
        } else if (si === 1) {
          handoff = "first clip of episode " + ei + ": it picks up the final frame of " +
            "episode " + (ei - 1) + " — " + (prevEnd || "same camera position and wardrobe") + " — " +
            "so the two episodes cut together with no jump";
        } else {
          handoff = "opens exactly where the previous clip ended — " +
            (prevEnd || "same camera position, same wardrobe, same light") + " — " +
            "same glass panels and particles still in frame, no jump in " +
            "position, wardrobe or light direction";
        }

        var wardrobe = scene.wardrobe || episode.wardrobe;
        var lessonNo = episode.lesson_no || (ei < 10 ? "0" + ei : String(ei));
        var row = {
          row_no: rowNo,
          episode_index: ei,
          episode_number: episode.number,
          episode_title: episode.title,
          topic: episode.topic || episode.title,
          lesson_no: lessonNo,
          card_title: episode.card_title || episode.title,
          role: scene.role,
          scene_index: si,
          scenes_in_episode: scenes.length,
          seconds: secs,
          time_in: cursor,
          time_out: cursor + secs,
          wardrobe: wardrobe,
          wardrobe_text: C.WARDROBE[wardrobe],
          wardrobe_note: scene.wardrobe_note,
          bg: scene.bg,
          bg_text: C.BACKGROUNDS[scene.bg],
          hud: scene.hud.slice(),
          hud_ar: scene.hud.map(function (h) { return L.HUD_AR[h]; }).join("، ") || "بدون HUD",
          camera: res.camera,
          lighting: res.lighting,
          mood: res.mood,
          sfx: res.sfx,
          shot: res.shot,
          presenter: res.presenter,
          caption: scene.caption,
          action: scene.action,
          ends_on: scene.ends_on,
          handoff: handoff,
          phone_placement: C.PHONE_PLATE_PLACEMENT[scene.bg] || "a metal surface in frame",
          lesson_text: rowNo === 1 ? "الدرس رقم " + P.toArabicDigits(String(lessonNo || "01")) : ""
        };
        row.prompt = P.build(row);
        row.prompt_short = P.compact(row);
        rows.push(row);

        cursor += secs;
        prevEnd = scene.ends_on;
      });

      if (Math.abs(cursor - rules.episode_seconds) > 0.5) {
        throw ContentError("الحلقة «" + episode.title + "» طلعت " + cursor.toFixed(1) +
          " ثانية، ولازم " + rules.episode_seconds + " (٦ مشاهد × ١٠ ثواني)");
      }
    });

    return rows;
  }

  function episodeSummary(rows, series) {
    return series.episodes.map(function (episode, i) {
      var ei = i + 1;
      var epRows = rows.filter(function (r) { return r.episode_index === ei; });
      var seen = [];
      epRows.forEach(function (r) {
        var t = L.BG_AR[r.bg];
        if (seen.indexOf(t) === -1) seen.push(t);
      });
      var total = 0;
      epRows.forEach(function (r) { total += r.seconds; });
      return {
        index: ei,
        number: episode.number,
        title: episode.title,
        topic: episode.topic,
        lesson_no: episode.lesson_no,
        card_title: episode.card_title,
        wardrobe: episode.wardrobe,
        scenes: epRows.length,
        seconds: Math.round(total * 10) / 10,
        backgrounds: seen.join("، "),
        captions: epRows.map(function (r) { return r.caption; })
      };
    });
  }

  root.SPS_PLANNER = {
    load: load,
    validate: validate,
    plan: plan,
    mmss: mmss,
    episodeSummary: episodeSummary,
    ContentError: ContentError
  };
})(typeof window !== "undefined" ? window : globalThis);
