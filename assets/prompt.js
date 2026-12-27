/* تجميع البرومبت الإنجليزي — نقل حرفي لـ src/sps/prompt.py */
(function (root) {
  "use strict";
  var C = root.SPS_CONFIG;

  var AR_DIGITS = { "0": "٠", "1": "١", "2": "٢", "3": "٣", "4": "٤", "5": "٥", "6": "٦", "7": "٧", "8": "٨", "9": "٩" };

  function toArabicDigits(text) {
    return String(text).replace(/[0-9]/g, function (d) { return AR_DIGITS[d]; });
  }

  function hudText(keys) {
    if (!keys || !keys.length) return "minimal holographic overlay, only the caption and the phone plate";
    return keys.map(function (k) { return C.HUD[k]; }).join("; ");
  }

  function focus(action, limit) {
    limit = limit || 90;
    var text = String(action || "").split(";")[0].split(" — ")[0].trim().replace(/\.+$/, "");
    if (text.length > limit) {
      var cut = text.slice(0, limit);
      var idx = cut.lastIndexOf(" ");
      text = (idx >= 0 ? cut.slice(0, idx) : cut) + "…";
    }
    return text ? text.charAt(0).toLowerCase() + text.slice(1) : "the key action of the shot";
  }

  function beats(row) {
    var times = C.BEAT_TIMES;
    var hud1 = row.hud && row.hud.length
      ? (C.HUD_SHORT[row.hud[0]] || "the holographic overlay")
      : "the holographic overlay";
    var f = focus(row.action);
    var plan;

    if (row.role === "outro") {
      plan = [
        ["the end card assembles out of light, the lesson number scaling up from zero", "digital_ignition, sub_boom"],
        ["a light sweep crosses the glass while particles drift toward camera", "whoosh, ui_ticks"],
        ["the Arabic title types in under the number, letter by letter", "ui_ticks"],
        ["the number pulses once and its bloom expands past the card edge", "sub_boom"],
        ["the twelve-episode list fades in small beneath the card", "ui_ticks, riser"],
        ["everything holds for the last frame, the bloom dipping to black", "riser_tail, impact"]
      ];
    } else if (row.presenter) {
      plan = [
        ["he enters frame from camera left as the push-in lands on him and settles at eye level", "whoosh, step, sub_boom"],
        ["he turns his shoulder to the hologram and the first panel ignites between him and camera", "digital_ignition, ui_ticks"],
        ["he sweeps an open hand through the overlay — the hologram re-forms around his fingers with " + hud1 + " at its centre", "ui_ticks, zap"],
        ["the reveal lands with " + hud1 + " at the centre of frame — numbers count up and bars climb while he keeps moving", "counter_clicks, riser"],
        ["he points at the object, then straight at the lens, shifting his weight to the other foot", "impact, whoosh"],
        ["the caption locks in, he holds the look for one beat as the frame settles", "sub_boom"]
      ];
    } else {
      plan = [
        ["the camera orbits the real object, dust drifting through the light", "whoosh, sub_boom"],
        ["a real hand enters frame and turns the object so the metal catches the light", "step, ui_ticks"],
        ["the hologram ignites around it with " + hud1 + " spreading across the surface", "digital_ignition, zap"],
        ["the overlay data counts up while the camera keeps orbiting", "counter_clicks, riser"],
        ["the object is set down, a light sweep crossing its face", "impact, whoosh"],
        ["hold on the final detail as the particles settle", "riser_tail"]
      ];
    }

    return times.map(function (t, i) { return [t, plan[i][0], plan[i][1]]; });
  }

  function beatSheet(row) {
    return beats(row).map(function (b) {
      return b[0] + "s — " + b[1] + " [SFX: " + b[2] + "]";
    }).join(" | ");
  }

  function plate(row) {
    return C.PHONE_PLATE.replace("{placement}", C.PHONE_PLATE_PLACEMENT[row.bg] || "a metal surface in frame");
  }

  function build(row) {
    var head = "VERTICAL 9:16 CINEMATIC CLIP — " + row.seconds.toFixed(1) + " s, " +
      C.SERIES_RULES.fps + " fps, " + C.SERIES_RULES.resolution +
      ", photoreal, high detail. Episode " + row.episode_index + "/" + C.SERIES_RULES.episodes_per_series +
      " «" + row.episode_title + "» — clip " + row.scene_index + "/" + C.SERIES_RULES.scenes_per_episode + ". " +
      (row.role === "outro" ? "END CARD" : row.shot);

    var body;
    if (row.role === "outro") {
      body = "GRAPHIC END CARD: " + C.HUD.lesson_card + ". The number «" +
        (toArabicDigits(row.lesson_no) || "—") + "» is the hero of the frame, " +
        "glowing white-cyan with a soft bloom; above it the small Arabic line " +
        "«الدرس رقم» and below it the Arabic title «" + row.card_title + "». " +
        "A slow light sweep crosses the glass, fine particles drift, and the " +
        "series' solar-array silhouette sits softly out of focus behind the card." +
        " BEAT SHEET (second by second): " + beatSheet(row) + "." +
        " " + C.HOLOGRAM_MOTION + "." +
        plate(row) + ".";
    } else {
      var who;
      if (row.presenter) {
        who = "CHARACTER: " + C.CHARACTER + "; " + C.CHARACTER_LOCK + ". " +
          "WARDROBE: " + row.wardrobe_text + ".";
      } else {
        who = "CHARACTER: the presenter is not in frame for this insert shot; his " +
          "voice-over continues over the visual.";
      }
      var lesson = row.lesson_text
        ? " " + C.LESSON_NUMBER_RULE.replace("{text}", row.lesson_text) + "."
        : "";
      body = who + " " + C.WARDROBE_POLICY + ". ACTION: " + row.action + ". " +
        "BEAT SHEET (second by second, a clear move in every beat, never a still " +
        "frame): " + beatSheet(row) + ". BACKGROUND: " + row.bg_text + ". " +
        "HUD / HOLOGRAM: " + hudText(row.hud) + ". " + C.HOLOGRAM_REALISM + ". " +
        plate(row) + ". " + C.HOLOGRAM_MOTION + "." + lesson;
    }

    var caption = row.caption
      ? " ON-SCREEN CAPTION (burned-in Arabic, Egyptian dialect, lower third): " +
        "«" + row.caption + "» — " + C.CAPTION_STYLE + "."
      : "";

    var tail = " CAMERA: " + C.CAMERA[row.camera] + ". " + C.CAMERA_MOTION_RULE + ". " +
      "LIGHTING: " + C.LIGHTING[row.lighting] + ". " +
      "MOOD: " + C.MOOD[row.mood] + ". " +
      "AUDIO: " + row.sfx.map(function (s) { return C.SFX[s]; }).join("; ") + ". " +
      C.VOICE + ". " + C.DIALECT + ".";
    var continuity = " CONTINUITY: " + row.handoff + ".";
    var tone = " " + C.TONE + ".";
    var negative = " NEGATIVE: " + C.NEGATIVE_PROMPT + ".";
    return head + ". " + body + caption + tail + continuity + tone + negative;
  }

  function compact(row) {
    var who = row.presenter
      ? C.CHARACTER.split(", ")[0] + ", " + row.wardrobe_text
      : "insert shot, presenter off-frame, his voice-over continues";
    var hud = row.hud.slice(0, 2).map(function (k) { return C.HUD[k].split(",")[0]; }).join("; ");
    return "Vertical 9:16, " + Math.round(row.seconds) + "s, " + row.shot + ". " + who + ". " +
      "Action: " + row.action + ". Background: " + row.bg_text.split(":")[0] + ". " +
      "Holograms over real objects: " + hud + ". " +
      "Burned-in Egyptian-Arabic caption lower third: «" + row.caption + "». " +
      "Camera: " + C.CAMERA[row.camera] + ". Light: " + C.LIGHTING[row.lighting] + ". " +
      "Phone plate " + C.PHONE_NUMBER + " legible and static on " +
      (C.PHONE_PLATE_PLACEMENT[row.bg] || "a metal surface") + ". " +
      "Beats: " + beats(row).map(function (b) { return b[0] + " " + b[1].split(" — ")[0] + " (" + b[2] + ")"; }).join("; ") + ". " +
      "Camera always moving, hologram always animating. " +
      "Continuity: " + row.handoff + ". Photoreal, real components, no flat graphics.";
  }

  root.SPS_PROMPT = {
    toArabicDigits: toArabicDigits,
    hudText: hudText,
    focus: focus,
    beats: beats,
    beatSheet: beatSheet,
    build: build,
    compact: compact
  };
})(typeof window !== "undefined" ? window : globalThis);
