# -*- coding: utf-8 -*-
"""كتابة ملف الإكسل «فيديوهات ذكاء اصطناعي»."""

from __future__ import annotations

import math

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

from . import config, labels, planner, prompt
from .schema import SeriesSpec

SHEET_MAIN = "فيديوهات ذكاء اصطناعي"
SHEET_STYLE = "دليل الستايل"
SHEET_EPISODES = "الحلقات الـ١٢"
SHEET_RULES = "قواعد السلسلة"

NAVY = "0B1B2B"
CYAN = "0E6E8C"
LIGHT = "F2F7FA"
BAND = "E8F1F6"
CARD_FILL = "FFF4DC"

THIN = Side(style="thin", color="C9D6DF")
BORDER = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)

HEADERS = [
    ("م", "row_no", 6),
    ("الحلقة", "episode", 26),
    ("موضوع الحلقة", "topic", 26),
    ("# المشهد", "scene_index", 9),
    ("نوع المشهد", "role", 13),
    ("التوقيت في الحلقة", "time", 14),
    ("المدة (ث)", "seconds", 8),
    ("اللبس (وسبب الاختيار)", "wardrobe", 30),
    ("الخلفية", "bg", 28),
    ("عناصر HUD والهولوجرام", "hud", 32),
    ("حركة الكاميرا", "camera", 24),
    ("الإضاءة", "lighting", 22),
    ("المزاج", "mood", 14),
    ("المؤثر الصوتي / المزيكا", "sfx", 24),
    ("الكابشن العربي (مصري)", "caption", 26),
    ("خطة الحركة بالثانية (Beat sheet)", "beats", 52),
    ("البرومبت الجرافيكي الكامل (English)", "prompt", 100),
    ("نسخة مختصرة (لو الأداة ليها حد للحروف)", "prompt_short", 60),
    ("الوصل مع المشهد اللي قبله", "handoff", 32),
    ("رقم التليفون في الكادر", "phone", 22),
    ("رقم الدرس على الشاشة", "card", 22),
]


def _value(row: planner.PlannedScene, key: str) -> str:
    if key == "episode":
        return f"الحلقة {prompt.to_arabic_digits(str(row.episode_index))} — {row.episode_title}"
    if key == "scene_index":
        return f"{row.scene_index} / {row.scenes_in_episode}"
    if key == "role":
        return labels.ROLE_AR.get(row.role, row.role)
    if key == "time":
        return f"{planner._mmss(row.time_in)} – {planner._mmss(row.time_out)}"
    if key == "seconds":
        return f"{row.seconds:.1f}"
    if key == "wardrobe":
        note = f"\n— {row.wardrobe_note}" if row.wardrobe_note else ""
        return f"{labels.WARDROBE_AR[row.wardrobe]} ({row.wardrobe}){note}"
    if key == "bg":
        return labels.BG_AR[row.bg]
    if key == "hud":
        return row.hud_ar
    if key == "camera":
        return labels.CAMERA_AR[row.camera]
    if key == "lighting":
        return labels.LIGHTING_AR[row.lighting]
    if key == "mood":
        return labels.MOOD_AR[row.mood]
    if key == "sfx":
        return "، ".join(labels.SFX_AR[s] for s in row.sfx)
    if key == "phone":
        place = labels.PLACEMENT_AR.get(row.bg, "سطح معدني في الكادر")
        return f"{config.PHONE_NUMBER}\n(لوحة معدنية على {place})"
    if key == "beats":
        return "\n".join(f"{t} — {a}  [SFX: {sfx}]" for t, a, sfx in prompt.beats(row))
    if key == "prompt_short":
        return prompt.compact(row)
    if key == "card":
        return row.lesson_text or ""
    return str(getattr(row, key, ""))


def _estimate_height(values: dict[str, str], widths: dict[str, int]) -> float:
    lines = 1
    for key, text in values.items():
        if not text:
            continue
        width = max(widths.get(key, 20), 8)
        per_line = max(int(width * 1.05), 8)
        needed = sum(max(1, math.ceil(len(part) / per_line)) for part in str(text).split("\n"))
        lines = max(lines, needed)
    return min(max(18, lines * 13.2 + 6), 760)


