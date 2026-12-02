import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowLeft,
  Calculator,
  CalendarClock,
  CheckCircle2,
  GraduationCap,
  HelpCircle,
  Sparkles,
  Timer,
} from "lucide-react";
import { SupplementaryScheduleSection } from "@/components/ministerial/SupplementaryScheduleSection";
import { TawjihiGpaCalculatorSection } from "@/components/ministerial/TawjihiGpaCalculatorSection";
import {
  SITE_URL,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildMetaTags,
  buildWebApplicationSchema,
} from "@/lib/seo";

const MINISTERIAL_FAQS = [
  {
    question: "متى تبدأ الجلسة الأولى والجلسة الثانية في الامتحان التكميلي لعام 2026؟",
    answer:
      "بحسب برنامج الامتحان التكميلي الرسمي لعام 2026 (جيل 2008 / 2009 / BTEC)، تبدأ الجلسة الأولى الساعة 11:00 صباحاً بتوقيت الأردن، وتبدأ الجلسة الثانية الساعة 2:00 ظهراً، وتمتد الامتحانات من يوم الثلاثاء 2026/12/29 وحتى يوم الإثنين 2027/01/18.",
  },
  {
    question: "كيف يُحسب معدل التوجيهي الأردني الجديد (السنة الأولى والسنة الثانية)؟",
    answer:
      "يُحسب المعدل التراكمي للمسار الأكاديمي من 1000 علامة: تشكل السنة الأولى (الصف الحادي عشر) نسبة 30% (300 علامة موزعة: عربي 100، إنجليزي 100، تربية إسلامية 60، تاريخ الأردن 40)، وتشكل السنة الثانية (الصف الثاني عشر) نسبة 70% (4 مباحث تخصصية لكل منها 175 علامة = 700 علامة)، ثم يُقسم المجموع الكلي على 10 لاستخراج النسبة المئوية النهائية.",
  },
  {
    question: "ما هي علامة النجاح الصغرى في كل مبحث من مباحث النظام الجديد؟",
    answer:
      "علامة النجاح الصغرى في النظام الجديد هي 40% من النهاية العظمى لكل مبحث: 40 من 100 للعربية والإنجليزية، 24 من 60 للتربية الإسلامية، 16 من 40 لتاريخ الأردن، و70 من 175 لكل مبحث من المباحث التخصصية الأربعة في السنة الثانية.",
  },
  {
    question: "كيف يُحسب معدل المسار المهني التقني (BTEC) في الأردن؟",
    answer:
      "يتوزع معدل مسار BTEC التراكمي إلى ثلاثة أجزاء: 30% للمباحث الثقافية المشتركة الأربع (عربي، إنجليزي، تربية إسلامية، تاريخ الأردن)، و35% لمعدل وحدات السنة الأولى BTEC، و35% لمعدل وحدات السنة الثانية BTEC، حيث تعادل تقديرات الوحدات: Distinction = 100، Merit = 80، Pass = 60، وU = 0 موزونة بعدد الساعات المعتمدة لكل وحدة.",
  },
];

export const Route = createFileRoute("/ministerial-exams")({
  validateSearch: (search: Record<string, unknown>) => ({
    tab: search["tab"] === "calculator" ? ("calculator" as const) : ("schedule" as const),
  }),
  head: () => ({
    meta: buildMetaTags({
      title: "امتحاناتك الوزارية | جدول التكميلي 2026 مع مؤقت حي وحاسبة معدل التوجيهي الأردني",
      description:
        "بوابة طلبة التوجيهي الأردني التفاعلية: اختر موادك من برنامج الامتحان التكميلي 2026 (جيل 2008 / 2009 / BTEC) مع مؤقت تنازلي مباشر وتصدير للتقويم، واحسب معدلك التراكمي للسنة الأولى (30%) والسنة الثانية (70%) واكتشف التخصصات الجامعية المتاحة لك فوراً.",
      keywords:
        "امتحاناتك الوزارية، برنامج الامتحان التكميلي 2026 الأردن، جدول تكميلي جيل 2008، جدول تكميلي جيل 2009، جدول BTEC 2026، مؤقت امتحانات التوجيهي، حاسبة معدل التوجيهي الجديد 2008، حاسبة معدل جيل 2009، حساب معدل السنة الأولى والسنة الثانية، حاسبة معدل BTEC الأردن، منصة الطلاب والمستقبل",
      path: "/ministerial-exams",
    }),
    links: [{ rel: "canonical", href: `${SITE_URL}/ministerial-exams` }],
  }),
  component: MinisterialExamsPage,
});

