# -*- coding: utf-8 -*-
"""مولّد مسوّدة ملف محتوى (scaffold) لسلسلة من ١٢ حلقة."""

from __future__ import annotations

import json

from . import config

CAPTION_HINTS = [
    "الكابشن الأول: خطف انتباه بسؤال",
    "تعريف الفكرة في جملة",
    "مثال من الواقع",
    "الرقم أو المعادلة",
    "الغلط الشائع",
    "الخلاصة والوصل للحلقة اللي بعدها",
]


def _scenes(episode_index: int, total: int) -> list[dict]:
    scenes = []
    for si in range(1, config.SERIES_RULES["scenes_per_episode"] + 1):
        role = "scene"
        if episode_index == 1 and si == 1:
            role = "intro"
        if episode_index == total and si == config.SERIES_RULES["scenes_per_episode"]:
            role = "outro"
        scenes.append(
            {
                "role": role,
                "preset": "hook" if si == 1 else "explain",
                "bg": "control_room",
                "hud": ["hud_dashboard", "holo_bars"],
                "caption": CAPTION_HINTS[si - 1],
                "action": "TODO: اكتب اللي بيحصل في المشهد بالتفصيل (الحركة، العنصر الحقيقي، الهولوجرام)",
                "ends_on": "TODO: آخر فريم بيوصل إزاي للمشهد اللي بعده",
            }
        )
    return scenes


def scaffold(series_title: str) -> dict:
    total = config.SERIES_RULES["episodes_per_series"]
    episodes = [
        {
            "number": i,
            "title": f"الحلقة {i}: TODO",
            "topic": "TODO: موضوع الحلقة",
            "lesson_no": f"{i:02d}",
            "card_title": "TODO: عنوان كارت الدرس",
            "scenes": _scenes(i, total),
        }
        for i in range(1, total + 1)
    ]
    return {
        "series": {
            "title": series_title,
            "channel": "شمس النيل",
            "presenter": "أمين",
            "wardrobe_default": "A",
            "scene_seconds": 10,
            "episodes_per_series": total,
            "scenes_per_episode": config.SERIES_RULES["scenes_per_episode"],
        },
        "episodes": episodes,
    }


def write_scaffold(path: str, series_title: str) -> str:
    with open(path, "w", encoding="utf-8") as fh:
        json.dump(scaffold(series_title), fh, ensure_ascii=False, indent=2)
    return path
