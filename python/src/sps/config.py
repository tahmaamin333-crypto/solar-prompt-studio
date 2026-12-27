# -*- coding: utf-8 -*-
"""مفردات الستايل (Style vocabulary).

كل حاجة هنا مستخرجة من الـ18 فيديو اللي بعتهم أمين (قناة شمس النيل):
الشخصية، الخلفيات، اللبس، عناصر الـHUD، شكل الكابشن، حركة الكاميرا،
الإضاءة، المزاج، الصوت، وكارت الدرس.

الفكرة إن البرومبت الإنجليزي بيتجمّع من القوائم دي، فمفيش برومبت مكتوب
بالإيد في أي مكان، وكل الفيديوهات بتطلع بنفس اللغة البصرية.
"""

from __future__ import annotations

# --------------------------------------------------------------------------
# 1) الشخصية — نفس الوجه في كل مشهد وكل فيديو
# --------------------------------------------------------------------------
CHARACTER = (
    "the same presenter in every single shot: an Arab man around 40 years old, "
    "short dark hair, neatly trimmed full beard, black rectangular glasses, "
    "medium build, olive skin, warm confident expression and a friendly smile"
)

CHARACTER_LOCK = (
    "identical face, beard shape, glasses, hairstyle and body proportions in every "
    "shot of the series — one locked character model. His clothes change from scene "
    "to scene by design, but the man underneath never does"
)

# اللبس: نسختين أساسيتين زي ما العميل طلب + النسخ اللي اتشافت فعليًا في الفيديوهات
WARDROBE = {
    "A": (
        "navy-blue technical work jacket with a light-blue collared shirt "
        "underneath, small chest badge, white hard hat, safety glasses pushed "
        "up on the helmet when not worn"
    ),
    "B": (
        "matte-black tactical tech suit with glowing cyan neon piping along the "
        "seams, a glowing circular chest core, matching black gloves, no helmet"
    ),
    "B_gold": (
        "matte-black tactical tech suit with glowing amber-gold neon piping along "
        "the seams, a glowing golden circular chest core, black gloves, no helmet"
    ),
    "C": (
        "white technical field uniform with orange shoulder and pocket accents, "
        "ENG4POWER badge on the chest, white hard hat"
    ),
    "D": (
        "white lab coat over a light shirt with a white hard hat and clear safety "
        "glasses, laboratory look"
    ),
    "E": (
        "grey technical jacket with thin cyan light piping on the seams, white "
        "hard hat, black-framed glasses"
    ),
    "F": (
        "silver-grey futuristic exosuit with a glowing blue circular core and "
        "blue light lines across the chest and shoulders"
    ),
    "G": (
        "red-and-black technical work jacket with grey reflective stripes, white "
        "hard hat, white work gloves"
    ),
    "H": (
        "dark navy technical polo shirt with a small chest badge, sleeves rolled to "
        "the elbow, no helmet, no jacket"
    ),
}

# سياسة اللبس: الوش ثابت، الهدوم بتتغير حسب المشهد
WARDROBE_POLICY = (
    "WARDROBE VARIES BY SCENE: the outfit is chosen to fit the location — field "
    "workwear on the array and the roof, a lab coat at the bench, a technical "
    "jacket in the control room, the neon suit in the hologram-heavy hero shots, "
    "a plain polo inside the home. The face, beard, glasses and body stay identical"
)

