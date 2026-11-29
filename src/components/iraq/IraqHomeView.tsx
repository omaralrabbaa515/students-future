import { Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Award,
  Bot,
  Building2,
  CheckCircle2,
  Compass,
  ExternalLink,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";

import { IRAQ_MAJORS } from "@/data/countries/iraq/majors";
import { IRAQ_UNIVERSITIES } from "@/data/countries/iraq/universities";
import {
  IRAQ_ADMISSIONS_DATA,
  IRAQ_FPSB_METRICS,
  IRAQ_PREP_SYSTEM,
  IRAQ_SALARY_BENCHMARKS,
} from "@/data/countries/iraq/market-stats";
import { IRAQ_OFFICIAL_SOURCES } from "@/data/countries/iraq/sources";
import { certifications } from "@/data/certifications";

const TOUR_STAGES = [
  {
    step: "01",
    id: "stage-matching",
    title: "مطابقة معدل السادس الإعدادي",
    desc: "محاكي تفاعلي يطابق معدلك مع الحدود الدنيا للقبول المركزي والموازي والأهلي بالدينار العراقي",
    icon: Compass,
  },
  {
    step: "02",
    id: "stage-advisor",
    title: "المستشار الذكي — العراق",
    desc: "محرك ذكاء اصطناعي محلي يجيب ببيانات رسمية عراقية (MOHESR / FPSB / COSIT)",
    icon: Bot,
  },
  {
    step: "03",
    id: "stage-market",
    title: "مجلس الخدمة والمؤشر المركّب",
    desc: "وضع التعيين المركزي، الطلب بالقطاع الخاص، العمل النقابي، والرواتب بالدينار العراقي",
    icon: TrendingUp,
  },
  {
    step: "04",
    id: "stage-certs",
    title: "بنك الدورات المجانية (مشترك)",
    desc: `${certifications.length} دورة وشهادة مجانية معتمدة في 13 قطاعاً أكاديمياً`,
    icon: Award,
  },
  {
    step: "05",
    id: "stage-universities",
    title: "استكشاف الجامعات العراقية (127)",
    desc: "35 حكومية وتقنية اتحادية + 14 بإقليم كردستان + 78 أهلية معتمدة وميزات كل جامعة",
    icon: Building2,
  },
];

const IRAQ_AI_PROMPTS = [
  {
    q: "معدلي 92% فرع علمي في السادس الإعدادي، ما أفضل التخصصات المتاحة لي في العراق؟",
    answer:
      "بمعدل 92% علمي تتاح لك خيارات قوية جداً في القبول المركزي الحكومي المجاني مثل: 1) التمريض الجامعي (مشمول بالتعيين المركزي ومطلوب بشدة)، 2) الذكاء الاصطناعي والأمن السيبراني في الجامعة التكنولوجية وجامعة تكنولوجيا المعلومات والاتصالات، 3) الهندسة المدنية والكهربائية والميكانيكية، 4) هندسة النفط أو العمارة عبر قناة الموازي. وبالتوازي مع الشهادات المجانية، تضمن دخولاً قوياً للقطاع الخاص العراقي.",
    badges: ["السادس الإعدادي", "قبول مركزي", "الجامعة التكنولوجية"],
  },
  {
    q: "ما حقيقة التعيين المركزي في العراق للتخصصات الطبية والهندسية حسب مجلس الخدمة الاتحادي؟",
    answer:
      "وفق مجلس الخدمة العامة الاتحادي (fpsc.gov.iq)، يتركز التعيين المركزي أساساً في الطب البشري والتمريض الجامعي والأوائل وحملة الشهادات العليا، بينما يواجه طب الأسنان والصيدلة والمختبرات فائضاً كبيراً جعل التعيين حسب الحاجة والموازنة، وتوقف التعيين المركزي للهندسة والإدارة والآداب. لذلك نعتمد «المؤشر المركّب الثلاثي» لتركّز على التخصصات المطلوبة في القطاع الخاص أو ذات الامتياز النقابي والعمل الحر.",
    badges: ["مجلس الخدمة الاتحادي", "المؤشر المركّب", "النقابات العراقية"],
  },
  {
    q: "كم تبلغ أقساط الموازي والأهلي في العراق بالدينار العراقي؟",
    answer:
      "في الموازي الحكومي (قبل التخفيض الوزاري السنوي): الطب البشري 9 ملايين د.ع، طب الأسنان 7.5 مليون د.ع، الصيدلة 7 ملايين د.ع، هندسة النفط والعمارة 3 ملايين د.ع، بقية الهندسة 2.5 مليون د.ع، والإدارة والقانون 1.5 مليون د.ع. أما في الجامعات الأهلية (pe-gate.org) فتتراوح بين 10–15 مليون د.ع للطب، و7.5–10 مليون للأسنان والصيدلة، و2.5–4.5 مليون للتقنيات الطبية والتمريض والهندسة.",
    badges: ["الموازي", "الأهلي pe-gate", "دينار عراقي د.ع"],
  },
];

export function IraqHomeView() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [activeStage, setActiveStage] = useState("stage-matching");
  const [simGpa, setSimGpa] = useState(88.5);
  const [selectedPromptIdx, setSelectedPromptIdx] = useState(0);
  const [uniFilter, setUniFilter] = useState<"الكل" | "حكومية اتحادية" | "حكومية - إقليم كردستان" | "أهلية معتمدة">("الكل");

  const matchedAdmissions = useMemo(() => {
    return IRAQ_ADMISSIONS_DATA.filter((a) => simGpa >= a.parallelOrPrivateMin - 2).slice(0, 6);
  }, [simGpa]);

  const previewUnis = useMemo(() => {
    if (uniFilter === "الكل") return IRAQ_UNIVERSITIES.slice(0, 9);
    return IRAQ_UNIVERSITIES.filter((u) => u.sector === uniFilter).slice(0, 9);
  }, [uniFilter]);

  const demanded = IRAQ_MAJORS.filter((m) => m.classification === "مطلوب");
  const saturated = IRAQ_MAJORS.filter((m) => m.classification === "مشبع");
  const stagnant = IRAQ_MAJORS.filter((m) => m.classification === "راكد");

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="hero-surface text-primary-foreground border-border/50 border-b">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:py-18">
          <div className="flex flex-col-reverse items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3.5 py-1 text-xs font-bold text-white shadow-xs backdrop-blur-md">
                <span className="size-2 rounded-full bg-accent animate-pulse" />
                <span>🇮🇶 مستشار المسار الأكاديمي والمهني · جمهورية العراق · 2026</span>
              </div>

              <h1 className="font-display mt-5 text-3xl font-black leading-tight text-white sm:text-5xl">
                اختر تخصصك الجامعي في العراق ببيانات رسمية لا بالتخمين
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-8 text-white/90 sm:text-base">
                منظومة وطنية مستقلة لطلبة السادس الإعدادي والجامعات في جمهورية العراق (الحكومة الاتحادية وإقليم كردستان):
                دليل الـ <strong>127 جامعة وكلية معتمدة</strong>، <strong>المؤشر المركّب الثلاثي</strong> لسوق العمل العراقي،
                الحدود الدنيا والأقساط بالدينار العراقي، ومبادرة <strong>«ادرس في العراق»</strong>، مع بنك{" "}
                <strong>{certifications.length} دورة مجانية معتمدة</strong>.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!query.trim()) return;
                  navigate({ to: "/advisor", search: { q: query.trim() } });
                }}
                className="mt-6 flex flex-col gap-2 sm:flex-row sm:max-w-xl"
              >
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="اسأل المستشار العراقي: معدلي 90% علمي، ما أفضل التخصصات؟"
                  className="flex-1 rounded-2xl border border-white/30 bg-white/15 px-4 py-3 text-sm text-white placeholder:text-white/75 backdrop-blur-md focus:border-white focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-extrabold text-primary shadow-md transition hover:bg-white/90 cursor-pointer"
                >
                  <Sparkles className="size-4" />
                  <span>اسأل المستشار</span>
                </button>
              </form>

              <div className="mt-5 flex flex-wrap gap-2 text-xs">
                <Link
                  to="/universities"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-3.5 py-1.5 font-bold text-white hover:bg-white/20"
                >
                  <Building2 className="size-3.5" />
                  <span>استكشف الـ 127 جامعة عراقية</span>
                </Link>
                <Link
                  to="/majors"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-3.5 py-1.5 font-bold text-white hover:bg-white/20"
                >
                  <GraduationCap className="size-3.5" />
                  <span>دليل التخصصات والمؤشر المركّب</span>
                </Link>
                <Link
                  to="/international-guide"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-3.5 py-1.5 font-bold text-white hover:bg-white/20"
                >
                  <ShieldCheck className="size-3.5" />
                  <span>مرشد «ادرس في العراق»</span>
                </Link>
              </div>
            </div>

            <div className="grid w-full grid-cols-2 gap-3 md:w-80">
              <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md">
                <span className="text-[11px] font-semibold text-white/80">الجامعات والكليات المعتمدة</span>
                <p className="font-display mt-1 text-2xl font-black text-white">{IRAQ_UNIVERSITIES.length} مؤسسة</p>
                <span className="text-[10px] text-white/75">35 اتحادية · 14 إقليم · 78 أهلية</span>
              </div>
              <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md">
                <span className="text-[11px] font-semibold text-white/80">المصادر الرسمية الموثقة</span>
                <p className="font-display mt-1 text-2xl font-black text-white">{IRAQ_OFFICIAL_SOURCES.length} مصدراً</p>
                <span className="text-[10px] text-white/75">وزارات · نقابات · COSIT · ILO</span>
              </div>
              <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md">
                <span className="text-[11px] font-semibold text-white/80">تخصصات المؤشر المركّب</span>
                <p className="font-display mt-1 text-2xl font-black text-white">{IRAQ_MAJORS.length} قطاعاً</p>
                <span className="text-[10px] text-white/75">
                  {demanded.length} مطلوب · {saturated.length} مشبع · {stagnant.length} راكد
                </span>
              </div>
              <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md">
                <span className="text-[11px] font-semibold text-white/80">بنك الدورات المجانية</span>
                <p className="font-display mt-1 text-2xl font-black text-white">{certifications.length} دورة</p>
                <span className="text-[10px] text-white/75">مشترك ومربوط بكل تخصص</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE 5-STAGE TOUR */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold text-brand">الجولة التفاعلية لنسخة جمهورية العراق 🇮🇶</span>
            <h2 className="font-display mt-1 text-2xl font-black sm:text-3xl">
              استكشف أدوات المنصة العراقية خطوة بخطوة
            </h2>
          </div>
        </div>

        <div className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {TOUR_STAGES.map((s) => {
            const Icon = s.icon;
            const active = activeStage === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveStage(s.id)}
                className={`rounded-2xl border p-4 text-right transition cursor-pointer ${
                  active
                    ? "border-brand bg-brand/10 shadow-sm"
                    : "border-border bg-card hover:border-brand/40"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-black text-brand">{s.step}</span>
                  <Icon className="size-4 text-brand" />
                </div>
                <p className="mt-2 text-xs font-extrabold text-foreground">{s.title}</p>
                <p className="mt-1 text-[11px] leading-5 text-muted-foreground">{s.desc}</p>
              </button>
            );
          })}
        </div>

        {/* STAGE 1: IRAQ 6TH PREP GPA SIMULATOR */}
        {activeStage === "stage-matching" && (
          <div className="card-surface mt-6 rounded-3xl border border-border p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
              <div>
                <h3 className="font-display text-lg font-black">
                  محاكي مطابقة معدل السادس الإعدادي العراقي (2024–2026)
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  حرّك المؤشر لاختبار معدلك مقابل الحدود الدنيا للقبول المركزي (`dirasat.mohesr.gov.iq`) والموازي والأهلي (`pe-gate.org`)
                </p>
              </div>
              <div className="rounded-2xl border border-brand/40 bg-brand/10 px-4 py-2 text-center">
                <span className="text-[11px] font-bold text-muted-foreground">معدلك في السادس</span>
                <p className="font-display text-2xl font-black text-brand">{simGpa.toFixed(1)}%</p>
              </div>
            </div>

            <div className="mt-4">
              <input
                type="range"
                min={55}
                max={101}
                step={0.5}
                value={simGpa}
                onChange={(e) => setSimGpa(parseFloat(e.target.value))}
                className="w-full accent-brand cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-muted-foreground mt-1">
                <span>55% (أهلي / مسائي)</span>
                <span>75% (إدارة / قانون / حاسوب)</span>
                <span>90% (هندسة / تمريض / AI)</span>
                <span>101% (الطب البشري)</span>
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {matchedAdmissions.map((item, idx) => {
                const isCentralOk = simGpa >= item.centralCutoff;
                return (
                  <div key={idx} className="rounded-2xl border border-border bg-background p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-extrabold text-foreground">{item.majorName}</h4>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                          isCentralOk
                            ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                            : "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                        }`}
                      >
                        {isCentralOk ? "مركزي مجاني ✓" : "موازي / أهلي"}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-muted-foreground">{item.university}</p>
                    <div className="mt-3 space-y-1 text-[11px]">
                      <p>
                        <strong>الحد الأدنى المركزي:</strong> {item.centralCutoff}% ·{" "}
                        <strong>موازي/أهلي:</strong> {item.parallelOrPrivateMin}%
                      </p>
                      <p className="text-muted-foreground">
                        <strong>القسط السنوي:</strong> {item.annualTuitionIQD}
                      </p>
                      <p className="text-brand font-bold">التعيين: {item.govAppointment}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 rounded-2xl border border-border/80 bg-surface/60 p-4">
              <p className="text-xs font-extrabold text-foreground mb-2">{IRAQ_PREP_SYSTEM.headline}</p>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {IRAQ_PREP_SYSTEM.branches.map((b) => (
                  <div key={b.id} className="rounded-xl border border-border bg-card p-3">
                    <p className="text-xs font-extrabold text-brand">{b.name}</p>
                    <p className="mt-1 text-[11px] leading-5 text-muted-foreground">{b.systemNote}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STAGE 2: IRAQ AI SIMULATOR */}
        {activeStage === "stage-advisor" && (
          <div className="card-surface mt-6 rounded-3xl border border-border p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-black">جرّب المستشار الذكي بنسخة جمهورية العراق</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  اختر سؤالاً جاهزاً أو انتقل للمحادثة الحية ببيانات عراقية 100%
                </p>
              </div>
              <Link
                to="/advisor"
                className="inline-flex items-center gap-1.5 rounded-xl bg-brand px-4 py-2 text-xs font-extrabold text-brand-foreground"
              >
                <span>افتح المستشار الذكي</span>
                <ArrowLeft className="size-3.5" />
              </Link>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {IRAQ_AI_PROMPTS.map((p, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSelectedPromptIdx(i)}
                  className={`rounded-xl border px-3 py-2 text-xs font-bold text-right cursor-pointer transition ${
                    selectedPromptIdx === i
                      ? "border-brand bg-brand/10 text-brand"
                      : "border-border bg-background text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {p.q}
                </button>
              ))}
            </div>

            <div className="mt-4 rounded-2xl border border-brand/30 bg-brand/5 p-5">
              <p className="text-sm leading-8 text-foreground">{IRAQ_AI_PROMPTS[selectedPromptIdx].answer}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {IRAQ_AI_PROMPTS[selectedPromptIdx].badges.map((b) => (
                  <span key={b} className="rounded-full bg-brand/15 px-2.5 py-0.5 text-[11px] font-bold text-brand">
                    #{b}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STAGE 3: FPSB + IQD SALARIES */}
        {activeStage === "stage-market" && (
          <div className="card-surface mt-6 rounded-3xl border border-border p-6 space-y-6">
            <div>
              <h3 className="font-display text-lg font-black">
                خريطة مجلس الخدمة العامة الاتحادي (fpsc.gov.iq) وسلّم الرواتب بالدينار العراقي
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                بيانات رسمية من مجلس الخدمة، هيئة الإحصاء (COSIT)، قانون الرواتب رقم 22 لسنة 2008، ومنظمة العمل الدولية (ILO).
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {IRAQ_FPSB_METRICS.map((m) => (
                <div key={m.field} className="rounded-2xl border border-border bg-background p-4">
                  <h4 className="text-sm font-extrabold text-foreground">{m.field}</h4>
                  <div className="mt-2 flex flex-wrap gap-1.5 text-[10px] font-extrabold">
                    <span className="rounded-full bg-brand/15 px-2 py-0.5 text-brand">
                      الحكومي: {m.govStatus}
                    </span>
                    <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-emerald-700 dark:text-emerald-300">
                      الخاص: {m.privateDemand}
                    </span>
                  </div>
                  <p className="mt-2 text-[11px] text-muted-foreground leading-5">{m.legalNote}</p>
                </div>
              ))}
            </div>

            <div>
              <h4 className="text-sm font-extrabold text-foreground mb-3">
                متوسط الرواتب الشهرية في العراق بالدينار العراقي (د.ع)
              </h4>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {IRAQ_SALARY_BENCHMARKS.map((s) => (
                  <div key={s.sector} className="rounded-2xl border border-border bg-surface/50 p-4">
                    <p className="text-xs font-extrabold text-foreground">{s.sector}</p>
                    <p className="mt-2 text-xs text-brand font-bold">البداية: {s.entrySalaryIQD}</p>
                    <p className="text-xs text-muted-foreground">ذوو الخبرة: {s.seniorSalaryIQD}</p>
                    <p className="mt-2 text-[11px] text-muted-foreground leading-5">{s.govGradeNote}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STAGE 4: SHARED 481 FREE COURSES */}
        {activeStage === "stage-certs" && (
          <div className="card-surface mt-6 rounded-3xl border border-border p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-black">
                  بنك الدورات والشهادات المجانية المشترك ({certifications.length} دورة)
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  مربوط تلقائياً بتخصصات جمهورية العراق لتقوية فرصك في القطاع الخاص والعمل الحر
                </p>
              </div>
              <Link
                to="/certifications"
                className="inline-flex items-center gap-1.5 rounded-xl bg-brand px-4 py-2 text-xs font-extrabold text-brand-foreground"
              >
                <span>تصفح الـ {certifications.length} دورة</span>
                <ArrowLeft className="size-3.5" />
              </Link>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {certifications.slice(0, 6).map((c) => (
                <a
                  key={c.id}
                  href={c.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-2xl border border-border bg-background p-4 hover:border-brand/50 transition"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-brand/10 px-2.5 py-0.5 text-[10px] font-bold text-brand">
                      {c.provider}
                    </span>
                    <ExternalLink className="size-3.5 text-muted-foreground" />
                  </div>
                  <p className="mt-2 text-xs font-extrabold text-foreground">{c.title}</p>
                  <p className="mt-1 text-[11px] text-muted-foreground line-clamp-2">{c.category}</p>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* STAGE 5: EXPLORE 127 IRAQ UNIVERSITIES */}
        {activeStage === "stage-universities" && (
          <div className="card-surface mt-6 rounded-3xl border border-border p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-black">
                  استكشاف جميع الجامعات والكليات العراقية المعتمدة ({IRAQ_UNIVERSITIES.length} مؤسسة)
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  35 حكومية وتقنية اتحادية + 14 حكومية في إقليم كردستان + 78 جامعة وكلية أهلية
                </p>
              </div>
              <Link
                to="/universities"
                className="inline-flex items-center gap-1.5 rounded-xl bg-brand px-4 py-2 text-xs font-extrabold text-brand-foreground"
              >
                <span>عرض الدليل الكامل (127)</span>
                <ArrowLeft className="size-3.5" />
              </Link>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {(["الكل", "حكومية اتحادية", "حكومية - إقليم كردستان", "أهلية معتمدة"] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setUniFilter(f)}
                  className={`rounded-full px-3 py-1.5 text-xs font-bold cursor-pointer ${
                    uniFilter === f
                      ? "bg-brand text-brand-foreground"
                      : "bg-surface text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {previewUnis.map((u) => (
                <div key={u.id} className="rounded-2xl border border-border bg-background p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-xs font-extrabold text-foreground">{u.name}</h4>
                    <span className="shrink-0 rounded-full bg-surface-2 px-2 py-0.5 text-[10px] font-bold text-muted-foreground">
                      {u.sector}
                    </span>
                  </div>
                  <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-brand font-bold">
                    <MapPin className="size-3" />
                    <span>{u.governorate}</span>
                  </p>
                  <p className="mt-2 text-[11px] leading-5 text-muted-foreground line-clamp-2">{u.highlight}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
