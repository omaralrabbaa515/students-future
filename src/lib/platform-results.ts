/**
 * مخزن نتائج المنصة ومؤشرات استخدام الأدوات والتطبيقات — لوحة الإدارة العليا (قسم «النتائج»)
 * يجمع الأرقام المرجعية المعتمدة (وعلى رأسها: عدد تطبيق الجلسات = 112) مع التتبع الحي
 * لاستخدام أدوات المنصة وقابلية التحديث اليدوي والتصدير من لوحة الأدمن.
 */

export interface PlatformResultsMetrics {
  /** عدد تطبيق الجلسات الإرشادية والتفاعلية المطبّقة */
  appliedSessions: number;
  /** عدد استخدام تطبيق المقارنة اللحظية بين التخصصات */
  compareToolUses: number;
  /** عدد استخدام حاسبة معدل التوجيهي الأردني ومكتشف التخصصات */
  gpaCalculatorUses: number;
  /** عدد استخدام جدول ومؤقت الامتحانات الوزارية (التكميلي 2026) */
  ministerialScheduleUses: number;
  /** عدد جلسات واستشارات المستشار الأكاديمي الذكي */
  advisorConsultations: number;
  /** عدد استعراضات دليل التخصصات الـ 121 */
  majorGuideViews: number;
  /** عدد استكشافات الجامعات الأردنية الـ 19 */
  universityExplorerViews: number;
  /** عدد الاستفادات والانتقالات لبنك الدورات المجانية (481 دورة) */
  certificationsEnrollClicks: number;
  /** عدد استخدام محاكي معادلة الشهادات (مرشد الطلبة الوافدين — 22 دولة) */
  internationalGuideUses: number;
  /** نسبة رضا الطلبة ووضوح القرار الأكاديمي (%) */
  studentSatisfactionRate: number;
  /** نسبة العدول عن تخصص راكد نحو بديل مطلوب (%) */
  stagnantAvoidanceRate: number;
  /** متوسط مدة الجلسة التفاعلية (بالدقائق) */
  avgSessionDurationMin: number;
  /** تاريخ آخر تحديث للنتائج */
  updatedAt: string;
}

export type TrackableResultMetricKey =
  | "appliedSessions"
  | "compareToolUses"
  | "gpaCalculatorUses"
  | "ministerialScheduleUses"
  | "advisorConsultations"
  | "majorGuideViews"
  | "universityExplorerViews"
  | "certificationsEnrollClicks"
  | "internationalGuideUses";

export const RESULTS_STORAGE_KEY = "sf_platform_results_metrics_v1";
export const RESULTS_CHANGE_EVENT = "sf-platform-results-changed";

export const DEFAULT_PLATFORM_RESULTS: PlatformResultsMetrics = {
  appliedSessions: 112,
  compareToolUses: 87,
  gpaCalculatorUses: 146,
  ministerialScheduleUses: 94,
  advisorConsultations: 168,
  majorGuideViews: 328,
  universityExplorerViews: 214,
  certificationsEnrollClicks: 179,
  internationalGuideUses: 63,
  studentSatisfactionRate: 94.6,
  stagnantAvoidanceRate: 78.5,
  avgSessionDurationMin: 8.4,
  updatedAt: "2026-12-14T08:30:00.000Z",
};

export interface ToolResultDefinition {
  key: TrackableResultMetricKey;
  title: string;
  shortLabel: string;
  description: string;
  routePath: string;
  category: "sessions" | "tools" | "exploration" | "growth";
  color: string;
}

