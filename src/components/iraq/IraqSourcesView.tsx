import { useMemo, useState } from "react";
import { Building2, ExternalLink, FileCheck, Search, ShieldCheck } from "lucide-react";
import {
  IRAQ_COMPOSITE_INDEX_METHODOLOGY,
  IRAQ_COVERAGE_MATRIX,
  IRAQ_OFFICIAL_SOURCES,
  type IraqSourceCategory,
} from "@/data/countries/iraq/sources";

const CATEGORIES: Array<"الكل" | IraqSourceCategory> = [
  "الكل",
  "التعليم العالي والقبول المركزي (الحكومة الاتحادية)",
  "التعليم العالي في إقليم كردستان العراق",
  "الإحصاءات الوطنية ومجلس الخدمة وسوق العمل",
  "النقابات المهنية العراقية",
  "المصادر الدولية الموثوقة (بيانات العراق)",
];

export function IraqSourcesView() {
  const [cat, setCat] = useState<"الكل" | IraqSourceCategory>("الكل");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return IRAQ_OFFICIAL_SOURCES.filter((s) => {
      if (cat !== "الكل" && s.category !== cat) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        (s.englishName && s.englishName.toLowerCase().includes(q)) ||
        s.extractedData.toLowerCase().includes(q)
      );
    });
  }, [cat, search]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <div className="border-b border-border pb-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-3.5 py-1 text-xs font-bold text-brand mb-3">
          <ShieldCheck className="size-3.5" />
          <span>🇮🇶 شبكة المصادر الرسمية المعتمدة — جمهورية العراق (2026)</span>
        </div>
        <h1 className="font-display text-3xl font-black sm:text-4xl text-foreground">
          المصادر الرسمية لبيانات العراق وسوق العمل
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-8 text-muted-foreground">
          جميع بيانات النسخة العراقية مستخرجة من <strong>{IRAQ_OFFICIAL_SOURCES.length} مصدراً رسمياً ونقابياً ودولياً</strong>{" "}
          تغطي الحكومة الاتحادية وإقليم كردستان، بالإضافة إلى البوابات الرسمية للجامعات والكليات العراقية الـ{" "}
          <strong>127</strong>.
        </p>
      </div>

      {/* Composite Demand Index Methodology */}
      <section className="mt-8 rounded-3xl border border-brand/25 bg-brand/5 p-6">
        <h2 className="font-display text-lg font-black text-foreground">
          منهجية «المؤشر المركّب» البديل للنسب التشغيلية الرقمية في العراق
        </h2>
        <p className="mt-1 text-xs text-muted-foreground leading-6">
          لأن الجهات الرسمية العراقية لا تنشر نسبة تشغيل رقمية منفصلة لكل تخصص جامعي، تعتمد المنصة نموذجاً رسمياً من 3 مؤشرات موثقة:
        </p>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {IRAQ_COMPOSITE_INDEX_METHODOLOGY.map((m) => (
            <div key={m.indicator} className="rounded-2xl border border-border bg-card p-4">
              <p className="text-xs font-extrabold text-brand">{m.indicator}</p>
              <div className="mt-2 flex flex-wrap gap-1">
                {m.values.map((v) => (
                  <span key={v} className="rounded-full bg-surface-2 px-2 py-0.5 text-[10px] font-bold text-foreground">
                    {v}
                  </span>
                ))}
              </div>
              <p className="mt-2 text-[11px] leading-5 text-muted-foreground">{m.description}</p>
              <p className="mt-2 text-[10px] font-bold text-foreground">المصدر: {m.officialSource}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Filters */}
      <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold cursor-pointer ${
                cat === c
                  ? "bg-brand text-brand-foreground"
                  : "border border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="relative min-w-[240px]">
          <Search className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ابحث في المصادر العراقية..."
            className="w-full rounded-xl border border-border bg-card py-2 pl-3 pr-9 text-xs"
          />
        </div>
      </div>

      {/* Sources list */}
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {filtered.map((s) => (
          <div key={s.id} className="card-surface rounded-2xl border border-border p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold text-brand">{s.category}</span>
                  <h3 className="font-display text-base font-extrabold text-foreground mt-0.5">{s.name}</h3>
                  {s.englishName && <p className="text-[11px] text-muted-foreground">{s.englishName}</p>}
                </div>
                <span className="shrink-0 rounded-full bg-surface-2 px-2.5 py-0.5 text-[10px] font-bold">
                  {s.dataFormat}
                </span>
              </div>
              <p className="mt-3 text-xs leading-6 text-foreground">{s.extractedData}</p>
              <p className="mt-2 text-[11px] text-muted-foreground">{s.accessNote}</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-3 border-t border-border pt-3 text-xs font-extrabold">
              <a href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-brand hover:underline">
                <span>زيارة المصدر الرسمي</span>
                <ExternalLink className="size-3.5" />
              </a>
              {s.secondaryUrl && (
                <a
                  href={s.secondaryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300 hover:underline"
                >
                  <span>{s.secondaryLabel || "رابط مساند"}</span>
                  <ExternalLink className="size-3.5" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Data Coverage Matrix */}
      <section className="mt-10 card-surface rounded-3xl border border-border p-6 overflow-x-auto">
        <div className="flex items-center gap-2 text-brand font-extrabold text-sm mb-4">
          <FileCheck className="size-4" />
          <span>مصفوفة تغطية البيانات الرسمية في جمهورية العراق</span>
        </div>
        <table className="w-full text-right text-xs border-collapse">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              <th className="py-2.5 px-3">نوع المعلومة</th>
              <th className="py-2.5 px-3">المصدر الرسمي الأساسي</th>
              <th className="py-2.5 px-3">المصدر المساند / البديل</th>
              <th className="py-2.5 px-3">الصيغة</th>
            </tr>
          </thead>
          <tbody>
            {IRAQ_COVERAGE_MATRIX.map((r, i) => (
              <tr key={i} className="border-b border-border/60">
                <td className="py-2.5 px-3 font-bold text-foreground">{r.infoType}</td>
                <td className="py-2.5 px-3 text-muted-foreground">{r.primarySource}</td>
                <td className="py-2.5 px-3 text-muted-foreground">{r.secondarySource}</td>
                <td className="py-2.5 px-3 font-mono text-[11px]">{r.format}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
