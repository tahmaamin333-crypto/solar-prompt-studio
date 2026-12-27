# -*- coding: utf-8 -*-
"""التخطيط: ترتيب المشاهد، المدد، مقدمة/نهاية السلسلة، والتسليم بين المشاهد."""

from __future__ import annotations

from dataclasses import dataclass, field

from . import config, labels, prompt
from .schema import ContentError, EpisodeSpec, SceneSpec, SeriesSpec

INTRO_SECONDS = 10.0


@dataclass
class PlannedScene:
    row_no: int = 0
    episode_index: int = 0
    episode_number: object = ""
    episode_title: str = ""
    topic: str = ""
    lesson_no: str = ""
    card_title: str = ""
    role: str = "scene"
    scene_index: int = 0
    scenes_in_episode: int = 0
    seconds: float = 0.0
    time_in: float = 0.0
    time_out: float = 0.0
    wardrobe: str = ""
    wardrobe_text: str = ""
    bg: str = ""
    bg_text: str = ""
    hud: list = field(default_factory=list)
    hud_ar: str = ""
    camera: str = ""
    lighting: str = ""
    mood: str = ""
    sfx: list = field(default_factory=list)
    shot: str = ""
    presenter: bool = True
    caption: str = ""
    action: str = ""
    ends_on: str = ""
    handoff: str = ""
    phone_placement: str = ""
    wardrobe_note: str = ""
    lesson_text: str = ""
    prompt: str = ""


def _resolve(scene: SceneSpec) -> dict:
    preset = config.PRESETS[scene.preset]
    return {
        "shot": scene.shot or preset["shot"],
        "camera": scene.camera or preset["camera"],
        "lighting": scene.lighting or preset["lighting"],
        "mood": scene.mood or preset["mood"],
        "sfx": list(scene.sfx if scene.sfx else preset["sfx"]),
        "presenter": scene.presenter if scene.presenter is not None else preset["presenter"],
    }


def _synthetic_intro(series: SeriesSpec, episode: EpisodeSpec) -> SceneSpec:
    first = episode.scenes[0]
    return SceneSpec(
        preset="hook",
        bg=first.bg,
        hud=["holo_ring", "particles", "hud_dashboard"],
        caption=f"١٢ حلقة… نبدأ من الأول: {series.title}",
        action=(
            "a fast ten-second montage of the series' three key visuals — the "
            "presenter turning to camera on the solar array, a panel surface in "
            "close-up and one hologram reveal — cut on the beat, ending on him "
            "looking straight into the lens"
        ),
        ends_on="the presenter facing camera, hologram rings still spinning, panel rows behind him",
        role="intro",
        seconds=INTRO_SECONDS,
    )


def _mmss(seconds: float) -> str:
    m = int(seconds // 60)
    s = seconds - m * 60
    return f"{m:02d}:{s:04.1f}"


def plan(series: SeriesSpec) -> list[PlannedScene]:
    rows: list[PlannedScene] = []
    rules = config.SERIES_RULES
    scene_seconds = float(series.meta.get("scene_seconds", rules["scene_seconds"]))
    row_no = 0
    prev_end = ""
    prev_episode = 0

    for ei, episode in enumerate(series.episodes, start=1):
        scenes = list(episode.scenes)
        if ei == 1 and not any(s.role == "intro" for s in scenes):
            scenes.insert(0, _synthetic_intro(series, episode))

        if len(scenes) != rules["scenes_per_episode"]:
            raise ContentError(
                f"الحلقة «{episode.title}» بقيت {len(scenes)} مشهد بعد إضافة "
                f"المقدمة/النهاية، ولازم {rules['scenes_per_episode']} بالظبط. "
                "شيل مشهد من الحلقة دي."
            )

        cursor = 0.0
        for si, scene in enumerate(scenes, start=1):
            row_no += 1
            res = _resolve(scene)
            secs = float(scene.seconds or scene_seconds)

            if row_no == 1:
                handoff = (
                    "cold open: this is the first frame of the series, so it already "
                    "carries the whole look (palette, caption style, phone plate, HUD language)"
                )
            elif si == 1:
                handoff = (
                    f"first clip of episode {ei}: it picks up the final frame of "
                    f"episode {ei - 1} — {prev_end or 'same camera position and wardrobe'} — "
                    "so the two episodes cut together with no jump"
                )
            else:
                handoff = (
                    "opens exactly where the previous clip ended — "
                    f"{prev_end or 'same camera position, same wardrobe, same light'} — "
                    "same glass panels and particles still in frame, no jump in "
                    "position, wardrobe or light direction"
                )

            row = PlannedScene(
                row_no=row_no,
                episode_index=ei,
                episode_number=episode.number,
                episode_title=episode.title,
                topic=episode.topic or episode.title,
                lesson_no=episode.lesson_no or f"{ei:02d}",
                card_title=episode.card_title or episode.title,
                role=scene.role,
                scene_index=si,
                scenes_in_episode=len(scenes),
                seconds=secs,
                time_in=cursor,
                time_out=cursor + secs,
                wardrobe=scene.wardrobe or episode.wardrobe,
                wardrobe_text=config.WARDROBE[scene.wardrobe or episode.wardrobe],
                wardrobe_note=scene.wardrobe_note,
                bg=scene.bg,
                bg_text=config.BACKGROUNDS[scene.bg],
                hud=list(scene.hud),
                hud_ar="، ".join(labels.HUD_AR[h] for h in scene.hud) or "بدون HUD",
                camera=res["camera"],
                lighting=res["lighting"],
                mood=res["mood"],
                sfx=res["sfx"],
                shot=res["shot"],
                presenter=res["presenter"],
                caption=scene.caption,
                action=scene.action,
                ends_on=scene.ends_on,
                handoff=handoff,
                phone_placement=config.PHONE_PLATE_PLACEMENT.get(scene.bg, "a metal surface in frame"),
                lesson_text=(
                    f"الدرس رقم {prompt.to_arabic_digits(str(episode.lesson_no or '01'))}"
                    if row_no == 1
                    else ""
                ),
            )
            row.prompt = prompt.build(row)
            rows.append(row)

            cursor += secs
            prev_end = scene.ends_on
            prev_episode = ei

        if abs(cursor - rules["episode_seconds"]) > 0.5:
            raise ContentError(
                f"الحلقة «{episode.title}» طلعت {cursor:.1f} ثانية، ولازم "
                f"{rules['episode_seconds']} (٦ مشاهد × ١٠ ثواني)"
            )

    return rows


def episode_summary(rows: list[PlannedScene], series: SeriesSpec) -> list[dict]:
    out = []
    for ei, episode in enumerate(series.episodes, start=1):
        ep_rows = [r for r in rows if r.episode_index == ei]
        out.append(
            {
                "index": ei,
                "number": episode.number,
                "title": episode.title,
                "topic": episode.topic,
                "lesson_no": episode.lesson_no,
                "card_title": episode.card_title,
                "wardrobe": episode.wardrobe,
                "scenes": len(ep_rows),
                "seconds": round(sum(r.seconds for r in ep_rows), 1),
                "backgrounds": "، ".join(dict.fromkeys(labels.BG_AR[r.bg] for r in ep_rows)),
                "captions": [r.caption for r in ep_rows],
            }
        )
    return out