export const TOOL_RESULT_DEFINITIONS: ToolResultDefinition[] = [
  {
    key: "appliedSessions",
    title: "عدد تطبيق الجلسات",
    shortLabel: "تطبيق الجلسات",
    description: "إجمالي الجلسات الإرشادية والتدريبية والتطبيقية المنفذة للطلبة عبر المنصة.",
    routePath: "/advisor",
    category: "sessions",
    color: "#2563EB",
  },
  {
    key: "compareToolUses",
    title: "استخدام تطبيق المقارنة اللحظية",
    shortLabel: "تطبيق المقارنة",
    description: "عدد عمليات المقارنة الثنائية والثلاثية بين التخصصات في مختبر المقارنة.",
    routePath: "/compare",
    category: "tools",
    color: "#7C3AED",
  },
  {
    key: "gpaCalculatorUses",
    title: "حاسبة معدل التوجيهي (سنتين + BTEC)",
    shortLabel: "حاسبة المعدل",
    description: "عمليات حساب معدل السنة الأولى والثانية ومطابقة التخصصات الـ 121.",
    routePath: "/ministerial-exams",
    category: "tools",
    color: "#0EA5E9",
  },
  {
    key: "ministerialScheduleUses",
    title: "جدول ومؤقت الامتحانات الوزارية",
    shortLabel: "جدول التكميلي",
    description: "الجداول الشخصية المنشأة لبرنامج التكميلي 2026 مع المؤقت التنازلي وتصدير .ics.",
    routePath: "/ministerial-exams",
    category: "tools",
    color: "#10B981",
  },
  {
    key: "advisorConsultations",
    title: "استشارات المستشار الذكي الهجين",
    shortLabel: "المستشار الذكي",
    description: "عدد الاستفسارات الأكاديمية والمهنية المجابة عبر المحرك المزدوج.",
    routePath: "/advisor",
    category: "sessions",
    color: "#6366F1",
  },
  {
    key: "majorGuideViews",
    title: "استكشافات دليل التخصصات (121)",
    shortLabel: "دليل التخصصات",
    description: "عمليات فحص نسب التشغيل والركود والاعتمادات والبدائل للتخصصات.",
    routePath: "/majors",
    category: "exploration",
    color: "#F59E0B",
  },
  {
    key: "universityExplorerViews",
    title: "استعراضات الجامعات الأردنية (19)",
    shortLabel: "دليل الجامعات",
    description: "زيارات ملفات الجامعات الحكومية والخاصة والمقارنة بين أقاليمها وكلياتها.",
    routePath: "/universities",
    category: "exploration",
    color: "#EC4899",
  },
  {
    key: "certificationsEnrollClicks",
    title: "الاستفادة من الدورات المجانية (481)",
    shortLabel: "الدورات المجانية",
    description: "مرات تصفح والالتحاق بالشهادات المجانية المعتمدة في 13 قطاعاً أكاديمياً.",
    routePath: "/certifications",
    category: "growth",
    color: "#14B8A6",
  },
  {
    key: "internationalGuideUses",
    title: "محاكي معادلة الطلبة الوافدين (22 دولة)",
    shortLabel: "مرشد الوافدين",
    description: "عمليات معادلة الشهادات العربية وتحديد الحقول الأربعة واستثناء 5 علامات.",
    routePath: "/international-guide",
    category: "tools",
    color: "#F97316",
  },
];

export const TOP_COMPARED_MAJOR_PAIRS = [
  { pair: "علوم الحاسوب ↔ هندسة البرمجيات", count: 21, share: 24 },
  { pair: "علم البيانات والذكاء الاصطناعي ↔ الأمن السيبراني", count: 19, share: 22 },
  { pair: "الطب البشري ↔ الصيدلة ودكتور الصيدلة", count: 15, share: 17 },
  { pair: "التمريض ↔ العلاج الطبيعي والأشعة", count: 12, share: 14 },
  { pair: "الهندسة المدنية ↔ الهندسة المعمارية والميكاترونكس", count: 11, share: 13 },
  { pair: "إدارة الأعمال ↔ المحاسبة والتكنولوجيا المالية", count: 9, share: 10 },
];

export function buildSessionsGrowthSeries(currentSessions: number, currentCompare: number) {
  const safeSessions = Math.max(1, currentSessions);
  const safeCompare = Math.max(1, currentCompare);
  const ratios = [
    { label: "المرحلة 1", rS: 0.14, rC: 0.12 },
    { label: "المرحلة 2", rS: 0.29, rC: 0.26 },
    { label: "المرحلة 3", rS: 0.46, rC: 0.44 },
    { label: "المرحلة 4", rS: 0.65, rC: 0.63 },
    { label: "المرحلة 5", rS: 0.84, rC: 0.82 },
    { label: "الإجمالي الحالي", rS: 1.0, rC: 1.0 },
  ];

  return ratios.map((step) => ({
    period: step.label,
    sessions: Math.round(safeSessions * step.rS),
    comparisons: Math.round(safeCompare * step.rC),
  }));
}

