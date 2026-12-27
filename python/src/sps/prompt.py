# -*- coding: utf-8 -*-
"""تجميع البرومبت الإنجليزي للمشهد من مفردات الستايل + بيانات المحتوى."""

from __future__ import annotations

from . import config

AR_DIGITS = str.maketrans("0123456789", "٠١٢٣٤٥٦٧٨٩")


def to_arabic_digits(text: str) -> str:
    return text.translate(AR_DIGITS)


def _hud_text(keys: list[str]) -> str:
    if not keys:
        return "minimal holographic overlay, only the caption and the phone plate"
    return "; ".join(config.HUD[k] for k in keys)


def _focus(action: str, limit: int = 90) -> str:
    """أول جزء من وصف الحركة، عشان يدخل في البيت sheet من غير ما يتكرر كله."""
    text = action.split(";")[0].split(" — ")[0].strip().rstrip(".")
    if len(text) > limit:
        text = text[:limit].rsplit(" ", 1)[0] + "…"
    return text[:1].lower() + text[1:] if text else "the key action of the shot"


def beats(row) -> list[tuple[str, str, str]]:
    """خطة الحركة بالثانية: (التوقيت، الحركة، المؤثرات)."""
    times = config.BEAT_TIMES
    hud1 = config.HUD_SHORT.get(row.hud[0], "the holographic overlay") if row.hud else "the holographic overlay"
    focus = _focus(row.action)

    if row.role == "outro":
        plan = [
            (f"the end card assembles out of light, the lesson number scaling up from zero", "digital_ignition, sub_boom"),
            ("a light sweep crosses the glass while particles drift toward camera", "whoosh, ui_ticks"),
            ("the Arabic title types in under the number, letter by letter", "ui_ticks"),
            ("the number pulses once and its bloom expands past the card edge", "sub_boom"),
            ("the twelve-episode list fades in small beneath the card", "ui_ticks, riser"),
            ("everything holds for the last frame, the bloom dipping to black", "riser_tail, impact"),
        ]
    elif row.presenter:
        plan = [
            (f"he enters frame from camera left as the push-in lands on him and settles at eye level", "whoosh, step, sub_boom"),
            (f"he turns his shoulder to the hologram and the first panel ignites between him and camera", "digital_ignition, ui_ticks"),
            (f"he sweeps an open hand through the overlay — the hologram re-forms around his fingers with {hud1} at its centre", "ui_ticks, zap"),
            (f"the reveal lands with {hud1} at the centre of frame — numbers count up and bars climb while he keeps moving", "counter_clicks, riser"),
            ("he points at the object, then straight at the lens, shifting his weight to the other foot", "impact, whoosh"),
            ("the caption locks in, he holds the look for one beat as the frame settles", "sub_boom"),
        ]
    else:
        plan = [
            ("the camera orbits the real object, dust drifting through the light", "whoosh, sub_boom"),
            ("a real hand enters frame and turns the object so the metal catches the light", "step, ui_ticks"),
            (f"the hologram ignites around it with {hud1} spreading across the surface", "digital_ignition, zap"),
            ("the overlay data counts up while the camera keeps orbiting", "counter_clicks, riser"),
            ("the object is set down, a light sweep crossing its face", "impact, whoosh"),
            ("hold on the final detail as the particles settle", "riser_tail"),
        ]

    return [(t, a, sfx) for t, (a, sfx) in zip(times, plan)]


def beat_sheet(row) -> str:
    """الخطة كنص واحد، للعمود وللبرومبت."""
    return " | ".join(
        f"{t}s — {a} [SFX: {sfx}]" for t, a, sfx in beats(row)
    )


