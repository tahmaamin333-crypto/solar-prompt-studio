/* مسوّدة سلسلة جديدة (١٢ حلقة × ٦ مشاهد) — نقل لـ src/sps/scaffold.py */
(function (root) {
  "use strict";
  var C = root.SPS_CONFIG;

  var CAPTION_HINTS = [
    "الكابشن الأول: خطف انتباه بسؤال",
    "تعريف الفكرة في جملة",
    "مثال من الواقع",
    "الرقم أو المعادلة",
    "الغلط الشائع",
    "الخلاصة والوصل للحلقة اللي بعدها"
  ];

  function scenes(episodeIndex, total) {
    var out = [];
    for (var si = 1; si <= C.SERIES_RULES.scenes_per_episode; si++) {
      // ملاحظة: scaffold.py بيحط آخر مشهد في آخر حلقة role=outro،
      // والأداة نفسها بترفض أي outro (القاعدة: مفيش كارت نهاية).
      // عشان المسوّدة تبقى صالحة للبناء، بنخليها "scene" زي باقي المشاهد.
      var role = (episodeIndex === 1 && si === 1) ? "intro" : "scene";
      out.push({
        role: role,
        preset: si === 1 ? "hook" : "explain",
        bg: "control_room",
        hud: ["hud_dashboard", "holo_bars"],
        caption: CAPTION_HINTS[si - 1],
        action: "TODO: اكتب اللي بيحصل في المشهد بالتفصيل (الحركة، العنصر الحقيقي، الهولوجرام)",
        ends_on: "TODO: آخر فريم بيوصل إزاي للمشهد اللي بعده"
      });
    }
    return out;
  }

  function scaffold(seriesTitle) {
    var total = C.SERIES_RULES.episodes_per_series;
    var episodes = [];
    for (var i = 1; i <= total; i++) {
      episodes.push({
        number: i,
        title: "الحلقة " + i + ": TODO",
        topic: "TODO: موضوع الحلقة",
        lesson_no: (i < 10 ? "0" + i : String(i)),
        card_title: "TODO: عنوان كارت الدرس",
        scenes: scenes(i, total)
      });
    }
    return {
      series: {
        title: seriesTitle,
        channel: "شمس النيل",
        presenter: "أمين",
        wardrobe_default: "A",
        scene_seconds: 10,
        episodes_per_series: total,
        scenes_per_episode: C.SERIES_RULES.scenes_per_episode
      },
      episodes: episodes
    };
  }

  root.SPS_SCAFFOLD = { scaffold: scaffold, CAPTION_HINTS: CAPTION_HINTS };
})(typeof window !== "undefined" ? window : globalThis);