def build(series: SeriesSpec, rows: list[planner.PlannedScene], out_path: str) -> str:
    wb = Workbook()
    ws = wb.active
    ws.title = SHEET_MAIN
    ws.sheet_view.rightToLeft = True

    widths = {key: width for _, key, width in HEADERS}

    for col, (title, _key, width) in enumerate(HEADERS, start=1):
        cell = ws.cell(row=1, column=col, value=title)
        cell.font = Font(name="Arial", size=11, bold=True, color="FFFFFF")
        cell.fill = PatternFill("solid", fgColor=NAVY)
        cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
        cell.border = BORDER
        ws.column_dimensions[get_column_letter(col)].width = width
    ws.row_dimensions[1].height = 36

    for i, row in enumerate(rows, start=2):
        values = {key: _value(row, key) for _, key, _ in HEADERS}
        is_card = row.role == "outro"
        fill = CARD_FILL if is_card else (BAND if row.episode_index % 2 == 0 else LIGHT)
        for col, (_title, key, _width) in enumerate(HEADERS, start=1):
            cell = ws.cell(row=i, column=col, value=values[key])
            cell.border = BORDER
            cell.fill = PatternFill("solid", fgColor=fill)
            if key in ("prompt", "prompt_short", "beats"):
                cell.font = Font(name="Consolas", size=9, color="1B2A36")
                cell.alignment = Alignment(horizontal="left", vertical="top", wrap_text=True)
            elif key == "caption":
                cell.font = Font(name="Arial", size=12, bold=True, color="0B3A4A")
                cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
            elif key in ("row_no", "scene_index", "seconds"):
                cell.font = Font(name="Arial", size=10, color="33475B")
                cell.alignment = Alignment(horizontal="center", vertical="top")
            elif key == "phone":
                cell.font = Font(name="Arial", size=11, bold=True, color="7A3E00")
                cell.alignment = Alignment(horizontal="center", vertical="top", wrap_text=True)
            elif key == "role":
                cell.font = Font(name="Arial", size=10, bold=row.role in ("intro", "outro"))
                cell.alignment = Alignment(horizontal="center", vertical="top", wrap_text=True)
            else:
                cell.font = Font(name="Arial", size=10, color="1B2A36")
                cell.alignment = Alignment(horizontal="right", vertical="top", wrap_text=True)
        ws.row_dimensions[i].height = _estimate_height(values, widths)

    ws.freeze_panes = "A2"
    ws.page_setup.orientation = "landscape"
    ws.page_setup.fitToWidth = 1
    ws.page_setup.fitToHeight = 0
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.print_title_rows = "1:1"
    ws.auto_filter.ref = f"A1:{get_column_letter(len(HEADERS))}{len(rows) + 1}"
    ws.sheet_properties.tabColor = CYAN

    _style_sheet(wb, series)
    _episodes_sheet(wb, series, rows)
    _rules_sheet(wb, series)

    wb.save(out_path)
    return out_path


def _simple_table(ws, headers: list[tuple[str, int]], rows: list[list[str]],
                  bold_first: bool = False) -> None:
    ws.sheet_view.rightToLeft = True
    for col, (text, width) in enumerate(headers, start=1):
        cell = ws.cell(row=1, column=col, value=text)
        cell.font = Font(name="Arial", size=11, bold=True, color="FFFFFF")
        cell.fill = PatternFill("solid", fgColor=NAVY)
        cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
        cell.border = BORDER
        ws.column_dimensions[get_column_letter(col)].width = width
    ws.row_dimensions[1].height = 30
    widths = {str(i): w for i, (_h, w) in enumerate(headers)}
    for r, values in enumerate(rows, start=2):
        for col, value in enumerate(values, start=1):
            cell = ws.cell(row=r, column=col, value=value)
            cell.border = BORDER
            cell.font = Font(
                name="Arial", size=10, bold=bold_first and col == 1,
                color=CYAN if (bold_first and col == 1) else "1B2A36",
            )
            cell.alignment = Alignment(horizontal="right", vertical="top", wrap_text=True)
        ws.row_dimensions[r].height = _estimate_height(
            {str(i): str(v) for i, v in enumerate(values)}, widths
        )
    ws.freeze_panes = "A2"


def _style_sheet(wb: Workbook, series: SeriesSpec) -> None:
    ws = wb.create_sheet(SHEET_STYLE)
    rows: list[list[str]] = []
    rows.append(["الشخصية", config.CHARACTER, "نفس الوجه واللحية والنضارة في كل مشهد وكل حلقة"])
    rows.append(["قفل الشخصية", config.CHARACTER_LOCK, "يتكتب في آخر كل برومبت"])
    rows.append(["الصوت", config.VOICE, "صوت واحد للسلسلة كلها، ما يتغيرش"])
    rows.append(["اللهجة", config.DIALECT, "مصري في الكابشن والصوت"])
    rows.append(["الواقعية", config.HOLOGRAM_REALISM, "كل حاجة حقيقية، الهولوجرام إضاءة فوقها مش بدالها"])
    rows.append(["النبرة", config.TONE, "تعليمي ومفيد، مش دعائي"])
    rows.append(["رقم الدرس", config.LESSON_NUMBER_RULE, "نص صغير في أول مشهد بس، من غير كارت ولا وقت زيادة"])
    rows.append(["رقم التواصل", config.PHONE_NUMBER, "لوحة معدنية ثابتة في كل مشهد، واضحة ومقروءة"])
    rows.append(["سياسة اللبس", config.WARDROBE_POLICY, "الهدوم بتتغير حسب المشهد، والوش ثابت"])
    for key, text in config.WARDROBE.items():
        rows.append([f"اللبس {key}", text, labels.WARDROBE_AR[key]])
    rows.append(["الكابشن", config.CAPTION_STYLE, "عربي مصري، سطر أو سطرين، في التلت السفلي"])
    for rule in config.CAPTION_RULES_AR:
        rows.append(["قاعدة كابشن", rule, ""])
    rows.append([
        "الإخراج",
        f"{config.SERIES_RULES['resolution']} عمودي 9:16، "
        f"{config.SERIES_RULES['fps']} إطار/ثانية، {config.SERIES_RULES['codec']}، "
        f"كل مشهد {config.SERIES_RULES['scene_seconds']} ثواني",
        "الحلقة = ٦ مشاهد = دقيقة",
    ])
    for key, text in config.BACKGROUNDS.items():
        rows.append(["خلفية", f"{key}: {text}", labels.BG_AR[key]])
    for key, text in config.HUD.items():
        rows.append(["عنصر HUD", f"{key}: {text}", labels.HUD_AR[key]])
    for key, text in config.CAMERA.items():
        rows.append(["حركة كاميرا", f"{key}: {text}", labels.CAMERA_AR[key]])
    for key, text in config.LIGHTING.items():
        rows.append(["إضاءة", f"{key}: {text}", labels.LIGHTING_AR[key]])
    for key, text in config.SFX.items():
        rows.append(["صوت", f"{key}: {text}", labels.SFX_AR[key]])
    rows.append(["البرومبت السلبي", config.NEGATIVE_PROMPT, "يتكتب في آخر كل برومبت"])

    _simple_table(
        ws,
        [("البند", 18), ("التفاصيل (English)", 95), ("بالعربي", 45)],
        rows,
        bold_first=True,
    )