# --------------------------------------------------------------------------
# 2) الخلفيات (المشاهد)
# --------------------------------------------------------------------------
BACKGROUNDS = {
    "control_room": (
        "futuristic circular control room: white curved ceiling panels with "
        "ring-shaped ceiling lights, wall-mounted blue data dashboards, glass "
        "surfaces, cables and instruments, soft volumetric haze"
    ),
    "lab_bench": (
        "high-tech laboratory bench with instruments, beakers of amber and blue "
        "liquid, an oscilloscope, dark metal surfaces and cool ambient light"
    ),
    "solar_farm_golden": (
        "vast desert solar farm at golden hour: endless rows of blue "
        "photovoltaic panels on tracking frames, low warm sun on the horizon, "
        "distant transmission pylons, thin dust in the air"
    ),
    "solar_farm_day": (
        "desert solar farm in bright midday sun: rows of blue panels receding to "
        "the horizon, heat shimmer, sandy ground, deep blue sky"
    ),
    "rooftop_villa": (
        "modern villa rooftop with an installed solar array, residential "
        "neighbourhood and palm trees behind, warm late-afternoon light"
    ),
    "city_dusk": (
        "futuristic city skyline at dusk seen from a high rooftop, glowing "
        "windows, small drones crossing the frame, teal-and-gold sky"
    ),
    "macro_pcb": (
        "extreme macro inside a power-electronics board: glowing copper traces, "
        "chips, capacitors, a fan and heatsink, very shallow depth of field"
    ),
    "device_macro": (
        "studio macro of the real device on a dark reflective pedestal: brushed "
        "metal housing, terminal blocks, a label with a technical barcode, dust "
        "motes floating in the light"
    ),
    "abstract_energy": (
        "abstract energy space: floating glowing spheres and molecule clusters, "
        "a neon grid floor, deep navy void, light streaks"
    ),
    "home_kitchen": (
        "modern home kitchen: marble counter, an electric kettle, a wall clock, "
        "warm daylight from a side window"
    ),
    "home_living": (
        "warm modern living room: a large TV on the wall, sofa, plants, ambient "
        "lamp light, evening mood"
    ),
    "product_pedestal": (
        "dark studio void with a circular glowing pedestal, holographic rings "
        "around it, the product floating and lit from below"
    ),
    "battery_bank": (
        "battery room: a rack of deep-cycle batteries on a metal frame, busbars "
        "and red/black cables, industrial lighting with a cool cast"
    ),
    "inverter_wall": (
        "outdoor wall-mounted hybrid inverter next to the solar array, conduit "
        "and MC4 connectors, bright daylight, sandy ground below"
    ),
    "utility_meter": (
        "outdoor electricity meter cabinet on a concrete wall, metal door open, "
        "sealed meter, cables in conduit, dusty ground"
    ),
    "bill_table": (
        "wooden desk with a printed Egyptian electricity bill, a calculator, "
        "reading glasses and a pen, warm desk-lamp light, papers stacked neatly"
    ),
    "workshop": (
        "electrical workshop: DIN-rail breakers on a board, cable reels, crimping "
        "tools, multimeters on the bench, cool industrial light"
    ),
    "roof_install": (
        "villa roof mid-installation: aluminium rails, clamps, a partly mounted "
        "array, tools on a blanket, open sky behind"
    ),
    "panel_close": (
        "close-up of a solar panel surface: blue cells, busbars, a thin layer of "
        "desert dust, a squeegee resting on the frame"
    ),
    "water_demo": (
        "a transparent water tank with pipes and a valve on a workshop bench, "
        "water level clearly visible, dark background"
    ),
}

# --------------------------------------------------------------------------
# 3) عناصر الـHUD والهولوجرام
# --------------------------------------------------------------------------
HUD = {
    "hud_dashboard": "floating translucent cyan HUD dashboard with rounded corners, thin glowing borders and small bar charts",
    "holo_ring": "concentric holographic rings rotating slowly around the subject",
    "holo_bars": "a holographic bar chart with three or four glowing columns rising one after another",
    "gauge_arc": "a semicircular gauge with a needle sweeping across coloured segments and a numeric readout",
    "shield": "a glass shield icon with a check mark, glowing at the edges",
    "gears": "three golden holographic gears rotating in place",
    "waveform": "a bright oscilloscope waveform line running across a glass panel",
    "bolt": "a glowing lightning-bolt icon with electric arcs around it",
    "datasheet_panel": "a large glass datasheet panel showing a technical table with Arabic row labels and numeric values",
    "exploded_view": "a 3D exploded diagram of the device with labelled parts floating apart and thin amber leader lines",
    "floating_cards": "three small floating product cards hovering in front of his open palm",
    "numeric_readout": "big glowing numeric readouts (voltage, current, watts, percent) floating beside his shoulder",
    "particles": "fine light particles and sparks drifting through the frame",
    "connector_arrows": "amber dashed arrows flowing between elements to show energy direction",
    "house_diagram": "a small 3D hologram of a house with glowing energy paths entering it",
    "panel_array_holo": "a holographic array of solar panels floating in a grid above his hand",
    "battery_gauge": "a vertical battery graphic filling up with a percentage counter",
    "calculator_holo": "a large translucent calculator keypad floating in front of him with the equation written above it",
    "twin_devices": "two identical devices side by side on light pedestals with a comparison label between them",
    "lesson_card": "a glass card in the centre of the frame with a large glowing lesson number, the Arabic line «الدرس رقم» above it and the lesson title below",
    "load_table": "a holographic table of appliances with watts and hours, rows filling in one by one, a total row lighting up at the end",
    "bill_hologram": "a translucent hologram of the bill with the consumption rows highlighted and a running total",
    "tier_bars": "stacked bars for consumption tiers, each tier lighting up as the level rises",
    "meter_digits": "large holographic meter digits spinning and locking on a reading",
    "probe_meter": "a holographic multimeter readout floating beside the real probes",
    "clamp_meter": "a holographic clamp-meter ring around the cable with an amp reading",
    "flow_diagram": "an animated energy-flow diagram with glowing lines running from panel to inverter to battery to house",
    "thermal_view": "a thermal-camera overlay with a hot spot pulsing orange against the cool blue surfaces",
}

