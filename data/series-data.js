/* بيانات السلسلة الأولى: ١٢ حلقة × ٦ مشاهد — نسخة من data/series_basics_12_episodes.json */
window.SPS_DATA = {
 "series": {
  "title": "أساسيات الكهرباء والطاقة الشمسية",
  "channel": "شمس النيل",
  "presenter": "أمين",
  "wardrobe_default": "A",
  "scene_seconds": 10,
  "episodes_per_series": 12,
  "scenes_per_episode": 6
 },
 "episodes": [
  {
   "number": 1,
   "title": "الطاقة = كمية الكهرباء المستهلكة",
   "topic": "يعني إيه «طاقة»؟ الكمية اللي بتشتريها من الكهربا",
   "lesson_no": "01",
   "card_title": "الطاقة = كمية الكهرباء المستهلكة",
   "wardrobe": "A",
   "scenes": [
    {
     "role": "intro",
     "preset": "hook",
     "bg": "solar_farm_golden",
     "hud": [
      "holo_ring",
      "particles",
      "hud_dashboard"
     ],
     "caption": "من الأول… الكهربا إزاي بتتحسب",
     "action": "ten-second montage cut on the beat: he turns to camera between the panel rows, then a real panel surface in close-up, then one hologram reveal over his open hand, ending on him facing the lens with the array behind him",
     "ends_on": "he faces camera, hologram rings still spinning, panel rows receding behind him",
     "wardrobe": "A",
     "wardrobe_note": "مشهد ميداني على الألواح — لبس شغل وخوذة"
    },
    {
     "preset": "explain",
     "bg": "control_room",
     "hud": [
      "meter_digits",
      "numeric_readout"
     ],
     "caption": "الطاقة = كمية الكهربا اللي استهلكتها",
     "action": "he rests one hand on the real kWh meter bolted to the console, taps its glass face, and the meter reading lifts off the device as a floating hologram of digits",
     "ends_on": "the lifted digits hover at chest height, his hand still on the meter",
     "wardrobe": "E",
     "wardrobe_note": "شرح في غرفة التحكم — جاكيت تقني رمادي"
    },
    {
     "preset": "macro",
     "bg": "utility_meter",
     "hud": [
      "meter_digits"
     ],
     "caption": "العداد بيقيس الكمية… مش السرعة",
     "action": "the sealed meter's digit drum turns slowly as a real load switches on, dust on the plastic cover catching the light",
     "ends_on": "the drum settles on a new digit, the hologram reading locking beside it",
     "wardrobe": "A",
     "wardrobe_note": "مشهد ميداني على الألواح — لبس شغل وخوذة"
    },
    {
     "preset": "home",
     "bg": "home_kitchen",
     "hud": [
      "calculator_holo",
      "numeric_readout"
     ],
     "caption": "كاتل ٢ كيلو لمدة نص ساعة = ١ كيلووات ساعة",
     "action": "he fills a real electric kettle, switches it on, and a holographic equation assembles over the steam while the real meter on the counter counts up",
     "ends_on": "steam rising past the glowing equation, his hand leaving the switch",
     "wardrobe": "H",
     "wardrobe_note": "داخل البيت/على المكتب — بولو من غير خوذة"
    },
    {
     "preset": "compare",
     "bg": "control_room",
     "hud": [
      "holo_bars",
      "twin_devices"
     ],
     "caption": "نفس الكهربا… استهلاك مختلف",
     "action": "a real kettle and a real LED lamp sit on two lit pedestals; he points from one to the other and the holographic bars above them rise to very different heights",
     "ends_on": "the two bars hold at different heights, his finger still raised between them",
     "wardrobe": "B",
     "wardrobe_note": "مقارنة/كشف بطولي — البدلة السودا بالنيون"
    },
    {
     "preset": "field",
     "bg": "rooftop_villa",
     "hud": [
      "hud_dashboard",
      "flow_diagram"
     ],
     "caption": "الكمية = قدرة × وقت… دي قاعدة الحساب",
     "action": "he walks along the villa roof toward the installed array, then turns and draws the equation in the air; the energy-flow lines light up along the rails",
     "ends_on": "he turns his shoulder toward the array, the flow lines still glowing along the rails",
     "wardrobe": "A",
     "wardrobe_note": "مشهد ميداني على الألواح — لبس شغل وخوذة"
    }
   ]
  },
  {
   "number": 2,
   "title": "الجهد الكهربي",
   "topic": "الجهد = الضغط اللي بيحرك الكهربا",
   "lesson_no": "02",
   "card_title": "الجهد الكهربي",
   "wardrobe": "A",
   "scenes": [
    {
     "preset": "explain",
     "bg": "water_demo",
     "hud": [
      "gauge_arc",
      "flow_diagram"
     ],
     "caption": "الجهد = ضغط الكهربا",
     "action": "he stands beside a real transparent water tank and taps the gauge on its side; a holographic pressure arc mirrors the real water level",
     "ends_on": "his finger on the tank gauge, the holographic arc matching the water line",
     "wardrobe": "D",
     "wardrobe_note": "تجربة/شرح معمل — بالطو أبيض"
    },
    {
     "preset": "gesture",
     "bg": "water_demo",
     "hud": [
      "flow_diagram",
      "numeric_readout"
     ],
     "caption": "الميّة العالية… بتدفع أقوى",
     "action": "he opens the real brass valve; water runs through the clear pipe while holographic arrows thicken with the flow and the pressure readout climbs",
     "ends_on": "the valve half open, water running, the readout steady at its higher value",
     "wardrobe": "D",
     "wardrobe_note": "تجربة/شرح معمل — بالطو أبيض"
    },
    {
     "preset": "macro",
     "bg": "workshop",
     "hud": [
      "probe_meter"
     ],
     "caption": "٢٢٠ فولت في بيتك",
     "action": "real multimeter probes touch the terminals of a socket on the bench; the display settles on 220 V and a holographic readout floats beside the real one",
     "ends_on": "the probes still touching, the 220 reading locked in both places",
     "wardrobe": "G",
     "wardrobe_note": "شغل إيد في الورشة — جاكيت أحمر/أسود وجوانتي"
    },
    {
     "preset": "explain",
     "bg": "workshop",
     "hud": [
      "waveform",
      "flow_diagram"
     ],
     "caption": "السلك الطويل بينزّل الجهد",
     "action": "he pulls a long coil of cable off a real reel and lays it across the bench; a holographic line shows the voltage sagging along its length",
     "ends_on": "his hand on the far end of the cable, the sagging line still visible above it",
     "wardrobe": "G",
     "wardrobe_note": "شغل إيد في الورشة — جاكيت أحمر/أسود وجوانتي"
    },
    {
     "preset": "compare",
     "bg": "control_room",
     "hud": [
      "numeric_readout",
      "twin_devices"
     ],
     "caption": "جهد البيت مش زي جهد البطارية",
     "action": "a real wall socket and a real 12 V battery sit on two pedestals; he points at each and two holographic readouts appear, 220 and 12",
     "ends_on": "both readouts glowing above the two real objects",
     "wardrobe": "B",
     "wardrobe_note": "مقارنة/كشف بطولي — البدلة السودا بالنيون"
    },
    {
     "preset": "field",
     "bg": "roof_install",
     "hud": [
      "hud_dashboard",
      "flow_diagram"
     ],
     "caption": "الجهد لوحده مش كفاية… محتاج التيار",
     "action": "he stands on the roof rails, points at the array, then turns to camera and raises two fingers to mark the next idea; flow lines run from the panels toward the inverter",
     "ends_on": "he turns back toward the array with two fingers still up, flow lines heading to the inverter",
     "wardrobe": "A",
     "wardrobe_note": "مشهد ميداني على الألواح — لبس شغل وخوذة"
    }
   ]
  },
  {
   "number": 3,
   "title": "التيار الكهربي",
   "topic": "التيار = كمية الشحنة اللي بتعدّي في الثانية",
   "lesson_no": "03",
   "card_title": "التيار الكهربي",
   "wardrobe": "A",
   "scenes": [
    {
     "preset": "install",
     "bg": "workshop",
     "hud": [
      "clamp_meter"
     ],
     "caption": "التيار = كمية الكهربا الماشية",
     "action": "he clamps a real clamp meter around a live cable on the bench; the jaws close with a click and a holographic amp reading appears around the cable",
     "ends_on": "the clamp still closed on the cable, the amp ring glowing around it",
     "wardrobe": "G",
     "wardrobe_note": "شغل إيد في الورشة — جاكيت أحمر/أسود وجوانتي"
    },
    {
     "preset": "macro",
     "bg": "macro_pcb",
     "hud": [
      "waveform",
      "numeric_readout"
     ],
     "caption": "أمبير… يعني شحنة بتعدّي في الثانية",
     "action": "extreme macro of copper traces with a bright current pulse travelling through them, a holographic waveform running alongside in real time",
     "ends_on": "the pulse exits frame right, the waveform still sweeping",
     "wardrobe": "A",
     "wardrobe_note": "مشهد ماكرو — الشخص مش في الكادر (اللبس للتوثيق بس)"
    },
    {
     "preset": "reveal",
     "bg": "device_macro",
     "hud": [
      "exploded_view",
      "datasheet_panel"
     ],
     "caption": "تيار أعلى… سلك أتخن",
     "action": "a real cable is cut and its copper cross-section shown on the pedestal; a digital caliper measures it while an exploded hologram compares two gauges",
     "ends_on": "the caliper jaws resting on the copper, the two gauges floating apart",
     "wardrobe": "A",
     "wardrobe_note": "مشهد ماكرو — الشخص مش في الكادر (اللبس للتوثيق بس)"
    },
    {
     "preset": "install",
     "bg": "workshop",
     "hud": [
      "thermal_view"
     ],
     "caption": "التيار الزيادة… القاطع بيفصل",
     "action": "he overloads a real miniature breaker on the DIN rail; the lever snaps down and a thermal overlay shows the wire cooling from orange back to blue",
     "ends_on": "the breaker lever down, the thermal overlay settling to cool blue",
     "wardrobe": "G",
     "wardrobe_note": "شغل إيد في الورشة — جاكيت أحمر/أسود وجوانتي"
    },
    {
     "preset": "gesture",
     "bg": "lab_bench",
     "hud": [
      "calculator_holo",
      "holo_bars"
     ],
     "caption": "القدرة = الجهد × التيار",
     "action": "he writes the equation on a holographic pad above the bench, then matches it to real readings on a power meter beside him",
     "ends_on": "the equation hovering, his hand withdrawing from the pad",
     "wardrobe": "D",
     "wardrobe_note": "تجربة/شرح معمل — بالطو أبيض"
    },
    {
     "preset": "field",
     "bg": "rooftop_villa",
     "hud": [
      "load_table",
      "hud_dashboard"
     ],
     "caption": "بقى عندنا قدرة… تعال نجمع الأحمال",
     "action": "he walks to the edge of the roof, turns to camera and gestures toward the house below as a holographic load table assembles in front of him",
     "ends_on": "he faces the house below, the load table half built in front of him",
     "wardrobe": "A",
     "wardrobe_note": "مشهد ميداني على الألواح — لبس شغل وخوذة"
    }
   ]
  },
  {
   "number": 4,
   "title": "القدرة وحساب الأحمال",
   "topic": "القدرة بالوات، وإزاي تجمع أحمال البيت",
   "lesson_no": "04",
   "card_title": "القدرة وحساب الأحمال",
   "wardrobe": "A",
   "scenes": [
    {
     "preset": "home",
     "bg": "home_kitchen",
     "hud": [
      "floating_cards",
      "numeric_readout"
     ],
     "caption": "كل جهاز مكتوب عليه قدرته بالوات",
     "action": "he turns a real kettle over to show its rating label, then a real fridge door label; each device lifts a small holographic card with its wattage",
     "ends_on": "his finger still under the fridge label, the two cards hovering in front of him",
     "wardrobe": "H",
     "wardrobe_note": "داخل البيت/على المكتب — بولو من غير خوذة"
    },
    {
     "preset": "home",
     "bg": "home_living",
     "hud": [
      "numeric_readout",
      "hud_dashboard"
     ],
     "caption": "التكييف لوحده بيسحب قد إيه",
     "action": "he picks up a real remote and switches the AC on; the wall unit starts and a holographic wattage counter climbs beside it",
     "ends_on": "the counter holding at its running value, the remote still in his hand",
     "wardrobe": "H",
     "wardrobe_note": "داخل البيت/على المكتب — بولو من غير خوذة"
    },
    {
     "preset": "gesture",
     "bg": "control_room",
     "hud": [
      "load_table",
      "holo_bars"
     ],
     "caption": "اجمع أحمالك… جهاز جهاز",
     "action": "he adds appliances to a holographic table with small hand gestures; rows fill in one after another and the total row lights up",
     "ends_on": "the total row glowing, his hands open either side of the table",
     "wardrobe": "E",
     "wardrobe_note": "شرح في غرفة التحكم — جاكيت تقني رمادي"
    },
    {
     "preset": "install",
     "bg": "workshop",
     "hud": [
      "exploded_view",
      "datasheet_panel"
     ],
     "caption": "مجموع الأحمال بيحدد المقاس",
     "action": "he opens a real distribution board, points at the main breaker, and an exploded hologram shows the breaker rating matching the summed load",
     "ends_on": "his finger on the breaker's rating label, the hologram locked in place",
     "wardrobe": "G",
     "wardrobe_note": "شغل إيد في الورشة — جاكيت أحمر/أسود وجوانتي"
    },
    {
     "preset": "compare",
     "bg": "control_room",
     "hud": [
      "holo_bars",
      "twin_devices"
     ],
     "caption": "مش كل الأجهزة شغالة في نفس اللحظة",
     "action": "two holographic bar sets stand side by side, one showing everything connected and one showing what actually runs together; the second set drops as he pushes it with his palm",
     "ends_on": "the lower bar set settled, his palm still against it",
     "wardrobe": "B",
     "wardrobe_note": "مقارنة/كشف بطولي — البدلة السودا بالنيون"
    },
    {
     "preset": "explain",
     "bg": "bill_table",
     "hud": [
      "bill_hologram",
      "numeric_readout"
     ],
     "caption": "الأحمال دي بتتحول لفاتورة",
     "action": "he sits at the desk, sets a real electricity bill flat and lines up the totals with a pen; a hologram of the bill opens above it",
     "ends_on": "the pen resting on the total line, the bill hologram open above the paper",
     "wardrobe": "H",
     "wardrobe_note": "داخل البيت/على المكتب — بولو من غير خوذة"
    }
   ]
  },
  {
   "number": 5,
   "title": "فاتورة الكهرباء والشرائح",
   "topic": "إزاي الفاتورة بتتحسب بالشرائح من غير أرقام أسعار ثابتة",
   "lesson_no": "05",
   "card_title": "فاتورة الكهرباء والشرائح",
   "wardrobe": "A",
   "scenes": [
    {
     "preset": "explain",
     "bg": "bill_table",
     "hud": [
      "bill_hologram"
     ],
     "caption": "الفاتورة مش سعر واحد",
     "action": "he holds a real bill up to the lamp and points at the consumption bands printed on it; a holographic copy separates the bands into stacked strips",
     "ends_on": "the bill still raised, the strips hovering in a stack beside it",
     "wardrobe": "H",
     "wardrobe_note": "داخل البيت/على المكتب — بولو من غير خوذة"
    },
    {
     "preset": "gesture",
     "bg": "control_room",
     "hud": [
      "tier_bars",
      "numeric_readout"
     ],
     "caption": "الشريحة بتغلى كل ما تستهلك أكتر",
     "action": "he pushes a holographic slider upward; the tier bars light one after another as the level rises and a readout tracks the step",
     "ends_on": "the slider at its new height, the top tier still lit",
     "wardrobe": "E",
     "wardrobe_note": "شرح في غرفة التحكم — جاكيت تقني رمادي"
    },
    {
     "preset": "macro",
     "bg": "utility_meter",
     "hud": [
      "meter_digits"
     ],
     "caption": "قارن العداد بالفاتورة",
     "action": "the real meter drum and a paper bill sit in the same frame; his finger moves from the meter digits to the printed reading, and a hologram underlines the match",
     "ends_on": "his finger still on the printed reading, the underline glowing",
     "wardrobe": "A",
     "wardrobe_note": "مشهد ميداني على الألواح — لبس شغل وخوذة"
    },
    {
     "preset": "home",
     "bg": "home_living",
     "hud": [
      "numeric_readout",
      "hud_dashboard"
     ],
     "caption": "التكييف هو اللي بيرفع الفاتورة",
     "action": "he points the remote at the AC, then at a holographic bill climbing beside the unit; he lowers the set temperature and the bill number rises further",
     "ends_on": "the higher bill number holding, the remote lowered at his side",
     "wardrobe": "H",
     "wardrobe_note": "داخل البيت/على المكتب — بولو من غير خوذة"
    },
    {
     "preset": "explain",
     "bg": "bill_table",
     "hud": [
      "holo_bars",
      "load_table"
     ],
     "caption": "قلّل الاستهلاك… تنزل شريحة",
     "action": "he crosses out two heavy rows on a real bill with a pen and moves them to a cooler time slot on a holographic schedule; the bars drop a step",
     "ends_on": "the bars one step lower, the pen still on the paper",
     "wardrobe": "H",
     "wardrobe_note": "داخل البيت/على المكتب — بولو من غير خوذة"
    },
    {
     "preset": "gesture",
     "bg": "control_room",
     "hud": [
      "gauge_arc",
      "hud_dashboard"
     ],
     "caption": "تعال نحسب استهلاكك اليومي",
     "action": "he turns from the desk to the console and sweeps a holographic day arc into view, the needle starting at zero",
     "ends_on": "the day arc open in front of him, the needle at zero",
     "wardrobe": "E",
     "wardrobe_note": "شرح في غرفة التحكم — جاكيت تقني رمادي"
    }
   ]
  },
  {
   "number": 6,
   "title": "الاستهلاك اليومي",
   "topic": "إزاي تحوّل أحمالك لرقم كيلووات ساعة في اليوم",
   "lesson_no": "06",
   "card_title": "الاستهلاك اليومي",
   "wardrobe": "A",
   "scenes": [
    {
     "preset": "gesture",
     "bg": "control_room",
     "hud": [
      "gauge_arc",
      "numeric_readout"
     ],
     "caption": "استهلاكك اليومي بالكيلووات ساعة",
     "action": "he sets a holographic dial to the day's total; the gauge needle sweeps and settles while the number locks beside it",
     "ends_on": "the needle settled, the locked number glowing at his shoulder",
     "wardrobe": "E",
     "wardrobe_note": "شرح في غرفة التحكم — جاكيت تقني رمادي"
    },
    {
     "preset": "home",
     "bg": "home_kitchen",
     "hud": [
      "numeric_readout",
      "hud_dashboard"
     ],
     "caption": "الجهاز الشغال ٢٤ ساعة… احسبه ٢٤",
     "action": "he opens the real fridge, checks the label inside, closes the door and taps a holographic clock that fills a full 24-hour ring",
     "ends_on": "the 24-hour ring complete, his hand still on the door handle",
     "wardrobe": "H",
     "wardrobe_note": "داخل البيت/على المكتب — بولو من غير خوذة"
    },
    {
     "preset": "macro",
     "bg": "device_macro",
     "hud": [
      "meter_digits"
     ],
     "caption": "عدّاد صغير بيقولك الحقيقة",
     "action": "a real plug-in energy meter sits on the pedestal with an appliance plugged into it; the kWh digits climb and a hologram mirrors them",
     "ends_on": "the digits still climbing, the mirrored hologram in sync",
     "wardrobe": "A",
     "wardrobe_note": "مشهد ماكرو — الشخص مش في الكادر (اللبس للتوثيق بس)"
    },
    {
     "preset": "gesture",
     "bg": "control_room",
     "hud": [
      "load_table",
      "calculator_holo"
     ],
     "caption": "اضرب القدرة في الساعات",
     "action": "he works through a holographic table, device by device, each row multiplying watts by hours until the total row fills",
     "ends_on": "the total row complete, his hands opening away from the table",
     "wardrobe": "E",
     "wardrobe_note": "شرح في غرفة التحكم — جاكيت تقني رمادي"
    },
    {
     "preset": "field",
     "bg": "roof_install",
     "hud": [
      "flow_diagram",
      "panel_array_holo"
     ],
     "caption": "الاستهلاك اليومي هو أساس التصميم",
     "action": "he stands among the rails, points at the sky for the sun hours and then at the roof space for the array; a flow diagram ties the daily need to the array",
     "ends_on": "his arm still pointing at the roof space, the diagram linked above the rails",
     "wardrobe": "A",
     "wardrobe_note": "مشهد ميداني على الألواح — لبس شغل وخوذة"
    },
    {
     "preset": "gesture",
     "bg": "control_room",
     "hud": [
      "panel_array_holo",
      "numeric_readout"
     ],
     "caption": "بقى معاك رقم… تعال نجيب عدد الألواح",
     "action": "he pulls a holographic grid of panels down in front of him and turns to camera, the daily number still floating at his shoulder",
     "ends_on": "the panel grid hovering, the daily number beside it",
     "wardrobe": "E",
     "wardrobe_note": "شرح في غرفة التحكم — جاكيت تقني رمادي"
    }
   ]
  },
  {
   "number": 7,
   "title": "كم لوح محتاج؟",
   "topic": "حساب عدد الألواح من الاستهلاك والفواقد",
   "lesson_no": "07",
   "card_title": "كم لوح محتاج",
   "wardrobe": "A",
   "scenes": [
    {
     "preset": "gesture",
     "bg": "control_room",
     "hud": [
      "calculator_holo",
      "panel_array_holo"
     ],
     "caption": "عدد الألواح = استهلاكك ÷ إنتاج اللوح",
     "action": "he draws the division on a holographic pad; panel tiles fly out of the pad and snap into a grid in the air",
     "ends_on": "the grid complete, the equation still open above it",
     "wardrobe": "E",
     "wardrobe_note": "شرح في غرفة التحكم — جاكيت تقني رمادي"
    },
    {
     "preset": "field",
     "bg": "solar_farm_day",
     "hud": [
      "numeric_readout",
      "datasheet_panel"
     ],
     "caption": "اللوح في الشمس مش بيدي كفاءته الكاملة",
     "action": "he kneels beside a real panel and taps its rating label; a hologram shows the label figure and a lower real-world figure beside it",
     "ends_on": "his finger on the label, the two figures floating side by side",
     "wardrobe": "A",
     "wardrobe_note": "مشهد ميداني على الألواح — لبس شغل وخوذة"
    },
    {
     "preset": "gesture",
     "bg": "control_room",
     "hud": [
      "holo_bars",
      "load_table"
     ],
     "caption": "خصم الفواقد… حوالي ٢٠٪",
     "action": "he lists the losses on the holographic table — dust, heat, cable, inverter — and the bars shrink step by step to a lower total",
     "ends_on": "the reduced bars holding, his hand closing the list",
     "wardrobe": "E",
     "wardrobe_note": "شرح في غرفة التحكم — جاكيت تقني رمادي"
    },
    {
     "preset": "install",
     "bg": "roof_install",
     "hud": [
      "panel_array_holo"
     ],
     "caption": "المساحة بتحكم العدد برضه",
     "action": "he measures the rail span with a real tape measure, then lays a holographic panel layout over the actual roof area; two tiles overlap the edge and slide back into place",
     "ends_on": "the tape measure retracting, the layout fitted inside the roof edge",
     "wardrobe": "A",
     "wardrobe_note": "مشهد ميداني على الألواح — لبس شغل وخوذة"
    },
    {
     "preset": "gesture",
     "bg": "control_room",
     "hud": [
      "numeric_readout",
      "panel_array_holo"
     ],
     "caption": "النتيجة… عدد ألواح محدد",
     "action": "he closes the calculation and a single number locks in the middle of the grid; he taps it once and the panels arrange themselves in rows",
     "ends_on": "the number glowing over the arranged rows, his finger withdrawing",
     "wardrobe": "E",
     "wardrobe_note": "شرح في غرفة التحكم — جاكيت تقني رمادي"
    },
    {
     "preset": "install",
     "bg": "workshop",
     "hud": [
      "flow_diagram",
      "exploded_view"
     ],
     "caption": "الألواح جابت كهربا… مين هينظمها؟",
     "action": "he lifts a real inverter onto the bench and sets it down facing camera, then turns his head toward it with a questioning look",
     "ends_on": "his hand resting on the inverter's top edge, his eyes on it",
     "wardrobe": "G",
     "wardrobe_note": "شغل إيد في الورشة — جاكيت أحمر/أسود وجوانتي"
    }
   ]
  },
  {
   "number": 8,
   "title": "الإنفرتر",
   "topic": "الإنفرتر: التحويل، الاختيار، والحرارة",
   "lesson_no": "08",
   "card_title": "الإنفرتر",
   "wardrobe": "A",
   "scenes": [
    {
     "preset": "install",
     "bg": "inverter_wall",
     "hud": [
      "flow_diagram",
      "numeric_readout"
     ],
     "caption": "الإنفرتر بيحوّل ويظبط",
     "action": "he stands beside a real wall-mounted hybrid inverter and presses its screen; the status LED turns green and flow lines light along the conduit",
     "ends_on": "the green LED lit, his finger leaving the screen",
     "wardrobe": "A",
     "wardrobe_note": "مشهد ميداني على الألواح — لبس شغل وخوذة"
    },
    {
     "preset": "reveal",
     "bg": "device_macro",
     "hud": [
      "waveform",
      "exploded_view"
     ],
     "caption": "داخل مستمر… خارج متردد",
     "action": "the inverter's cover is off on the pedestal; the real board is visible while two holographic waveforms run above it, one flat and one alternating",
     "ends_on": "both waveforms holding above the open board",
     "wardrobe": "A",
     "wardrobe_note": "مشهد ماكرو — الشخص مش في الكادر (اللبس للتوثيق بس)"
    },
    {
     "preset": "gesture",
     "bg": "control_room",
     "hud": [
      "load_table",
      "holo_bars"
     ],
     "caption": "قدرة الإنفرتر أكبر من مجموع أحمالك",
     "action": "he drags the load bars under a holographic ceiling line, then pulls the ceiling up until every bar fits beneath it",
     "ends_on": "the ceiling line above all the bars, his hand still raised",
     "wardrobe": "E",
     "wardrobe_note": "شرح في غرفة التحكم — جاكيت تقني رمادي"
    },
    {
     "preset": "install",
     "bg": "workshop",
     "hud": [
      "thermal_view",
      "numeric_readout"
     ],
     "caption": "الحر بيقلل قدرته",
     "action": "he aims a real thermal camera at a running inverter; the thermal overlay shows the heatsink heating and the output readout stepping down",
     "ends_on": "the thermal overlay steady, the output number lower",
     "wardrobe": "G",
     "wardrobe_note": "شغل إيد في الورشة — جاكيت أحمر/أسود وجوانتي"
    },
    {
     "preset": "compare",
     "bg": "inverter_wall",
     "hud": [
      "hud_dashboard",
      "flow_diagram"
     ],
     "caption": "فيه أنواع… وكل نوع ليه شغل",
     "action": "he taps the inverter screen and three system diagrams stack in front of him; he points at each in turn as its flow lines light up",
     "ends_on": "the third diagram lit, his hand still on the screen",
     "wardrobe": "A",
     "wardrobe_note": "مشهد ميداني على الألواح — لبس شغل وخوذة"
    },
    {
     "preset": "explain",
     "bg": "battery_bank",
     "hud": [
      "battery_gauge",
      "flow_diagram"
     ],
     "caption": "الكهربا اللي بالليل بتيجي من البطارية",
     "action": "he walks along the real battery rack and rests a hand on one unit; a holographic gauge fills above the rack as the flow line reverses toward the house",
     "ends_on": "his hand on the battery top, the gauge filling above the rack",
     "wardrobe": "C",
     "wardrobe_note": "غرفة بطاريات — يونيفورم الشركة"
    }
   ]
  },
  {
   "number": 9,
   "title": "البطاريات",
   "topic": "السعة، الجهد، وعمق التفريغ والعمر",
   "lesson_no": "09",
   "card_title": "البطاريات",
   "wardrobe": "A",
   "scenes": [
    {
     "preset": "explain",
     "bg": "battery_bank",
     "hud": [
      "battery_gauge",
      "numeric_readout"
     ],
     "caption": "البطارية بتخزن… مش بتولّد",
     "action": "he taps a real battery terminal with a wrench, then points at the charge gauge; a holographic battery outline fills beside the rack",
     "ends_on": "the holographic battery half full, his wrench resting on the terminal",
     "wardrobe": "C",
     "wardrobe_note": "غرفة بطاريات — يونيفورم الشركة"
    },
    {
     "preset": "macro",
     "bg": "device_macro",
     "hud": [
      "datasheet_panel"
     ],
     "caption": "السعة بالأمبير ساعة… والجهد جنبها",
     "action": "close on a real battery label; his finger traces the Ah and V figures, and a holographic datasheet repeats them in Arabic rows",
     "ends_on": "his finger still on the Ah figure, the datasheet panel open beside it",
     "wardrobe": "A",
     "wardrobe_note": "مشهد ماكرو — الشخص مش في الكادر (اللبس للتوثيق بس)"
    },
    {
     "preset": "gesture",
     "bg": "control_room",
     "hud": [
      "calculator_holo",
      "battery_gauge"
     ],
     "caption": "حوّلها لكيلووات ساعة عشان تحسب",
     "action": "he writes the Ah × V conversion on the holographic pad; the battery gauge beside it switches its units to kWh",
     "ends_on": "the converted number glowing, the gauge showing kWh",
     "wardrobe": "E",
     "wardrobe_note": "شرح في غرفة التحكم — جاكيت تقني رمادي"
    },
    {
     "preset": "explain",
     "bg": "battery_bank",
     "hud": [
      "battery_gauge",
      "thermal_view"
     ],
     "caption": "متفرغهاش للآخر… عمرها بيقصر",
     "action": "he points at a real battery monitor showing a deep discharge; the holographic gauge drains past the safe line and a warning edge glows red",
     "ends_on": "the gauge stopped at the safe line, the warning edge still red",
     "wardrobe": "C",
     "wardrobe_note": "غرفة بطاريات — يونيفورم الشركة"
    },
    {
     "preset": "compare",
     "bg": "workshop",
     "hud": [
      "twin_devices",
      "datasheet_panel"
     ],
     "caption": "الليثيوم أطول عمر… والرصاص أرخص",
     "action": "a real lithium battery and a real lead-acid battery sit on two pedestals; he weighs each with one hand and two holographic comparison columns rise",
     "ends_on": "both columns level, his hands on the two batteries",
     "wardrobe": "G",
     "wardrobe_note": "شغل إيد في الورشة — جاكيت أحمر/أسود وجوانتي"
    },
    {
     "preset": "gesture",
     "bg": "control_room",
     "hud": [
      "flow_diagram",
      "house_diagram"
     ],
     "caption": "بقى عندك مخزون… تعال نشوف الأنظمة",
     "action": "he steps back and three small system holograms rise in a row, each with a battery block in a different position",
     "ends_on": "the three system holograms steady in a row",
     "wardrobe": "E",
     "wardrobe_note": "شرح في غرفة التحكم — جاكيت تقني رمادي"
    }
   ]
  },
  {
   "number": 10,
   "title": "أون جريد / أوف جريد / هجين",
   "topic": "الفرق بين الأنظمة الثلاثة ومتى تختار كل واحد",
   "lesson_no": "10",
   "card_title": "أون جريد وأوف جريد وهجين",
   "wardrobe": "A",
   "scenes": [
    {
     "preset": "gesture",
     "bg": "control_room",
     "hud": [
      "flow_diagram",
      "house_diagram"
     ],
     "caption": "تلات أنظمة… كل واحد ليه شغل",
     "action": "he opens three holographic system diagrams in a row and walks along them, each one lighting as he passes",
     "ends_on": "the third diagram lit, his hand still extended toward it",
     "wardrobe": "E",
     "wardrobe_note": "شرح في غرفة التحكم — جاكيت تقني رمادي"
    },
    {
     "preset": "field",
     "bg": "rooftop_villa",
     "hud": [
      "flow_diagram",
      "meter_digits"
     ],
     "caption": "أون جريد… من غير بطاريات",
     "action": "he stands on the roof and points from the array straight to the street meter below; the flow line runs out of the frame toward the grid",
     "ends_on": "the flow line leaving frame, his arm still pointing outward",
     "wardrobe": "A",
     "wardrobe_note": "مشهد ميداني على الألواح — لبس شغل وخوذة"
    },
    {
     "preset": "field",
     "bg": "solar_farm_golden",
     "hud": [
      "battery_gauge",
      "flow_diagram"
     ],
     "caption": "أوف جريد… مستقل بالكامل",
     "action": "he walks between the panels at sunset, then turns toward a small equipment room; the flow line loops back into a battery block with no grid line at all",
     "ends_on": "the closed loop glowing, his back half turned to the equipment room",
     "wardrobe": "A",
     "wardrobe_note": "مشهد ميداني على الألواح — لبس شغل وخوذة"
    },
    {
     "preset": "install",
     "bg": "inverter_wall",
     "hud": [
      "flow_diagram",
      "hud_dashboard"
     ],
     "caption": "هجين… الاتنين مع بعض",
     "action": "he opens the inverter's app on a real tablet and taps two paths; both the grid line and the battery line light up at once",
     "ends_on": "both lines lit, the tablet still in his hands",
     "wardrobe": "A",
     "wardrobe_note": "مشهد ميداني على الألواح — لبس شغل وخوذة"
    },
    {
     "preset": "compare",
     "bg": "control_room",
     "hud": [
      "load_table",
      "holo_bars"
     ],
     "caption": "كل نظام ليه تكلفة واعتمادية",
     "action": "he sets three holographic rows side by side, weighting them with his hands: cost on one side, reliability on the other",
     "ends_on": "the three rows aligned, his hands apart above them",
     "wardrobe": "B",
     "wardrobe_note": "مقارنة/كشف بطولي — البدلة السودا بالنيون"
    },
    {
     "preset": "install",
     "bg": "workshop",
     "hud": [
      "exploded_view",
      "shield"
     ],
     "caption": "أي نظام محتاج حماية صح",
     "action": "he reaches into a real breaker box and pulls out a miniature breaker, holding it up as a holographic shield icon forms around it",
     "ends_on": "the breaker held up, the shield icon complete around it",
     "wardrobe": "G",
     "wardrobe_note": "شغل إيد في الورشة — جاكيت أحمر/أسود وجوانتي"
    }
   ]
  },
  {
   "number": 11,
   "title": "الحماية والتأريض والكابلات",
   "topic": "القواطع، مانعة الصواعق، التأريض، ومقاس الكابل",
   "lesson_no": "11",
   "card_title": "الحماية والتأريض والكابلات",
   "wardrobe": "A",
   "scenes": [
    {
     "preset": "install",
     "bg": "workshop",
     "hud": [
      "exploded_view",
      "numeric_readout"
     ],
     "caption": "القاطع بيحمي السلك والجهاز",
     "action": "he clips a real breaker onto the DIN rail and switches it on; an exploded hologram shows the current path through the contacts",
     "ends_on": "the breaker switched on, the exploded path still open beside it",
     "wardrobe": "G",
     "wardrobe_note": "شغل إيد في الورشة — جاكيت أحمر/أسود وجوانتي"
    },
    {
     "preset": "macro",
     "bg": "device_macro",
     "hud": [
      "waveform",
      "shield"
     ],
     "caption": "زيادة الجهد المفاجئة ليها حماية",
     "action": "a real surge protection device sits on the pedestal; a spike runs along the holographic waveform and is absorbed at the device with a bright flash",
     "ends_on": "the waveform flattened after the flash, the device still in frame",
     "wardrobe": "A",
     "wardrobe_note": "مشهد ماكرو — الشخص مش في الكادر (اللبس للتوثيق بس)"
    },
    {
     "preset": "field",
     "bg": "roof_install",
     "hud": [
      "flow_diagram",
      "shield"
     ],
     "caption": "التأريض مش رفاهية",
     "action": "he drives a real copper earth rod into the ground beside the building and clamps the conductor to it; a hologram traces the fault path safely to earth",
     "ends_on": "the clamp tightened on the rod, the earth path glowing down into the ground",
     "wardrobe": "A",
     "wardrobe_note": "مشهد ميداني على الألواح — لبس شغل وخوذة"
    },
    {
     "preset": "macro",
     "bg": "device_macro",
     "hud": [
      "datasheet_panel",
      "numeric_readout"
     ],
     "caption": "الكابل الأتخن… أقل سخونة",
     "action": "two real cable cross-sections sit side by side with a caliper on each; a holographic table maps current to cross-section",
     "ends_on": "both calipers locked, the table's highlighted row glowing",
     "wardrobe": "A",
     "wardrobe_note": "مشهد ماكرو — الشخص مش في الكادر (اللبس للتوثيق بس)"
    },
    {
     "preset": "install",
     "bg": "workshop",
     "hud": [
      "thermal_view"
     ],
     "caption": "الوصل الضعيف بيعمل حرارة",
     "action": "he crimps a real MC4 connector, plugs it in, then the thermal overlay shows a hot ring at a badly seated joint which he re-seats until it cools",
     "ends_on": "the joint cooled to blue, his hand still on the connector",
     "wardrobe": "G",
     "wardrobe_note": "شغل إيد في الورشة — جاكيت أحمر/أسود وجوانتي"
    },
    {
     "preset": "macro",
     "bg": "panel_close",
     "hud": [
      "numeric_readout"
     ],
     "caption": "ركّب صح… وبعدها حافظ عليه",
     "action": "the camera settles on a real panel surface with a visible layer of dust and a squeegee resting on the frame; a hologram shows the output number dropping",
     "ends_on": "the dusty surface filling frame, the output number low in the corner",
     "wardrobe": "A",
     "wardrobe_note": "مشهد ماكرو — الشخص مش في الكادر (اللبس للتوثيق بس)"
    }
   ]
  },
  {
   "number": 12,
   "title": "الصيانة والتنظيف",
   "topic": "تنظيف الألواح، الفحص الحراري، ومراجعة الوصلات",
   "lesson_no": "12",
   "card_title": "الصيانة والتنظيف",
   "wardrobe": "A",
   "scenes": [
    {
     "preset": "install",
     "bg": "panel_close",
     "hud": [
      "numeric_readout",
      "hud_dashboard"
     ],
     "caption": "التراب بياخد من إنتاجك",
     "action": "he drags a real squeegee across the dusty panel; a clean stripe appears and the holographic output number climbs with it",
     "ends_on": "the clean stripe half way across, the number climbing",
     "wardrobe": "A",
     "wardrobe_note": "مشهد ماكرو — الشخص مش في الكادر (اللبس للتوثيق بس)"
    },
    {
     "preset": "field",
     "bg": "roof_install",
     "hud": [
      "hud_dashboard"
     ],
     "caption": "نضّف الصبح… مش في عز الشمس",
     "action": "he washes the array in early morning light, water running off the frame; the sun is still low behind him",
     "ends_on": "water dripping off the frame, his hand on the hose",
     "wardrobe": "A",
     "wardrobe_note": "مشهد ميداني على الألواح — لبس شغل وخوذة"
    },
    {
     "preset": "install",
     "bg": "device_macro",
     "hud": [
      "thermal_view",
      "datasheet_panel"
     ],
     "caption": "كاميرا حرارية تكشف المشكلة",
     "action": "he scans the real connections with a thermal camera; a hot spot pulses orange on the screen and he marks it with a pen",
     "ends_on": "the pen mark beside the hot connection, the thermal screen still up",
     "wardrobe": "A",
     "wardrobe_note": "مشهد ماكرو — الشخص مش في الكادر (اللبس للتوثيق بس)"
    },
    {
     "preset": "install",
     "bg": "workshop",
     "hud": [
      "datasheet_panel",
      "shield"
     ],
     "caption": "كل سنة راجع الوصلات",
     "action": "he checks the torque on a real terminal with a torque wrench; it clicks and he ticks a box on a paper checklist",
     "ends_on": "the wrench clicked, the pen ticking the checklist box",
     "wardrobe": "G",
     "wardrobe_note": "شغل إيد في الورشة — جاكيت أحمر/أسود وجوانتي"
    },
    {
     "preset": "gesture",
     "bg": "control_room",
     "hud": [
      "hud_dashboard",
      "load_table"
     ],
     "caption": "سجّل كل صيانة تعرف تطمن",
     "action": "he fills a maintenance log on the console screen and a holographic timeline of past visits stacks up beside it",
     "ends_on": "the log entry saved, the timeline complete beside him",
     "wardrobe": "E",
     "wardrobe_note": "شرح في غرفة التحكم — جاكيت تقني رمادي"
    },
    {
     "preset": "field",
     "bg": "rooftop_villa",
     "hud": [
      "hud_dashboard",
      "flow_diagram"
     ],
     "caption": "خد القاعدة دي معاك… وشمسك بتشتغل",
     "action": "he walks the rooftop at golden hour, points once at the array, then turns to camera and closes the series with a nod while the energy-flow lines settle over the roof",
     "ends_on": "he faces camera on the roof with the flow lines settled behind him",
     "wardrobe": "A",
     "wardrobe_note": "خاتمة السلسلة في المحطة — لبس شغل وخوذة"
    }
   ]
  }
 ]
};