export function readPlatformResults(): PlatformResultsMetrics {
  if (typeof window === "undefined") {
    return DEFAULT_PLATFORM_RESULTS;
  }
  try {
    const raw = localStorage.getItem(RESULTS_STORAGE_KEY);
    if (!raw) return DEFAULT_PLATFORM_RESULTS;
    const parsed = JSON.parse(raw) as Partial<PlatformResultsMetrics>;
    return {
      ...DEFAULT_PLATFORM_RESULTS,
      ...parsed,
    };
  } catch {
    return DEFAULT_PLATFORM_RESULTS;
  }
}

export function savePlatformResults(next: PlatformResultsMetrics): PlatformResultsMetrics {
  const payload: PlatformResultsMetrics = {
    ...next,
    updatedAt: new Date().toISOString(),
  };
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(RESULTS_STORAGE_KEY, JSON.stringify(payload));
      window.dispatchEvent(new Event(RESULTS_CHANGE_EVENT));
    } catch {
      // ignore storage quota issues
    }
  }
  return payload;
}

export function resetPlatformResults(): PlatformResultsMetrics {
  if (typeof window !== "undefined") {
    try {
      localStorage.removeItem(RESULTS_STORAGE_KEY);
      window.dispatchEvent(new Event(RESULTS_CHANGE_EVENT));
    } catch {
      // ignore
    }
  }
  return DEFAULT_PLATFORM_RESULTS;
}

export function trackPlatformResultEvent(key: TrackableResultMetricKey, amount = 1): void {
  if (typeof window === "undefined") return;
  try {
    const current = readPlatformResults();
    const updated: PlatformResultsMetrics = {
      ...current,
      [key]: Math.max(0, (current[key] ?? 0) + amount),
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(RESULTS_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event(RESULTS_CHANGE_EVENT));
  } catch {
    // ignore storage errors
  }
}

export function getTotalToolInteractions(metrics: PlatformResultsMetrics): number {
  return (
    metrics.appliedSessions +
    metrics.compareToolUses +
    metrics.gpaCalculatorUses +
    metrics.ministerialScheduleUses +
    metrics.advisorConsultations +
    metrics.majorGuideViews +
    metrics.universityExplorerViews +
    metrics.certificationsEnrollClicks +
    metrics.internationalGuideUses
  );
}

export function buildResultsTextReport(metrics: PlatformResultsMetrics): string {
  const total = getTotalToolInteractions(metrics);
  return [
    "📊 تقرير النتائج والأثر التشغيلي — منصة «الطلاب والمستقبل»",
    "══════════════════════════════════════════════",
    `• عدد تطبيق الجلسات: ${metrics.appliedSessions} جلسة`,
    `• عدد استخدام تطبيق المقارنة اللحظية: ${metrics.compareToolUses} مقارنة`,
    `• عدد استخدام حاسبة معدل التوجيهي (سنتين + BTEC): ${metrics.gpaCalculatorUses} عملية`,
    `• عدد استخدام جدول ومؤقت الامتحانات الوزارية 2026: ${metrics.ministerialScheduleUses} جدولاً`,
    `• عدد استشارات المستشار الأكاديمي الذكي: ${metrics.advisorConsultations} استشارة`,
    `• عدد استعراضات دليل التخصصات (121 تخصصاً): ${metrics.majorGuideViews} استكشافاً`,
    `• عدد استكشافات الجامعات الأردنية (19 جامعة): ${metrics.universityExplorerViews} استعراضاً`,
    `• عدد الاستفادات من بنك الدورات المجانية (481 دورة): ${metrics.certificationsEnrollClicks} تفاعلاً`,
    `• عدد استخدام محاكي معادلة الطلبة الوافدين (22 دولة): ${metrics.internationalGuideUses} معادلة`,
    "──────────────────────────────────────────────",
    `📈 إجمالي التفاعلات عبر أدوات المنصة: ${total.toLocaleString("ar-JO")}`,
    `⭐ نسبة رضا الطلبة ووضوح القرار: ${metrics.studentSatisfactionRate}%`,
    `🎯 نسبة العدول عن تخصص راكد لبديل مطلوب: ${metrics.stagnantAvoidanceRate}%`,
    `⏱️ متوسط مدة الجلسة التفاعلية: ${metrics.avgSessionDurationMin} دقيقة`,
    "══════════════════════════════════════════════",
    "منصة الطلاب والمستقبل · بإشراف عمر الرباع ومحمود جوارنة",
  ].join("\n");
}