# --------------------------------------------------------------------------
# 4) شكل الكابشن العربي المدمج
# --------------------------------------------------------------------------
CAPTION_STYLE = (
    "burned-in Arabic caption in the lower third: bold condensed Arabic sans "
    "(Cairo or Tajawal ExtraBold), white text with a soft black drop shadow "
    "inside a rounded semi-transparent dark glass pill, centred, maximum two "
    "lines, popping in with a quick scale-up at 0.2s and holding until the cut"
)

CAPTION_RULES_AR = [
    "الكابشن بيتكتب بالمصري العامّي، ٤ لـ٧ كلمات، سطر أو سطرين بالكتير.",
    "كل كابشن لازم يقول فكرة واحدة بس، ولو فيه معادلة تتكتب بصيغة «أ = ب × ج».",
    "الكابشن بيظهر بعد 0.2 ثانية من بداية المشهد وبيقعد لحد الكت.",
    "الخط عريض أبيض بظل أسود جوه بوكس زجاجي غامق شفاف، في التلت السفلي من الشاشة.",
    "ممنوع كابشن إنجليزي أو أرقام لاتينية زيادة عن اللازم؛ الأرقام بالعربي (٠١٢٣).",
]

# --------------------------------------------------------------------------
# 5) حركة الكاميرا / الإضاءة / المزاج / الصوت
# --------------------------------------------------------------------------
CAMERA = {
    "dolly_in": "slow dolly-in on a 35mm lens at eye level, shallow depth of field",
    "handheld": "handheld micro-float at eye level, subtle breathing motion",
    "snap_zoom": "fast snap-zoom into the hologram with a 1-frame whip blur",
    "orbit": "180-degree orbit around the presenter, subject locked in the centre",
    "drone_down": "top-down drone descending over the panel rows, slow tilt-up at the end",
    "macro_rack": "macro rack-focus from the device in the foreground to the presenter's hand",
    "whip_pan": "fast whip-pan that lands on the next element with motion blur",
    "crane_up": "crane-up reveal from the device to the whole array behind him",
    "low_angle": "low-angle hero shot, slight upward tilt, wide 24mm feel",
    "push_through": "push-through move that passes the hologram and lands on his face",
}

LIGHTING = {
    "tech_cool": "cool cyan rim light from behind plus a soft warm key from camera left, volumetric haze, screen glow on the face",
    "golden": "golden-hour backlight with a warm lens flare, soft fill on the face, long shadows",
    "high_key": "high-key lab lighting, soft top light, clean white bounce, no harsh shadows",
    "dramatic": "dramatic low-key lighting, a single cool source, deep falloff, glowing practicals",
    "product": "product lighting: a soft top strip, a rim from behind, a dark background falling to black",
    "domestic": "soft domestic daylight from a window plus warm lamp accents",
}

MOOD = {
    "hook": "confident and inviting, a curiosity hook",
    "teach": "calm and authoritative, teaching mode",
    "wonder": "sense of wonder and discovery",
    "trust": "reassuring, building trust",
    "energy": "high energy, fast and punchy",
    "close": "warm, conclusive, a clean landing",
}

SFX = {
    "bed": "uplifting electronic corporate bed at 105 BPM with a pulsing synth bass",
    "riser": "short riser into the cut",
    "whoosh": "whoosh transition",
    "materialize": "hologram materialize shimmer",
    "blip": "UI blip on the numeric readout",
    "crackle": "electric crackle and hum",
    "drone_hum": "distant wind and drone hum",
    "card_hit": "deep bass hit plus a soft sparkle tail on the lesson card",
    "pop": "soft click as the caption appears",
    "click_warm": "warm analogue click when a device switches on",
    "step": "a soft footstep on concrete",
    "sub_boom": "a low sub boom",
    "digital_ignition": "digital ignition — a rising glassy chime as the hologram powers up",
    "ui_ticks": "rapid UI ticks as data lands",
    "zap": "a short electric zap",
    "counter_clicks": "mechanical counter clicks as the numbers climb",
    "impact": "a punchy impact hit",
    "riser_tail": "a riser tail that cuts on the last frame",
}

