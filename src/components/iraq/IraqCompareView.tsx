import { useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ArrowRightLeft, Bot, Scale, Sparkles } from "lucide-react";
import { IRAQ_MAJORS, type IraqMajor } from "@/data/countries/iraq/majors";
import { getRecommendedCoursesForMajor } from "@/data/certifications";

const IRAQ_PRESETS = [
  { title: "الطب البشري ⚡ طب الأسنان", m1: "iq-human-medicine", m2: "iq-dentistry" },
  { title: "الذكاء الاصطناعي ⚡ علوم الحاسوب", m1: "iq-ai-cybersecurity", m2: "iq-computer-science" },
  { title: "هندسة النفط ⚡ الهندسة المدنية", m1: "iq-petroleum-engineering", m2: "iq-civil-engineering" },
  { title: "التمريض ⚡ الصيدلة", m1: "iq-nursing", m2: "iq-pharmacy" },
  { title: "المحاسبة ⚡ القانون", m1: "iq-accounting", m2: "iq-law" },
];

export function IraqCompareView() {
  const navigate = useNavigate();
  const [slug1, setSlug1] = useState("iq-ai-cybersecurity");
  const [slug2, setSlug2] = useState("iq-petroleum-engineering");
  const [slug3, setSlug3] = useState("");

  const selected = useMemo(() => {
    return [slug1, slug2, slug3]
      .map((s) => (s ? IRAQ_MAJORS.find((m) => m.slug === s) : undefined))
      .filter(Boolean) as IraqMajor[];
  }, [slug1, slug2, slug3]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-3xl text-center space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-4 py-1 text-xs font-bold text-brand">
          <Scale className="size-3.5" />
          <span>🇮🇶 مختبر المقارنة اللحظية — جمهورية العراق</span>
        </div>
        <h1 className="font-display text-3xl font-black sm:text-4xl">
          قارن بين التخصصات الجامعية في السوق العراقي
        </h1>
        <p className="text-sm leading-7 text-muted-foreground">
          مقارنة فورية وفق المؤشر المركّب الثلاثي (التعيين الحكومي، الطلب بالقطاع الخاص، والعمل النقابي والحر)، الحدود
          الدنيا، والجامعات العراقية.
        </p>
      </div>

      {/* Presets */}
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {IRAQ_PRESETS.map((p) => (
          <button
            key={p.title}
            type="button"
            onClick={() => {
              setSlug1(p.m1);
              setSlug2(p.m2);
              setSlug3("");
            }}
            className="rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-bold text-foreground hover:border-brand/50 cursor-pointer"
          >
            {p.title}
          </button>
        ))}
      </div>

      {/* Selectors */}
      <div className="card-surface mt-6 rounded-3xl border border-border p-5">
        <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr_1fr] items-center">
          <select
            value={slug1}
            onChange={(e) => setSlug1(e.target.value)}
            className="rounded-xl border border-border bg-background px-3 py-2.5 text-xs font-bold"
          >
            {IRAQ_MAJORS.map((m) => (
              <option key={m.slug} value={m.slug}>
                {m.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => {
              const t = slug1;
              setSlug1(slug2);
              setSlug2(t);
            }}
            className="mx-auto inline-flex size-9 items-center justify-center rounded-xl border border-border bg-surface hover:border-brand cursor-pointer"
            title="تبديل"
          >
            <ArrowRightLeft className="size-4 text-brand" />
          </button>

          <select
            value={slug2}
            onChange={(e) => setSlug2(e.target.value)}
            className="rounded-xl border border-border bg-background px-3 py-2.5 text-xs font-bold"
          >
            {IRAQ_MAJORS.map((m) => (
              <option key={m.slug} value={m.slug}>
                {m.name}
              </option>
            ))}
          </select>

          <select
            value={slug3}
            onChange={(e) => setSlug3(e.target.value)}
            className="rounded-xl border border-border bg-background px-3 py-2.5 text-xs font-bold"
          >
            <option value="">+ إضافة تخصص ثالث (اختياري)</option>
            {IRAQ_MAJORS.map((m) => (
              <option key={m.slug} value={m.slug}>
                {m.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Side-by-side comparison cards */}
      <div className={`mt-6 grid gap-4 ${selected.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
        {selected.map((m) => {
          const courses = getRecommendedCoursesForMajor(m.field, m.certificationIds, 3);
          return (
            <div key={m.slug} className="card-surface rounded-3xl border border-border p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <span className="text-[11px] font-bold text-brand">{m.field}</span>
                <h2 className="font-display text-lg font-black mt-1">{m.name}</h2>
                <span className="mt-2 inline-block rounded-full bg-brand/10 px-3 py-0.5 text-xs font-extrabold text-brand">
                  التصنيف: {m.classification} · المخاطرة: {m.risk}
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="rounded-xl bg-background border border-border p-3">
                  <span className="text-muted-foreground">وضع التعيين الحكومي (مجلس الخدمة):</span>
                  <p className="font-extrabold text-brand mt-0.5">{m.govAppointment}</p>
                </div>
                <div className="rounded-xl bg-background border border-border p-3">
                  <span className="text-muted-foreground">الطلب في القطاع الخاص العراقي:</span>
                  <p className="font-extrabold text-emerald-700 dark:text-emerald-300 mt-0.5">{m.privateDemand}</p>
                </div>
                <div className="rounded-xl bg-background border border-border p-3">
                  <span className="text-muted-foreground">فرص العمل الحر والنقابي:</span>
                  <p className="font-extrabold text-foreground mt-0.5">{m.freelanceSyndicate}</p>
                </div>
                <div className="rounded-xl bg-background border border-border p-3">
                  <span className="text-muted-foreground">الحد الأدنى الاسترشادي:</span>
                  <p className="font-bold text-foreground mt-0.5">{m.typicalCutoff}</p>
                </div>
                <div className="rounded-xl bg-background border border-border p-3">
                  <span className="text-muted-foreground">أبرز الجامعات الحكومية:</span>
                  <p className="font-semibold text-foreground mt-0.5">{m.publicUniversities.slice(0, 4).join("، ")}</p>
                </div>
                <div className="rounded-xl bg-background border border-border p-3">
                  <span className="text-muted-foreground">أثر الذكاء الاصطناعي ({m.automation.exposure}):</span>
                  <p className="text-muted-foreground mt-0.5 leading-5">{m.automation.note}</p>
                </div>
                <div className="rounded-xl bg-brand/5 border border-brand/20 p-3">
                  <span className="font-extrabold text-brand">دورات مجانية مقترحة:</span>
                  <ul className="mt-1 space-y-1 text-[11px]">
                    {courses.map((c) => (
                      <li key={c.id}>• {c.title}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 text-center">
        <button
          type="button"
          onClick={() => {
            const names = selected.map((m) => m.name).join(" و ");
            navigate({
              to: "/advisor",
              search: { q: `قارن لي تفصيلياً بين ${names} في سوق العمل العراقي أيهما أنسب؟` },
            });
          }}
          className="inline-flex items-center gap-2 rounded-2xl bg-brand px-6 py-3 text-sm font-extrabold text-brand-foreground shadow-sm cursor-pointer"
        >
          <Bot className="size-4" />
          <span>اطلب توصية المستشار الذكي العراقي لهذه المقارنة</span>
          <Sparkles className="size-4" />
        </button>
      </div>
    </div>
  );
}
