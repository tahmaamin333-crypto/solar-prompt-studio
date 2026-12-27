# -*- coding: utf-8 -*-
"""واجهة سطر الأوامر."""

from __future__ import annotations

import argparse
import os
import sys

from . import config, planner, scaffold, schema, sheet

DEFAULT_OUT = "فيديوهات ذكاء اصطناعي.xlsx"


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        prog="sps",
        description="يبني شيت «فيديوهات ذكاء اصطناعي» من ملف محتوى لسلسلة فيديوهات.",
    )
    parser.add_argument("--content", help="ملف المحتوى JSON")
    parser.add_argument("--out", default=DEFAULT_OUT,
                        help=f"مسار ملف الإكسل (افتراضي: {DEFAULT_OUT})")
    parser.add_argument("--scaffold", action="store_true",
                        help="يعمل مسوّدة ملف محتوى جديد (١٢ حلقة فاضية)")
    parser.add_argument("--topic", help="عنوان السلسلة (مع --scaffold)")
    parser.add_argument("--check", action="store_true",
                        help="يتحقق من الملف بس من غير ما يكتب إكسل")
    args = parser.parse_args(argv)

    if args.scaffold:
        if not args.topic:
            parser.error("--scaffold محتاج --topic")
        path = scaffold.write_scaffold(args.out, args.topic)
        print(f"مسوّدة المحتوى: {path}")
        print("افتح الملف، املا TODO، وبعدين شغّل: python run.py --content " + path)
        return 0

    if not args.content:
        parser.error("محتاج --content أو --scaffold")

    series = schema.load(args.content)
    rows = planner.plan(series)

    total_seconds = sum(r.seconds for r in rows)
    print(f"السلسلة: {series.title}")
    print(
        f"الحلقات: {len(series.episodes)} × "
        f"{config.SERIES_RULES['scenes_per_episode']} مشاهد = "
        f"{total_seconds / 60:.0f} دقيقة"
    )
    print(f"المشاهد: {len(rows)} صف")

    if args.check:
        print("الملف سليم وبنية السلسلة مظبوطة.")
        return 0

    out_dir = os.path.dirname(os.path.abspath(args.out))
    os.makedirs(out_dir, exist_ok=True)
    path = sheet.build(series, rows, args.out)
    print(f"الشيت: {path}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
