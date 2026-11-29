import { useMemo, useState } from "react";
import { Building2, ExternalLink, MapPin, Search, ShieldCheck, Sparkles } from "lucide-react";
import {
  IRAQ_UNIVERSITIES,
  IRAQ_UNI_CRITERIA,
  type IraqUniversitySector,
} from "@/data/countries/iraq/universities";

export function IraqUniversitiesView() {
  const [sectorFilter, setSectorFilter] = useState<"الكل" | IraqUniversitySector>("الكل");
  const [govFilter, setGovFilter] = useState<string>("الكل");
  const [search, setSearch] = useState("");

  const governorates = useMemo(() => {
    return Array.from(new Set(IRAQ_UNIVERSITIES.map((u) => u.governorate).filter(Boolean)));
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return IRAQ_UNIVERSITIES.filter((u) => {
      if (sectorFilter !== "الكل" && u.sector !== sectorFilter) return false;
      if (govFilter !== "الكل" && u.governorate !== govFilter) return false;
      if (!q) return true;
      return (
        u.name.toLowerCase().includes(q) ||
        u.governorate.toLowerCase().includes(q) ||
        u.majorsText.toLowerCase().includes(q) ||
        u.highlight.toLowerCase().includes(q)
      );
    });
  }, [sectorFilter, govFilter, search]);

  const counts = useMemo(
    () => ({
      all: IRAQ_UNIVERSITIES.length,
      federal: IRAQ_UNIVERSITIES.filter((u) => u.sector === "حكومية اتحادية").length,
      tech: IRAQ_UNIVERSITIES.filter((u) => u.sector === "تقنية اتحادية").length,
      krg: IRAQ_UNIVERSITIES.filter((u) => u.sector === "حكومية - إقليم كردستان").length,
      private: IRAQ_UNIVERSITIES.filter((u) => u.sector === "أهلية معتمدة").length,
    }),
    [],
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      {/* Header */}
      <div className="border-b border-border pb-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-3.5 py-1 text-xs font-bold text-brand mb-3">
          <Building2 className="size-3.5" />
          <span>🇮🇶 الدليل الرسمي الكامل — 127 مؤسسة تعليمية عراقية معتمدة</span>
        </div>
        <h1 className="font-display text-3xl font-black sm:text-4xl text-foreground">
          استكشاف الجامعات والكليات العراقية المعتمدة
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-8 text-muted-foreground">
          حصر شامل لجميع الجامعات الحكومية والتقنية في الحكومة الاتحادية ({counts.federal + counts.tech} جامعة)، وجامعات
          إقليم كردستان الحكومية ({counts.krg} جامعة)، والجامعات والكليات الأهلية المعتمدة في بوابة{" "}
          <strong>pe-gate.org</strong> ({counts.private} مؤسسة) مع التخصصات الرئيسية وأبرز ما يميز كل جامعة للطلاب.
        </p>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
          <div className="card-surface rounded-2xl border border-border p-3.5">
            <span className="text-[11px] font-semibold text-muted-foreground">الإجمالي المعتمد</span>
            <p className="font-display text-2xl font-black text-brand">{counts.all}</p>
          </div>
          <div className="card-surface rounded-2xl border border-border p-3.5">
            <span className="text-[11px] font-semibold text-muted-foreground">حكومية اتحادية</span>
            <p className="font-display text-2xl font-black text-foreground">{counts.federal}</p>
          </div>
          <div className="card-surface rounded-2xl border border-border p-3.5">
            <span className="text-[11px] font-semibold text-muted-foreground">تقنية اتحادية</span>
            <p className="font-display text-2xl font-black text-foreground">{counts.tech}</p>
          </div>
          <div className="card-surface rounded-2xl border border-border p-3.5">
            <span className="text-[11px] font-semibold text-muted-foreground">إقليم كردستان</span>
            <p className="font-display text-2xl font-black text-foreground">{counts.krg}</p>
          </div>
          <div className="card-surface rounded-2xl border border-border p-3.5">
            <span className="text-[11px] font-semibold text-muted-foreground">أهلية معتمدة</span>
            <p className="font-display text-2xl font-black text-foreground">{counts.private}</p>
          </div>
        </div>
      </div>

      {/* 7 Differentiation Criteria */}
      <div className="mt-8 rounded-3xl border border-brand/25 bg-brand/5 p-6">
        <div className="flex items-center gap-2 text-brand font-extrabold text-sm mb-4">
          <ShieldCheck className="size-4" />
          <span>المعايير السبعة الأساسية للمفاضلة بين الجامعات العراقية</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {IRAQ_UNI_CRITERIA.map((c, idx) => (
            <div key={idx} className="rounded-2xl border border-border bg-card p-3.5">
              <p className="text-xs font-extrabold text-foreground">
                {idx + 1}. {c.title}
              </p>
              <p className="mt-1.5 text-[11px] leading-5 text-muted-foreground">{c.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {(["الكل", "حكومية اتحادية", "تقنية اتحادية", "حكومية - إقليم كردستان", "أهلية معتمدة"] as const).map(
            (sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => setSectorFilter(sec)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                  sectorFilter === sec
                    ? "bg-brand text-brand-foreground shadow-xs"
                    : "border border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {sec}
              </button>
            ),
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <select
            value={govFilter}
            onChange={(e) => setGovFilter(e.target.value)}
            className="rounded-xl border border-border bg-card px-3 py-2 text-xs font-bold text-foreground"
          >
            <option value="الكل">جميع المحافظات ({governorates.length})</option>
            {governorates.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>

          <div className="relative min-w-[240px] flex-1">
            <Search className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ابحث باسم الجامعة، المحافظة، أو التخصص..."
              className="w-full rounded-xl border border-border bg-card py-2 pl-3 pr-9 text-xs text-foreground focus:border-brand focus:outline-none"
            />
          </div>
        </div>
      </div>

      <p className="mt-4 text-xs font-bold text-muted-foreground">
        عرض <span className="text-brand">{filtered.length}</span> من أصل {IRAQ_UNIVERSITIES.length} مؤسسة تعليمية معتمدة
      </p>

      {/* Grid of all 127 Institutions */}
      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((u) => (
          <div key={u.id} className="card-surface flex flex-col justify-between rounded-2xl border border-border p-5">
            <div>
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-display text-base font-extrabold text-foreground leading-snug">
                  <span className="text-muted-foreground text-xs ml-1">#{u.index}</span>
                  {u.name}
                </h2>
                <span className="shrink-0 rounded-full bg-brand/10 px-2.5 py-0.5 text-[10px] font-extrabold text-brand">
                  {u.sector}
                </span>
              </div>

              <div className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-muted-foreground">
                <MapPin className="size-3.5 text-brand" />
                <span>{u.governorate}</span>
              </div>

              <div className="mt-3 rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-3">
                <p className="inline-flex items-center gap-1 text-[11px] font-extrabold text-emerald-700 dark:text-emerald-300">
                  <Sparkles className="size-3" />
                  <span>أبرز ما يميزها للطلاب</span>
                </p>
                <p className="mt-1 text-xs leading-6 text-foreground">{u.highlight}</p>
              </div>

              <div className="mt-3">
                <p className="text-[11px] font-bold text-muted-foreground mb-1.5">التخصصات الرئيسية المعتمدة:</p>
                <div className="flex flex-wrap gap-1">
                  {u.majorsList.slice(0, 8).map((m, i) => (
                    <span
                      key={i}
                      className="rounded-lg border border-border bg-surface px-2 py-0.5 text-[10px] font-semibold text-foreground"
                    >
                      {m}
                    </span>
                  ))}
                  {u.majorsList.length > 8 && (
                    <span className="rounded-lg bg-surface-2 px-2 py-0.5 text-[10px] font-bold text-muted-foreground">
                      +{u.majorsList.length - 8} تخصصات
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-4 border-t border-border pt-3 flex items-center justify-between">
              <a
                href={u.website}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-brand hover:underline"
              >
                <span>{u.websiteNote ? u.websiteNote : "الموقع الرسمي للجامعة"}</span>
                <ExternalLink className="size-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
