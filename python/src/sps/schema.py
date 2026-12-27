# -*- coding: utf-8 -*-
"""قراءة ملف المحتوى (lesson content file) والتحقق من بنية السلسلة.

البنية اللي أمين طلبها: سلسلة = ١٢ حلقة، الحلقة = ٦ مشاهد × ١٠ ثواني،
مقدمة واحدة للسلسلة ونهاية واحدة، ومفيش مقدمة/نهاية لكل حلقة.
"""

from __future__ import annotations

import json
from dataclasses import dataclass, field
from typing import Any

from . import config


class ContentError(ValueError):
    """خطأ في ملف المحتوى، برسالة عربية واضحة."""


@dataclass
class SceneSpec:
    preset: str
    bg: str
    hud: list[str] = field(default_factory=list)
    caption: str = ""
    action: str = ""
    camera: str | None = None
    lighting: str | None = None
    mood: str | None = None
    sfx: list[str] | None = None
    shot: str | None = None
    presenter: bool | None = None
    ends_on: str = ""
    role: str = "scene"          # scene | intro
    seconds: float | None = None
    wardrobe: str = ""
    wardrobe_note: str = ""


@dataclass
class EpisodeSpec:
    number: int | str
    title: str
    topic: str = ""
    lesson_no: str = ""
    card_title: str = ""
    wardrobe: str = ""
    scenes: list[SceneSpec] = field(default_factory=list)


@dataclass
class SeriesSpec:
    title: str
    channel: str = ""
    presenter: str = ""
    wardrobe_default: str = "A"
    episodes: list[EpisodeSpec] = field(default_factory=list)
    meta: dict[str, Any] = field(default_factory=dict)


def _need(d: dict, key: str, where: str) -> Any:
    if key not in d or d[key] in (None, ""):
        raise ContentError(f"ناقص الحقل «{key}» في {where}")
    return d[key]


def _has_latin_letters(text: str) -> bool:
    return any("a" <= ch.lower() <= "z" for ch in text)


def _parse_scene(raw: dict, where: str) -> SceneSpec:
    preset = raw.get("preset", "explain")
    if preset not in config.PRESETS:
        raise ContentError(
            f"preset غير معروف «{preset}» في {where}. المتاح: {', '.join(config.PRESETS)}"
        )
    bg = _need(raw, "bg", where)
    if bg not in config.BACKGROUNDS:
        raise ContentError(
            f"خلفية غير معروفة «{bg}» في {where}. المتاح: {', '.join(config.BACKGROUNDS)}"
        )
    hud = raw.get("hud", [])
    for h in hud:
        if h not in config.HUD:
            raise ContentError(f"عنصر HUD غير معروف «{h}» في {where}")
    for key, table, label in (
        ("camera", config.CAMERA, "حركة كاميرا"),
        ("lighting", config.LIGHTING, "إضاءة"),
        ("mood", config.MOOD, "مزاج"),
    ):
        value = raw.get(key)
        if value and value not in table:
            raise ContentError(f"{label} غير معروفة «{value}» في {where}")
    sfx = raw.get("sfx")
    if sfx:
        for s in sfx:
            if s not in config.SFX:
                raise ContentError(f"مؤثر صوتي غير معروف «{s}» في {where}")
    caption = raw.get("caption", "")
    if caption and _has_latin_letters(caption):
        raise ContentError(f"الكابشن لازم يكون عربي بالكامل في {where}: «{caption}»")
    return SceneSpec(
        preset=preset,
        bg=bg,
        hud=list(hud),
        caption=caption,
        action=raw.get("action", ""),
        camera=raw.get("camera"),
        lighting=raw.get("lighting"),
        mood=raw.get("mood"),
        sfx=sfx,
        shot=raw.get("shot"),
        presenter=raw.get("presenter"),
        ends_on=raw.get("ends_on", ""),
        role=raw.get("role", "scene"),
        seconds=raw.get("seconds"),
        wardrobe=raw.get("wardrobe", ""),
        wardrobe_note=raw.get("wardrobe_note", ""),
    )


def load(path: str) -> SeriesSpec:
    with open(path, encoding="utf-8") as fh:
        raw = json.load(fh)

    meta = raw.get("series", {})
    series = SeriesSpec(
        title=_need(meta, "title", "series"),
        channel=meta.get("channel", ""),
        presenter=meta.get("presenter", ""),
        wardrobe_default=meta.get("wardrobe_default", "A"),
        meta=meta,
    )
    if series.wardrobe_default not in config.WARDROBE:
        raise ContentError(f"لبس افتراضي غير معروف: {series.wardrobe_default}")

    episodes_raw = raw.get("episodes") or []
    if not episodes_raw:
        raise ContentError("مفيش أي حلقة (episodes) في الملف")

    for ei, eraw in enumerate(episodes_raw, start=1):
        where = f"الحلقة {ei}"
        episode = EpisodeSpec(
            number=eraw.get("number", ei),
            title=_need(eraw, "title", where),
            topic=eraw.get("topic", ""),
            lesson_no=str(eraw.get("lesson_no", "")),
            card_title=eraw.get("card_title", eraw.get("title", "")),
            wardrobe=eraw.get("wardrobe", series.wardrobe_default),
        )
        if episode.wardrobe not in config.WARDROBE:
            raise ContentError(f"لبس غير معروف «{episode.wardrobe}» في {where}")
        scenes = eraw.get("scenes") or []
        if not scenes:
            raise ContentError(f"{where}: مفيهاش مشاهد")
        for si, sraw in enumerate(scenes, start=1):
            scene = _parse_scene(sraw, f"{where} / مشهد {si}")
            if scene.wardrobe and scene.wardrobe not in config.WARDROBE:
                raise ContentError(f"لبس غير معروف «{scene.wardrobe}» في {where} / مشهد {si}")
            episode.scenes.append(scene)
        series.episodes.append(episode)

    validate(series)
    return series


def validate(series: SeriesSpec) -> None:
    rules = config.SERIES_RULES
    if len(series.episodes) != rules["episodes_per_series"]:
        raise ContentError(
            f"السلسلة فيها {len(series.episodes)} حلقة، ولازم {rules['episodes_per_series']}"
        )

    intro = sum(1 for e in series.episodes for s in e.scenes if s.role == "intro")
    outro = sum(1 for e in series.episodes for s in e.scenes if s.role == "outro")
    if intro > rules["intro_per_series"]:
        raise ContentError(f"في {intro} مقدمة، ولازم مقدمة واحدة للسلسلة")
    if outro > rules["outro_per_series"]:
        raise ContentError(
            "القاعدة الجديدة: مفيش كارت نهاية ولا مشهد نهاية. "
            f"شيل مشهد النهاية ({outro} موجود)"
        )

    for ei, episode in enumerate(series.episodes, start=1):
        if len(episode.scenes) != rules["scenes_per_episode"]:
            raise ContentError(
                f"الحلقة «{episode.title}» فيها {len(episode.scenes)} مشهد، "
                f"ولازم {rules['scenes_per_episode']} مشاهد × ١٠ ثواني"
            )
        for si, scene in enumerate(episode.scenes, start=1):
            if scene.role == "intro" and not (ei == 1 and si == 1):
                raise ContentError("مقدمة السلسلة لازم تكون أول مشهد في الحلقة الأولى")
            if scene.role == "scene" and not scene.caption:
                raise ContentError(f"مشهد في «{episode.title}» مفيهوش كابشن عربي")
