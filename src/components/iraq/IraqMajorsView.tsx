import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Award,
  Briefcase,
  Building2,
  Cpu,
  ExternalLink,
  GraduationCap,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { IRAQ_MAJORS, IRAQ_MAJOR_FIELDS, type IraqGovAppointment } from "@/data/countries/iraq/majors";
import { getRecommendedCoursesForMajor } from "@/data/certifications";
import type { MarketClassification } from "@/data/majors";

export function IraqMajorsView() {
  const [search, setSearch] = useState("");
  const [fieldFilter, setFieldFilter] = useState("الكل");
  const [classFilter, setClassFilter] = useState<"الكل" | MarketClassification>("الكل");
  const [govFilter, setGovFilter] = useState<"الكل" | IraqGovAppointment>("الكل");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return IRAQ_MAJORS.filter((m) => {
      if (fieldFilter !== "الكل" && m.field !== fieldFilter) return false;
      if (classFilter !== "الكل" && m.classification !== classFilter) return false;
      if (govFilter !== "الكل" && m.govAppointment !== govFilter) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.field.toLowerCase().includes(q) ||
        m.summary.toLowerCase().includes(q) ||
        m.publicUniversities.some((u) => u.toLowerCase().includes(q)) ||
        m.privateUniversities.some((u) => u.toLowerCase().includes(q))
      );
    });
  }, [search, fieldFilter, classFilter, govFilter]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <div className="border-b border-border pb-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-3.5 py-1 text-xs font-bold text-brand mb-3">
          <GraduationCap className="size-3.5" />
          <span>🇮🇶 دليل التخصصات الجامعية في جمهورية العراق · المؤشر المركّب الثلاثي</span>
        </div>
        <h1 className="font-display text-3xl font-black sm:text-4xl text-foreground">
          دليل التخصصات وسوق العمل العراقي
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-8 text-muted-foreground">
          نظراً لعدم نشر نسبة تشغيل رقمية موحدة لكل تخصص في العراق، يعتمد الدليل على{" "}
          <strong>المؤشر المركّب الرسمي الثلاثي</strong>: (1) وضع التعيين الحكومي وفق{" "}
          <strong>مجلس الخدمة الاتحادي</strong>، (2) الطلب في القطاع الخاص وفق{" "}
          <strong>هيئة الإحصاء ومنظمة العمل الدولية</strong>، (3) فرص العمل الحر والنقابي وفق{" "}
          <strong>النقابات العراقية</strong> — مع ربط تلقائي ببنك الدورات المجانية المشترك.
        </p>
      </div>

      {/* Filters */}
      <div className="mt-6 grid gap-3 md:grid-cols-4">
        <div className="relative">
          <Search className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ابحث باسم التخصص أو الجامعة..."
            className="w-full rounded-xl border border-border bg-card py-2.5 pl-3 pr-9 text-xs text-foreground focus:border-brand focus:outline-none"
          />
        </div>

        <select
          value={fieldFilter}
          onChange={(e) => setFieldFilter(e.target.value)}
          className="rounded-xl border border-border bg-card px-3 py-2.5 text-xs font-bold text-foreground"
        >
          <option value="الكل">كافة القطاعات الأكاديمية</option>
          {IRAQ_MAJOR_FIELDS.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>

        <select
          value={classFilter}
          onChange={(e) => setClassFilter(e.target.value as "الكل" | MarketClassification)}
          className="rounded-xl border border-border bg-card px-3 py-2.5 text-xs font-bold text-foreground"
        >
          <option value="الكل">كل التصنيفات (مطلوب / مشبع / راكد)</option>
          <option value="مطلوب">مطلوب</option>
          <option value="مشبع">مشبع</option>
          <option value="راكد">راكد</option>
        </select>

        <select
          value={govFilter}
          onChange={(e) => setGovFilter(e.target.value as "الكل" | IraqGovAppointment)}
          className="rounded-xl border border-border bg-card px-3 py-2.5 text-xs font-bold text-foreground"
        >
          <option value="الكل">كل حالات التعيين الحكومي</option>
          <option value="مشمول بالتعيين المركزي">مشمول بالتعيين المركزي</option>
          <option value="تعيين حسب الحاجة">تعيين حسب الحاجة</option>
          <option value="متوقف (فائض)">متوقف (فائض)</option>
        </select>
      </div>

      {/* Majors Cards */}
      <div className="mt-6 space-y-5">
        {filtered.map((m) => {
          const recCourses = getRecommendedCoursesForMajor(m.field, m.certificationIds, 3);
          const badgeTone =
            m.classification === "مطلوب"
              ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30"
              : m.classification === "مشبع"
                ? "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30"
                : "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30";

          return (
            <div key={m.slug} className="card-surface rounded-3xl border border-border p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold text-brand">{m.field}</span>
                  <h2 className="font-display text-xl font-black text-foreground mt-0.5">{m.name}</h2>
                  <p className="mt-1 text-xs font-bold text-muted-foreground">
                    الحد الأدنى الاسترشادي: <span className="text-foreground">{m.typicalCutoff}</span>
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className={`rounded-full border px-3 py-1 text-xs font-extrabold ${badgeTone}`}>
                    {m.classification}
                  </span>
                  <span className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-bold text-muted-foreground">
                    المخاطرة: {m.risk}
                  </span>
                </div>
              </div>

              {/* 3-Part Official Composite Demand Index */}
              <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
                <div className="rounded-2xl border border-border bg-background p-3.5">
                  <span className="text-[10px] font-bold text-muted-foreground">1. وضع التعيين الحكومي (مجلس الخدمة)</span>
                  <p className="mt-1 text-xs font-extrabold text-brand">{m.govAppointment}</p>
                </div>
                <div className="rounded-2xl border border-border bg-background p-3.5">
                  <span className="text-[10px] font-bold text-muted-foreground">2. الطلب في القطاع الخاص (COSIT / ILO)</span>
                  <p className="mt-1 text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                    {m.privateDemand}
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-background p-3.5">
                  <span className="text-[10px] font-bold text-muted-foreground">3. فرص العمل الحر والنقابي</span>
                  <p className="mt-1 text-xs font-extrabold text-foreground">{m.freelanceSyndicate}</p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-7 text-foreground">{m.summary}</p>

              <div className="mt-4 grid gap-3 md:grid-cols-2 text-xs">
                <div className="rounded-2xl border border-border bg-surface/50 p-3.5">
                  <p className="inline-flex items-center gap-1.5 font-extrabold text-foreground">
                    <Building2 className="size-3.5 text-brand" />
                    <span>أبرز الجامعات الحكومية والأهلية العراقية</span>
                  </p>
                  <p className="mt-1.5 text-muted-foreground leading-6">
                    <strong className="text-foreground">حكومية:</strong> {m.publicUniversities.join("، ")}
                  </p>
                  <p className="mt-1 text-muted-foreground leading-6">
                    <strong className="text-foreground">أهلية:</strong> {m.privateUniversities.join("، ")}
                  </p>
                </div>

                <div className="rounded-2xl border border-border bg-surface/50 p-3.5 space-y-1.5">
                  <p className="inline-flex items-center gap-1.5 font-extrabold text-foreground">
                    <ShieldCheck className="size-3.5 text-brand" />
                    <span>الاعتماد والنقابة وأثر الذكاء الاصطناعي</span>
                  </p>
                  <p className="text-muted-foreground leading-5">{m.accreditation}</p>
                  <p className="inline-flex items-center gap-1 text-foreground font-bold">
                    <Cpu className="size-3 text-brand" />
                    <span>أثر الذكاء الاصطناعي ({m.automation.exposure}):</span>
                  </p>
                  <p className="text-muted-foreground leading-5">{m.automation.note}</p>
                </div>
              </div>

              {/* Recommended Free Courses from shared 481 bank */}
              {recCourses.length > 0 && (
                <div className="mt-4 rounded-2xl border border-brand/25 bg-brand/5 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <p className="inline-flex items-center gap-1.5 text-xs font-extrabold text-brand">
                      <Award className="size-3.5" />
                      <span>دورات مجانية مقترحة لهذا التخصص (من بنك الـ 481 دورة)</span>
                    </p>
                    <Link to="/certifications" className="text-[11px] font-bold text-brand hover:underline">
                      عرض كافة الدورات ←
                    </Link>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {recCourses.map((c) => (
                      <a
                        key={c.id}
                        href={c.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between gap-2 rounded-xl border border-border bg-card px-3 py-2 text-[11px] font-bold hover:border-brand/50"
                      >
                        <span className="truncate">{c.title}</span>
                        <ExternalLink className="size-3 shrink-0 text-muted-foreground" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Alternatives + Ask Advisor */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="inline-flex items-center gap-1 font-bold text-muted-foreground">
                    <Briefcase className="size-3.5" />
                    <span>بدائل ذكية:</span>
                  </span>
                  {m.alternatives.map((a, idx) => (
                    <span
                      key={idx}
                      className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-[11px] font-bold text-foreground"
                      title={a.reason}
                    >
                      {a.name}
                    </span>
                  ))}
                </div>
                <Link
                  to="/advisor"
                  search={{ q: `أعطني تحليلاً تفصيلياً لتخصص ${m.name} في العراق ومستقبله` }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-brand/10 px-3 py-1.5 text-xs font-extrabold text-brand hover:bg-brand/20"
                >
                  <Sparkles className="size-3.5" />
                  <span>استشر المستشار العراقي</span>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
