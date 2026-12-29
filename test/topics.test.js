/* اختبار محلي: المولّد بيطلّع ١٢ حلقة حقيقية لكل موضوع + الشيت بيتقرأ */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const ctx = { window: {}, console };
ctx.globalThis = ctx.window;
vm.createContext(ctx);
["assets/config.js", "assets/labels.js", "assets/topics.js", "assets/scaffold.js",
 "assets/prompt.js", "assets/planner.js"].forEach(function (f) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx, { filename: f });
});
vm.runInContext(fs.readFileSync(path.join(ROOT, "data/series-data.js"), "utf8"), ctx, { filename: "series-data.js" });
vm.runInContext(fs.readFileSync(path.join(ROOT, "vendor/xlsx.bundle.min.js"), "utf8"), ctx, { filename: "xlsx" });
vm.runInContext(fs.readFileSync(path.join(ROOT, "assets/sheet.js"), "utf8"), ctx, { filename: "sheet.js" });

const W = ctx.window;
const { SPS_SCAFFOLD, SPS_PLANNER, SPS_SHEET, XLSX } = W;

const TOPICS = ["البطاريات", "الإنفرترات", "حساب الأحمال", "الألواح الشمسية", "مضخات المياه", "أساسيات الكهرباء"];
const LATIN = /[a-zA-Z]/;
const failures = [];
function check(cond, msg) { if (!cond) failures.push(msg); }

const signatures = {};
const report = [];

for (const topic of TOPICS) {
  const gen = SPS_SCAFFOLD.generate(topic);
  const data = gen.data;
  const raw = JSON.stringify(data);
  check(data.episodes.length === 12, topic + ": عدد الحلقات " + data.episodes.length);
  check(!/TODO/i.test(raw), topic + ": فيه TODO في الناتج");
  check(raw.indexOf("TODO") === -1, topic + ": فيه كلمة TODO");

  const series = SPS_PLANNER.load(data);      // بيمر على validate()
  const rows = SPS_PLANNER.plan(series);      // ٧٢ صف
  check(rows.length === 72, topic + ": الصفوف " + rows.length);

  const titles = data.episodes.map(e => e.title);
  check(new Set(titles).size === 12, topic + ": عناوين مكررة");
  check(new Set(data.episodes.map(e => e.topic)).size === 12, topic + ": مواضيع مكررة");
  check(new Set(data.episodes.map(e => e.card_title)).size === 12, topic + ": كروت مكررة");

  let caps = [];
  data.episodes.forEach((ep, i) => {
    check(ep.scenes.length === 6, topic + " حلقة " + (i + 1) + ": مشاهد " + ep.scenes.length);
    ep.scenes.forEach((s, j) => {
      check(!LATIN.test(s.caption || ""), topic + " حلقة " + (i + 1) + " مشهد " + (j + 1) + ": كابشن فيه لاتيني: " + s.caption);
      check((s.caption || "").trim().length > 0, topic + " كابشن فاضي");
      check(!/TODO/i.test(s.action || ""), topic + " action فيه TODO");
      check(!/TODO/i.test(s.ends_on || ""), topic + " ends_on فيه TODO");
      caps.push(s.caption);
    });
  });
  check(new Set(caps).size === caps.length, topic + ": كابشنات مكررة داخل نفس السلسلة (" + caps.length + ")");
  // كابشن ٤–٧ كلمات (باستثناء سؤال/جملة فيها "…" مقصود)
  const longCaps = caps.filter(c => c.split(/\s+/).length > 9);
  check(longCaps.length === 0, topic + ": كابشنات طويلة: " + longCaps.join(" | "));

  // الشيت: بناء + قراءة تانية
  const buf = SPS_SHEET.writeArrayBuffer(series, rows);
  const wb = XLSX.read(buf, { type: "array" });
  check(wb.SheetNames.length === 4, topic + ": تابات " + wb.SheetNames.length);
  const main = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1 });
  check(main.length === 73, topic + ": صفوف تاب المشاهد " + main.length);
  const flat = main.flat().join(" ");
  check(flat.indexOf("TODO") === -1, topic + ": TODO جوه الشيت");

  signatures[topic] = titles.join("|");
  report.push({
    topic,
    profile: gen.meta.profileLabel,
    titles,
    firstCaptions: data.episodes.slice(0, 3).map(e => e.scenes.map(s => s.caption)),
    seriesTitle: data.series.title,
    rows: rows.length
  });
}

// اختلاف فعلي بين المواضيع
const keys = Object.keys(signatures);
for (let i = 0; i < keys.length; i++) {
  for (let j = i + 1; j < keys.length; j++) {
    check(signatures[keys[i]] !== signatures[keys[j]], "نفس العناوين بين " + keys[i] + " و " + keys[j]);
  }
}

console.log(JSON.stringify(report, null, 1));
console.log("\n" + (failures.length ? "FAILURES:\n - " + failures.join("\n - ") : "ALL CHECKS PASSED (" + TOPICS.length + " مواضيع)"));
process.exit(failures.length ? 1 : 0);