def _episodes_sheet(wb: Workbook, series: SeriesSpec, rows: list[planner.PlannedScene]) -> None:
    ws = wb.create_sheet(SHEET_EPISODES)
    data: list[list[str]] = []
    for ep in planner.episode_summary(rows, series):
        data.append([
            f"الحلقة {prompt.to_arabic_digits(str(ep['index']))}",
            ep["title"],
            f"{ep['seconds']:.0f} ثانية / {ep['scenes']} مشاهد",
            ep["backgrounds"],
            " / ".join(c for c in ep["captions"] if c),
            f"الدرس رقم {prompt.to_arabic_digits(ep['lesson_no'])} — {ep['card_title']}",
        ])
    _simple_table(
        ws,
        [
            ("الحلقة", 12),
            ("العنوان", 34),
            ("المدة/المشاهد", 18),
            ("الخلفيات المستخدمة", 40),
            ("الكابشنات بالترتيب", 60),
            ("كارت الدرس", 30),
        ],
        data,
        bold_first=True,
    )


def _rules_sheet(wb: Workbook, series: SeriesSpec) -> None:
    ws = wb.create_sheet(SHEET_RULES)
    rules = config.SERIES_RULES
    data = [
        ["عدد الحلقات", f"{rules['episodes_per_series']} حلقة", "السلسلة الأولى: أساسيات الكهرباء والطاقة الشمسية"],
        ["مشاهد الحلقة", f"{rules['scenes_per_episode']} مشاهد", "كل مشهد كليب مستقل"],
        ["طول المشهد", f"{rules['scene_seconds']} ثانية", "زي ما اتقاس على فيديوهات أمين (١٠.٠٠٥ ثانية)"],
        ["طول الحلقة", f"{rules['episode_seconds']} ثانية", "٦ × ١٠ = دقيقة"],
        ["المقدمة", "واحدة للسلسلة", "أول مشهد في الحلقة ١"],
        ["كارت النهاية", "ممنوع", "مفيش كارت نهاية ولا مشهد نهاية في السلسلة كلها"],
        ["مقدمة/نهاية لكل حلقة", "ممنوعة", "الأداة بترفض الملف لو فيها أكتر من مقدمة"],
        ["رقم الدرس", "نص عادي في أول مشهد بس", "«الدرس رقم ٠١» صغير في الكادر، من غير كارت ولا ثانية زيادة"],
        ["الوصل بين المشاهد", "إجباري", "كل مشهد بيبدأ من آخر فريم اللي قبله (عمود الوصل)"],
        ["رقم التواصل", config.PHONE_NUMBER, "لوحة معدنية حقيقية في الخلفية، ثابتة وواضحة في كل مشهد"],
        ["اللهجة", "مصري", "الكابشن والصوت"],
        ["الصوت", "صوت واحد", "نفس الطابع والنبرة في ٧٢ مشهد"],
        ["الواقعية", "كل المكونات حقيقية", "الهولوجرام طبقة إضاءة فوق العناصر الحقيقية"],
        ["النبرة", "تعليمي", "من غير بيع أو وعود أو أسعار"],
        ["المقاس", rules["resolution"], "عمودي 9:16"],
        ["الفريم ريت", f"{rules['fps']} إطار/ثانية", ""],
        ["الكوديك", rules["codec"], ""],
        ["لغة البرومبت", "إنجليزي", "أدوات التوليد بتفهمها أحسن"],
        ["لغة الكابشن", "عربي مصري", "مدمج في الصورة"],
        ["السلسلة", series.title, series.channel],
    ]
    _simple_table(
        ws,
        [("القاعدة", 26), ("القيمة", 60), ("ملاحظة", 60)],
        data,
        bold_first=True,
    )
