# -*- coding: utf-8 -*-
"""اختبارات بنية السلسلة والقواعد الثابتة.

تشغيل: python tests/test_structure.py   (أو pytest tests -q)
"""

from __future__ import annotations

import copy
import json
import os
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "src"))

from sps import config, planner, schema  # noqa: E402

DATA = os.path.join(ROOT, "data", "series_basics_12_episodes.json")


def _load():
    return schema.load(DATA)


def _plan():
    series = _load()
    return series, planner.plan(series)


def _write_variant(mutator) -> str:
    with open(DATA, encoding="utf-8") as fh:
        raw = json.load(fh)
    mutated = copy.deepcopy(raw)
    mutator(mutated)
    path = os.path.join(tempfile.mkdtemp(), "variant.json")
    with open(path, "w", encoding="utf-8") as fh:
        json.dump(mutated, fh, ensure_ascii=False)
    return path


def test_counts():
    series, rows = _plan()
    assert len(series.episodes) == 12, len(series.episodes)
    assert len(rows) == 72, len(rows)
    for ep in range(1, 13):
        assert sum(1 for r in rows if r.episode_index == ep) == 6


def test_one_intro_and_no_end_card():
    _, rows = _plan()
    roles = [r.role for r in rows]
    assert roles.count("intro") == 1, roles.count("intro")
    assert roles.count("outro") == 0, roles.count("outro")
    assert rows[0].role == "intro"
    for row in rows:
        assert "END CARD" not in row.prompt, row.row_no
        assert "no end card" in row.prompt, row.row_no


def test_lesson_number_only_on_first_clip():
    _, rows = _plan()
    with_text = [r.row_no for r in rows if r.lesson_text]
    assert with_text == [1], with_text
    assert "الدرس رقم" in rows[0].prompt
    assert "LESSON NUMBER (this first clip only)" in rows[0].prompt
    for row in rows[1:]:
        assert "LESSON NUMBER" not in row.prompt, row.row_no


def test_wardrobe_varies_and_is_explained():
    _, rows = _plan()
    outfits = {r.wardrobe for r in rows}
    assert len(outfits) >= 4, outfits
    for row in rows:
        assert row.wardrobe_note, row.row_no
        assert "WARDROBE VARIES BY SCENE" in row.prompt, row.row_no
        if row.presenter:
            assert row.wardrobe_text in row.prompt, row.row_no


def test_episode_duration():
    _, rows = _plan()
    for ep in range(1, 13):
        total = sum(r.seconds for r in rows if r.episode_index == ep)
        assert abs(total - 60) < 0.01, (ep, total)


def test_phone_in_every_prompt():
    _, rows = _plan()
    for row in rows:
        assert config.PHONE_NUMBER in row.prompt, row.row_no


def test_beats_and_sfx_in_every_prompt():
    _, rows = _plan()
    for row in rows:
        assert "BEAT SHEET" in row.prompt, row.row_no
        assert "SFX:" in row.prompt, row.row_no
        assert "CAMERA IS ALWAYS MOVING" in row.prompt, row.row_no
        assert "HOLOGRAM IS ALWAYS ALIVE" in row.prompt, row.row_no
        assert "no static talking head" in row.prompt, row.row_no
        assert "no silent moments" in row.prompt, row.row_no
        assert "no empty frame" in row.prompt, row.row_no


def test_captions_arabic_and_dialect():
    _, rows = _plan()
    for row in rows:
        if row.caption:
            assert not any("a" <= ch.lower() <= "z" for ch in row.caption), row.caption
        assert "Egyptian dialect" in row.prompt


def test_continuity_written():
    _, rows = _plan()
    for row in rows[1:]:
        assert row.handoff and len(row.handoff) > 20, row.row_no


def test_rejects_wrong_scene_count():
    def mutate(raw):
        raw["episodes"][3]["scenes"].pop()

    try:
        schema.load(_write_variant(mutate))
    except schema.ContentError as exc:
        assert "٦" in str(exc) or "مشهد" in str(exc)
        return
    raise AssertionError("الملف الناقص مشهد كان لازم يترفض")


def test_rejects_two_intros():
    def mutate(raw):
        raw["episodes"][2]["scenes"][2]["role"] = "intro"

    try:
        schema.load(_write_variant(mutate))
    except schema.ContentError:
        return
    raise AssertionError("مقدمتين كان لازم يترفضوا")


def test_rejects_end_card():
    def mutate(raw):
        raw["episodes"][-1]["scenes"][-1]["role"] = "outro"

    try:
        schema.load(_write_variant(mutate))
    except schema.ContentError:
        return
    raise AssertionError("مشهد نهاية كان لازم يترفض")


def test_rejects_latin_caption():
    def mutate(raw):
        raw["episodes"][0]["scenes"][1]["caption"] = "voltage = pressure"

    try:
        schema.load(_write_variant(mutate))
    except schema.ContentError:
        return
    raise AssertionError("كابشن إنجليزي كان لازم يترفض")


def test_rejects_11_episodes():
    def mutate(raw):
        raw["episodes"].pop()

    try:
        schema.load(_write_variant(mutate))
    except schema.ContentError:
        return
    raise AssertionError("١١ حلقة كان لازم تترفض")


if __name__ == "__main__":
    failures = 0
    for name, fn in sorted(globals().items()):
        if name.startswith("test_") and callable(fn):
            try:
                fn()
                print(f"PASS {name}")
            except AssertionError as exc:
                failures += 1
                print(f"FAIL {name}: {exc}")
    print("---")
    print("كله تمام" if not failures else f"{failures} اختبار فشل")
    sys.exit(1 if failures else 0)