# --------------------------------------------------------------------------
# 6) قوالب المشاهد (presets) — كل مشهد بيورث منها وبس يعدّل اللي عايزه
# --------------------------------------------------------------------------
PRESETS = {
    "hook": {
        "shot": "medium close-up",
        "camera": "dolly_in",
        "lighting": "tech_cool",
        "mood": "hook",
        "sfx": ["bed", "riser", "pop"],
        "presenter": True,
    },
    "explain": {
        "shot": "medium shot",
        "camera": "handheld",
        "lighting": "tech_cool",
        "mood": "teach",
        "sfx": ["bed", "materialize", "pop"],
        "presenter": True,
    },
    "gesture": {
        "shot": "medium shot, hands in frame",
        "camera": "push_through",
        "lighting": "tech_cool",
        "mood": "teach",
        "sfx": ["bed", "blip", "pop"],
        "presenter": True,
    },
    "macro": {
        "shot": "extreme macro insert",
        "camera": "macro_rack",
        "lighting": "dramatic",
        "mood": "wonder",
        "sfx": ["bed", "crackle"],
        "presenter": False,
    },
    "reveal": {
        "shot": "hero product shot",
        "camera": "orbit",
        "lighting": "product",
        "mood": "wonder",
        "sfx": ["bed", "materialize", "blip"],
        "presenter": False,
    },
    "field": {
        "shot": "wide-to-medium shot in the field",
        "camera": "drone_down",
        "lighting": "golden",
        "mood": "energy",
        "sfx": ["bed", "drone_hum", "pop"],
        "presenter": True,
    },
    "compare": {
        "shot": "two-shot of the two devices with the presenter behind",
        "camera": "dolly_in",
        "lighting": "tech_cool",
        "mood": "teach",
        "sfx": ["bed", "blip", "pop"],
        "presenter": True,
    },
    "home": {
        "shot": "medium shot inside the home",
        "camera": "handheld",
        "lighting": "domestic",
        "mood": "trust",
        "sfx": ["bed", "click_warm", "pop"],
        "presenter": True,
    },
    "card": {
        "shot": "graphic end card",
        "camera": "dolly_in",
        "lighting": "dramatic",
        "mood": "close",
        "sfx": ["bed", "card_hit"],
        "presenter": False,
    },
    "install": {
        "shot": "medium shot of hands-on work with the presenter in frame",
        "camera": "handheld",
        "lighting": "golden",
        "mood": "trust",
        "sfx": ["bed", "click_warm", "pop"],
        "presenter": True,
    },
}

# --------------------------------------------------------------------------
# 7) قواعد بنية السلسلة
# --------------------------------------------------------------------------
SERIES_RULES = {
    "episodes_per_series": 12,    # ١٢ حلقة في السلسلة
    "scenes_per_episode": 6,      # ٦ مشاهد في الحلقة
    "scene_seconds": 10,          # كل مشهد كليب ١٠ ثواني
    "episode_seconds": 60,        # الحلقة = دقيقة
    "resolution": "720x1280",     # عمودي 9:16
    "fps": 24,
    "codec": "h264 + aac",
    "intro_per_series": 1,        # مقدمة واحدة للسلسلة
    "outro_per_series": 0,        # مفيش كارت نهاية خالص
    "intro_per_episode": 0,       # ممنوع مقدمة لكل حلقة
    "outro_per_episode": 0,       # ممنوع نهاية لكل حلقة
}

# --------------------------------------------------------------------------
# 8) قواعد أمين الجديدة (٢٤ ديسمبر ٦:٢٥ م)
# --------------------------------------------------------------------------
PHONE_NUMBER = "01111201009"

PHONE_PLATE = (
    "PHONE PLATE (mandatory, in every single shot): a small brushed-metal plate "
    "carrying the number " + PHONE_NUMBER + " in clean dark digits, fixed on "
    "{placement} — fully legible, in focus, evenly lit, and completely static "
    "for the whole clip; never animated, never floating, never the brightest "
    "element in frame"
)