function MinisterialExamsPage() {
  const { tab: initialTab } = Route.useSearch();
  const [activeTab, setActiveTab] = useState<"schedule" | "calculator">(initialTab);

  const webAppSchema = buildWebApplicationSchema(
    "امتحاناتك الوزارية وحاسبة معدل التوجيهي الأردني — منصة الطلاب والمستقبل",
    "أداة تفاعلية للجدول التكميلي 2026 مع مؤقت حي، وحاسبة رسمية لمعدل التوجيهي الأردني (30% سنة أولى + 70% سنة ثانية + BTEC) مربوطة بـ 121 تخصصاً جامعياً.",
    "/ministerial-exams"
  );
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "الرئيسية", path: "/" },
    { name: "امتحاناتك الوزارية", path: "/ministerial-exams" },
  ]);
  const faqSchema = buildFaqSchema(MINISTERIAL_FAQS);

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* ==================== HERO BANNER ==================== */}
      <section className="hero-surface text-primary-foreground border-b border-border/50 print:hidden">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-xs font-bold text-white backdrop-blur-md">
                <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>بوابة التوجيهي الأردني التفاعلية · جيل 2008 · جيل 2009 · BTEC</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-extrabold leading-tight text-white">
                امتحاناتك الوزارية وحاسبة المعدل الذكية
              </h1>

              <p className="text-sm sm:text-base leading-8 text-white/85">
                حدّد موادك من <strong>برنامج الامتحان التكميلي لعام 2026</strong> ليظهر لك مؤقت
                تنازلي حي مع حساب أيام المراجعة بين الامتحانات، ثم احسب{" "}
                <strong>معدلك التراكمي للسنة الأولى (30%) والسنة الثانية (70%)</strong> أو مسار{" "}
                <strong>BTEC</strong> واكتشف فوراً التخصصات الجامعية التي يقبلك بها معدلك!
              </p>
            </div>

            {/* Quick feature highlights */}
            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap lg:flex-col shrink-0">
              <div className="rounded-2xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-md">
                <div className="flex items-center gap-2 text-xs font-extrabold text-sky-200">
                  <Timer className="size-4" />
                  <span>جدول تكميلي 2026 حي</span>
                </div>
                <p className="mt-1 text-[11px] text-white/80">
                  29/12/2026 حتى 18/01/2027
                </p>
              </div>
              <div className="rounded-2xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-md">
                <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-200">
                  <GraduationCap className="size-4" />
                  <span>مطابقة فورية لـ 121 تخصصاً</span>
                </div>
                <p className="mt-1 text-[11px] text-white/80">
                  تنافسي · موازي · جامعات خاصة
                </p>
              </div>
            </div>
          </div>

          {/* Primary Segmented Tool Switcher */}
          <div className="mt-8 grid gap-3 sm:grid-cols-2 max-w-3xl">
            <button
              type="button"
              onClick={() => setActiveTab("schedule")}
              className={`group flex items-center justify-between gap-3 rounded-2xl border p-4 text-right transition-all cursor-pointer ${
                activeTab === "schedule"
                  ? "border-white bg-white text-slate-900 shadow-xl scale-[1.01]"
                  : "border-white/25 bg-white/10 text-white hover:bg-white/15 backdrop-blur-md"
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex size-11 items-center justify-center rounded-xl transition-colors ${
                    activeTab === "schedule"
                      ? "bg-blue-600 text-white shadow-sm"
                      : "bg-white/15 text-sky-200"
                  }`}
                >
                  <CalendarClock className="size-5" />
                </span>
                <div>
                  <span className="font-display block text-sm sm:text-base font-extrabold">
                    الجدول التفاعلي ومؤقت التكميلي
                  </span>
                  <span
                    className={`block text-[11px] mt-0.5 ${
                      activeTab === "schedule" ? "text-slate-600" : "text-white/75"
                    }`}
                  >
                    اختر موادك · مؤقت حي · تصدير للتقويم
                  </span>
                </div>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold shrink-0 ${
                  activeTab === "schedule"
                    ? "bg-emerald-500/15 text-emerald-700"
                    : "bg-emerald-400/20 text-emerald-200"
                }`}
              >
                مؤقت حي
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("calculator")}
              className={`group flex items-center justify-between gap-3 rounded-2xl border p-4 text-right transition-all cursor-pointer ${
                activeTab === "calculator"
                  ? "border-white bg-white text-slate-900 shadow-xl scale-[1.01]"
                  : "border-white/25 bg-white/10 text-white hover:bg-white/15 backdrop-blur-md"
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex size-11 items-center justify-center rounded-xl transition-colors ${
                    activeTab === "calculator"
                      ? "bg-violet-600 text-white shadow-sm"
                      : "bg-white/15 text-violet-200"
                  }`}
                >
                  <Calculator className="size-5" />
                </span>
                <div>
                  <span className="font-display block text-sm sm:text-base font-extrabold">
                    حاسبة المعدل واكتشاف التخصصات
                  </span>
                  <span
                    className={`block text-[11px] mt-0.5 ${
                      activeTab === "calculator" ? "text-slate-600" : "text-white/75"
                    }`}
                  >
                    سنة أولى 30% + سنة ثانية 70% + BTEC
                  </span>
                </div>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold shrink-0 ${
                  activeTab === "calculator"
                    ? "bg-violet-500/15 text-violet-700"
                    : "bg-violet-400/20 text-violet-200"
                }`}
              >
                جديد ✨
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* ==================== MAIN CONTENT AREA ==================== */}
      <section className="mx-auto max-w-6xl px-4 py-10 space-y-12">
        {activeTab === "schedule" ? (
          <>
            <SupplementaryScheduleSection />

            {/* Cross-tool bridge banner */}
            <div className="rounded-3xl border border-violet-500/30 bg-gradient-to-l from-violet-600/12 via-brand/8 to-card p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between shadow-sm print:hidden">
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-violet-600 dark:text-violet-400">
                  <Sparkles className="size-4" />
                  الخطوة الذكية التالية بعد ضبط جدولك
                </span>
                <h3 className="font-display text-lg sm:text-xl font-extrabold text-foreground">
                  احسب معدلك التراكمي (سنة أولى + سنة ثانية) واعرف شو بيطلع لك تخصص!
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl leading-6">
                  أدخل علاماتك في الصف الحادي عشر (30%) وتوقعاتك في الثاني عشر (70%) أو وحدات BTEC
                  لتشاهد التخصصات والجامعات المتاحة لك وتعرف كم تحتاج في التكميلي للوصول لتخصص حلمك.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("calculator");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="inline-flex items-center justify-center gap-2 rounded-2xl gradient-cta px-6 py-3.5 text-xs sm:text-sm font-extrabold text-white shadow-md transition-transform hover:-translate-y-0.5 shrink-0 cursor-pointer"
              >
                <Calculator className="size-4" />
                <span>افتح حاسبة المعدل والتخصصات</span>
                <ArrowLeft className="size-4" />
              </button>
            </div>
          </>
        ) : (
          <>
            <TawjihiGpaCalculatorSection />

            {/* Cross-tool bridge banner back to schedule */}
            <div className="rounded-3xl border border-brand/30 bg-gradient-to-l from-brand/10 via-sky-500/8 to-card p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between shadow-sm print:hidden">
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-brand-ink">
                  <CalendarClock className="size-4" />
                  تستعد للامتحان التكميلي لرفع معدلك؟
                </span>
                <h3 className="font-display text-lg sm:text-xl font-extrabold text-foreground">
                  اضبط جدول امتحاناتك التكميلية 2026 مع المؤقت التنازلي المباشر
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl leading-6">
                  اختر المواد التي ستعيدها من البرنامج الرسمي للوزارة ليتابع معك المؤقت الحي ويحسب
                  لك أيام المراجعة بين كل امتحان وآخر.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("schedule");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand text-brand-foreground px-6 py-3.5 text-xs sm:text-sm font-extrabold shadow-md transition-transform hover:-translate-y-0.5 shrink-0 cursor-pointer"
              >
                <Timer className="size-4" />
                <span>افتح جدول ومؤقت التكميلي</span>
                <ArrowLeft className="size-4" />
              </button>
            </div>
          </>
        )}

        {/* ==================== OFFICIAL GUIDE FAQ SECTION ==================== */}
        <div className="card-surface p-6 sm:p-8 space-y-5 print:hidden">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex size-9 items-center justify-center rounded-xl bg-brand/15 text-brand">
              <HelpCircle className="size-5" />
            </span>
            <div>
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-foreground">
                الأسئلة الشائعة حول نظام التوجيهي الأردني الجديد والامتحان التكميلي 2026
              </h2>
              <p className="text-xs text-muted-foreground">
                ملخص سريع لأهم التعليمات الوزارية لطلبة جيل 2008 و2009 وBTEC
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {MINISTERIAL_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-border bg-surface/70 p-4 sm:p-5 space-y-2"
              >
                <h3 className="font-display text-sm font-extrabold text-foreground flex items-start gap-2">
                  <CheckCircle2 className="size-4 text-brand shrink-0 mt-0.5" />
                  <span>{faq.question}</span>
                </h3>
                <p className="text-xs leading-7 text-muted-foreground pr-6">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
