#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""نقطة التشغيل: python run.py --content data/series_18_videos.json"""

import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "src"))

from sps.cli import main  # noqa: E402

if __name__ == "__main__":
    sys.exit(main())