PHONE_PLATE_PLACEMENT = {
    "control_room": "the edge of the console panel beside him",
    "lab_bench": "the front lip of the bench",
    "solar_farm_golden": "the metal frame of the nearest panel row",
    "solar_farm_day": "the equipment cabinet at the row end",
    "rooftop_villa": "the rail clamp plate on the roof edge",
    "city_dusk": "the parapet wall beside him",
    "macro_pcb": "the metal shield of the board in frame",
    "device_macro": "the base plate of the pedestal",
    "abstract_energy": "a real metal plinth at the bottom of frame",
    "home_kitchen": "the side of the kitchen cabinet",
    "home_living": "the wall panel under the TV",
    "product_pedestal": "the front face of the pedestal",
    "battery_bank": "the rack nameplate on the top rail",
    "inverter_wall": "the metal plate under the inverter",
    "utility_meter": "the meter cabinet door",
    "bill_table": "the metal edge of the desk lamp base",
    "workshop": "the tool board behind him",
    "roof_install": "the rail end plate in the foreground",
    "panel_close": "the panel frame in the foreground",
    "water_demo": "the metal stand of the tank",
}

LESSON_NUMBER_RULE = (
    "LESSON NUMBER (this first clip only): a small quiet line of plain white Arabic "
    "text «{text}» sitting in the upper-left corner for the whole clip — no card, no "
    "glass panel, no glow, no animation, no extra screen time, no dedicated shot"
)

DIALECT = (
    "Egyptian colloquial Arabic (اللهجة المصرية) in every caption and in the "
    "voice-over; never Modern Standard Arabic, never another dialect"
)

VOICE = (
    "VOICE: one single voice for the whole series — the presenter's warm male "
    "Egyptian-Arabic voice, identical timbre, pace and accent in every clip, no "
    "voice change between episodes"
)

HOLOGRAM_REALISM = (
    "PHOTOREALISM: every physical element is real and tangible (real metal, "
    "real cables and terminals, real glass, real dust and fingerprints, real "
    "sunlight); the holograms are additive light overlays projected onto those "
    "real objects — never flat 2D graphics, never cartoon UI, never a full-CGI "
    "look. Holograms are rich and layered but they never replace the real object"
)

TONE = (
    "TONE: instructional and useful — teach one clear fact per clip; no sales "
    "pitch, no price claims, no promises, no call to action; the only branding is "
    "the static phone plate in the background"
)

# أسماء قصيرة لعناصر الـHUD، بتستخدم في خطة الحركة عشان الجملة تفضل مقروءة
HUD_SHORT = {
    "hud_dashboard": "the dashboard panel",
    "holo_ring": "the rotating rings",
    "holo_bars": "the bar chart",
    "gauge_arc": "the gauge needle",
    "shield": "the shield icon",
    "gears": "the rotating gears",
    "waveform": "the waveform line",
    "bolt": "the lightning bolt",
    "datasheet_panel": "the datasheet panel",
    "exploded_view": "the exploded diagram",
    "floating_cards": "the floating cards",
    "numeric_readout": "the numeric readouts",
    "particles": "the particle field",
    "connector_arrows": "the energy arrows",
    "house_diagram": "the house diagram",
    "panel_array_holo": "the panel grid",
    "battery_gauge": "the battery gauge",
    "calculator_holo": "the calculator pad",
    "twin_devices": "the two comparison cards",
    "lesson_card": "the lesson card",
    "load_table": "the load table",
    "bill_hologram": "the bill hologram",
    "tier_bars": "the tier bars",
    "meter_digits": "the meter digits",
    "probe_meter": "the meter readout",
    "clamp_meter": "the clamp ring",
    "flow_diagram": "the energy-flow lines",
    "thermal_view": "the thermal overlay",
}

BEAT_TIMES = ["0–1.5", "1.5–3.5", "3.5–5.5", "5.5–7.5", "7.5–9", "9–10"]

CAMERA_MOTION_RULE = (
    "CAMERA IS ALWAYS MOVING: every clip carries at least two moves stacked — a "
    "push-in plus an orbit, or a micro dolly plus a slow tilt; there is no "
    "locked-off tripod frame anywhere in the series"
)

HOLOGRAM_MOTION = (
    "HOLOGRAM IS ALWAYS ALIVE: pulses travel along the arrows, counters count up, "
    "bars rise, rings rotate, panels assemble and dissolve; nothing in the overlay "
    "is ever frozen"
)

NEGATIVE_PROMPT = (
    "no on-screen watermark, no burned-in subtitles other than the specified "
    "Arabic caption, no English text on screen, no extra fingers or distorted "
    "hands, no duplicate presenter, no wardrobe or face drift, no logo changes, "
    "no camera shake beyond the specified move, no slow motion, no music drop-outs, "
    "no static talking head, no silent moments, no empty frame, no frozen hologram, "
    "no locked-off camera, no end card, no lesson-number card, no full-screen graphic "
    "card, no title slide"
)