def build(row) -> str:
    """يبني البرومبت الكامل لصف واحد (كليب ١٠ ثواني)."""
    head = (
        f"VERTICAL 9:16 CINEMATIC CLIP — {row.seconds:.1f} s, "
        f"{config.SERIES_RULES['fps']} fps, {config.SERIES_RULES['resolution']}, "
        f"photoreal, high detail. Episode {row.episode_index}/"
        f"{config.SERIES_RULES['episodes_per_series']} "
        f"«{row.episode_title}» — clip {row.scene_index}/"
        f"{config.SERIES_RULES['scenes_per_episode']}. "
        f"{'END CARD' if row.role == 'outro' else row.shot}"
    )

    if row.role == "outro":
        body = (
            f"GRAPHIC END CARD: {config.HUD['lesson_card']}. The number "
            f"«{to_arabic_digits(row.lesson_no) or '—'}» is the hero of the frame, "
            f"glowing white-cyan with a soft bloom; above it the small Arabic line "
            f"«الدرس رقم» and below it the Arabic title «{row.card_title}». "
            f"A slow light sweep crosses the glass, fine particles drift, and the "
            f"series' solar-array silhouette sits softly out of focus behind the card."
            + f" BEAT SHEET (second by second): {beat_sheet(row)}."
            + f" {config.HOLOGRAM_MOTION}."
            + config.PHONE_PLATE.format(
                placement=config.PHONE_PLATE_PLACEMENT.get(row.bg, "a metal surface in frame")
            )
            + "."
        )
    else:
        if row.presenter:
            who = (
                f"CHARACTER: {config.CHARACTER}; {config.CHARACTER_LOCK}. "
                f"WARDROBE: {row.wardrobe_text}."
            )
        else:
            who = (
                "CHARACTER: the presenter is not in frame for this insert shot; his "
                "voice-over continues over the visual."
            )
        plate = config.PHONE_PLATE.format(
            placement=config.PHONE_PLATE_PLACEMENT.get(row.bg, "a metal surface in frame")
        )
        lesson = (
            " " + config.LESSON_NUMBER_RULE.format(text=row.lesson_text) + "."
            if getattr(row, "lesson_text", "")
            else ""
        )
        body = (
            f"{who} {config.WARDROBE_POLICY}. ACTION: {row.action}. "
            f"BEAT SHEET (second by second, a clear move in every beat, never a still "
            f"frame): {beat_sheet(row)}. BACKGROUND: {row.bg_text}. "
            f"HUD / HOLOGRAM: {_hud_text(row.hud)}. {config.HOLOGRAM_REALISM}. "
            f"{plate}. {config.HOLOGRAM_MOTION}."
            f"{lesson}"
        )

    caption = (
        f" ON-SCREEN CAPTION (burned-in Arabic, Egyptian dialect, lower third): "
        f"«{row.caption}» — {config.CAPTION_STYLE}."
        if row.caption
        else ""
    )

    tail = (
        f" CAMERA: {config.CAMERA[row.camera]}. {config.CAMERA_MOTION_RULE}. "
        f"LIGHTING: {config.LIGHTING[row.lighting]}. "
        f"MOOD: {config.MOOD[row.mood]}. "
        f"AUDIO: {'; '.join(config.SFX[s] for s in row.sfx)}. "
        f"{config.VOICE}. {config.DIALECT}."
    )
    continuity = f" CONTINUITY: {row.handoff}."
    tone = f" {config.TONE}."
    negative = f" NEGATIVE: {config.NEGATIVE_PROMPT}."
    return head + ". " + body + caption + tail + continuity + tone + negative


def caption_for_card(lesson_no: str, card_title: str) -> str:
    return f"الدرس رقم {to_arabic_digits(lesson_no)} … {card_title}".strip()


def compact(row) -> str:
    """نسخة مختصرة (~٩٠٠ حرف) للأدوات اللي ليها حد أقصى لطول البرومبت."""
    who = (
        f"{config.CHARACTER.split(', ')[0]}, {row.wardrobe_text}"
        if row.presenter
        else "insert shot, presenter off-frame, his voice-over continues"
    )
    hud = "; ".join(config.HUD[k].split(",")[0] for k in row.hud[:2])
    return (
        f"Vertical 9:16, {row.seconds:.0f}s, {row.shot}. {who}. "
        f"Action: {row.action}. Background: {row.bg_text.split(':')[0]}. "
        f"Holograms over real objects: {hud}. "
        f"Burned-in Egyptian-Arabic caption lower third: «{row.caption}». "
        f"Camera: {config.CAMERA[row.camera]}. Light: {config.LIGHTING[row.lighting]}. "
        f"Phone plate 01111201009 legible and static on "
        f"{config.PHONE_PLATE_PLACEMENT.get(row.bg, 'a metal surface')}. "
        f"Beats: " + "; ".join(f"{t} {a.split(' — ')[0]} ({sfx})" for t, a, sfx in beats(row)) + ". "
        f"Camera always moving, hologram always animating. "
        f"Continuity: {row.handoff}. Photoreal, real components, no flat graphics."
    )
