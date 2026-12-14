import { Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  Award,
  BarChart3,
  Bot,
  Building2,
  Calculator,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  Edit3,
  ExternalLink,
  Globe2,
  GraduationCap,
  Layers,
  Plus,
  Printer,
  RotateCcw,
  Save,
  Scale,
  Sparkles,
  Target,
  TrendingUp,
  X,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  DEFAULT_PLATFORM_RESULTS,
  RESULTS_CHANGE_EVENT,
  TOOL_RESULT_DEFINITIONS,
  TOP_COMPARED_MAJOR_PAIRS,
  buildResultsTextReport,
  buildSessionsGrowthSeries,
  getTotalToolInteractions,
  readPlatformResults,
  resetPlatformResults,
  savePlatformResults,
  type PlatformResultsMetrics,
  type TrackableResultMetricKey,
} from "@/lib/platform-results";

const ICON_MAP: Record<TrackableResultMetricKey, typeof Scale> = {
  appliedSessions: CheckCircle2,
  compareToolUses: Scale,
  gpaCalculatorUses: Calculator,
  ministerialScheduleUses: CalendarClock,
  advisorConsultations: Bot,
  majorGuideViews: GraduationCap,
  universityExplorerViews: Building2,
  certificationsEnrollClicks: Award,
  internationalGuideUses: Globe2,
};

export function AdminResultsPanel() {
  const [metrics, setMetrics] = useState<PlatformResultsMetrics>(DEFAULT_PLATFORM_RESULTS);
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<PlatformResultsMetrics>(DEFAULT_PLATFORM_RESULTS);
  const [copied, setCopied] = useState(false);
  const [savedToast, setSavedToast] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<"all" | "sessions" | "tools" | "exploration" | "growth">("all");

  useEffect(() => {
    const sync = () => {
      const fresh = readPlatformResults();
      setMetrics(fresh);
      setDraft(fresh);
    };
    sync();
    window.addEventListener(RESULTS_CHANGE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(RESULTS_CHANGE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const totalInteractions = useMemo(() => getTotalToolInteractions(metrics), [metrics]);

  const barChartData = useMemo(
    () =>
      TOOL_RESULT_DEFINITIONS.map((def) => ({
        name: def.shortLabel,
        fullTitle: def.title,
        value: metrics[def.key],
        color: def.color,
      })),
    [metrics]
  );

  const growthSeries = useMemo(
    () => buildSessionsGrowthSeries(metrics.appliedSessions, metrics.compareToolUses),
    [metrics.appliedSessions, metrics.compareToolUses]
  );

  const pillarDistribution = useMemo(() => {
    const sessionsTotal = metrics.appliedSessions + metrics.advisorConsultations;
    const toolsTotal =
      metrics.compareToolUses +
      metrics.gpaCalculatorUses +
      metrics.ministerialScheduleUses +
      metrics.internationalGuideUses;
    const explorationTotal = metrics.majorGuideViews + metrics.universityExplorerViews;
    const growthTotal = metrics.certificationsEnrollClicks;

    return [
      { name: "الجلسات والمستشار الذكي", value: sessionsTotal, color: "#2563EB" },
      { name: "الأدوات التفاعلية والمقارنة والحاسبة", value: toolsTotal, color: "#7C3AED" },
      { name: "استكشاف التخصصات والجامعات", value: explorationTotal, color: "#F59E0B" },
      { name: "الدورات والشهادات المجانية", value: growthTotal, color: "#10B981" },
    ];
  }, [metrics]);

  const filteredTools = useMemo(() => {
    if (categoryFilter === "all") return TOOL_RESULT_DEFINITIONS;
    return TOOL_RESULT_DEFINITIONS.filter((t) => t.category === categoryFilter);
  }, [categoryFilter]);

  const comparePerSessionRate = useMemo(() => {
    if (metrics.appliedSessions <= 0) return 0;
    return Math.min(100, Number(((metrics.compareToolUses / metrics.appliedSessions) * 100).toFixed(1)));
  }, [metrics.appliedSessions, metrics.compareToolUses]);

  const showNotice = (msg: string) => {
    setSavedToast(msg);
    window.setTimeout(() => setSavedToast(null), 3000);
  };

  const handleSaveEdits = () => {
    const saved = savePlatformResults(draft);
    setMetrics(saved);
    setDraft(saved);
    setIsEditing(false);
    showNotice("تم حفظ وتحديث أرقام النتائج بنجاح!");
  };

  const handleResetBaseline = () => {
    const reset = resetPlatformResults();
    setMetrics(reset);
    setDraft(reset);
    setIsEditing(false);
    showNotice("تمت إعادة النتائج إلى القيم المرجعية الرسمية (112 جلسة).");
  };

  const handleQuickAddSession = () => {
    const updated = savePlatformResults({
      ...metrics,
      appliedSessions: metrics.appliedSessions + 1,
    });
    setMetrics(updated);
    setDraft(updated);
    showNotice(`تم تسجيل جلسة مطبّقة جديدة — الإجمالي الآن ${updated.appliedSessions} جلسة.`);
  };

  const handleCopyReport = async () => {
    try {
      await navigator.clipboard.writeText(buildResultsTextReport(metrics));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleExportCsv = () => {
    const rows = [
      ["الأداة / المؤشر", "العدد / القيمة", "النسبة من الإجمالي (%)"],
      ...TOOL_RESULT_DEFINITIONS.map((def) => {
        const val = metrics[def.key];
        const share = totalInteractions > 0 ? ((val / totalInteractions) * 100).toFixed(1) : "0";
        return [def.title, String(val), `${share}%`];
      }),
      ["نسبة رضا الطلبة ووضوح القرار", `${metrics.studentSatisfactionRate}%`, "-"],
      ["نسبة العدول عن تخصص راكد", `${metrics.stagnantAvoidanceRate}%`, "-"],
      ["متوسط مدة الجلسة (دقائق)", `${metrics.avgSessionDurationMin}`, "-"],
      ["إجمالي التفاعلات عبر المنصة", String(totalInteractions), "100%"],
    ];

    const csv = "\uFEFF" + rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "students-future-results-report.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showNotice("تم تصدير تقرير النتائج بصيغة CSV (متوافق مع Excel)!");
  };

  const updateDraftNumber = (field: keyof PlatformResultsMetrics, raw: string, isFloat = false) => {
    const parsed = isFloat ? parseFloat(raw) : parseInt(raw, 10);
    setDraft((prev) => ({
      ...prev,
      [field]: Number.isNaN(parsed) ? 0 : Math.max(0, parsed),
    }));
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* ==================== 1. EXECUTIVE HERO HEADER ==================== */}
      <div className="relative overflow-hidden rounded-3xl border border-brand/30 bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 p-6 sm:p-8 text-white shadow-xl">
        <div className="pointer-events-none absolute -top-24 -left-24 size-72 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 size-72 rounded-full bg-violet-500/25 blur-3xl" />

        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-sky-400/35 bg-sky-500/15 px-3.5 py-1 text-xs font-extrabold text-sky-200">
              <BarChart3 className="size-3.5" />
              <span>لوحة النتائج والأثر التشغيلي للمنصة · تحديث حي</span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              نتائج استخدام المنصة وتطبيق الجلسات والأدوات
            </h2>

            <p className="text-xs sm:text-sm leading-7 text-slate-200/90">
              رصد مركزي دقيق لمخرجات وأثر منصة «الطلاب والمستقبل»: عدد تطبيق الجلسات الإرشادية،
              استخدام مختبر المقارنة اللحظية، حاسبة معدل التوجيهي، جدول ومؤقت الامتحانات الوزارية،
              بنك الدورات الـ 481، ومرشد الطلبة الوافدين — مع إمكانية التحديث المباشر وتصدير التقارير.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2 pt-1 print:hidden">
              {!isEditing ? (
                <button
                  type="button"
                  onClick={() => {
                    setDraft(metrics);
                    setIsEditing(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white text-slate-900 px-3.5 py-2 text-xs font-extrabold shadow-sm hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <Edit3 className="size-3.5" />
                  <span>تعديل الأرقام يدوياً</span>
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={handleSaveEdits}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 text-white px-4 py-2 text-xs font-extrabold shadow-sm hover:bg-emerald-600 transition-colors cursor-pointer"
                  >
                    <Save className="size-3.5" />
                    <span>حفظ الأرقام المعدّلة</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDraft(metrics);
                      setIsEditing(false);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 text-white px-3.5 py-2 text-xs font-bold hover:bg-white/20 transition-colors cursor-pointer"
                  >
                    <X className="size-3.5" />
                    <span>إلغاء</span>
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={handleQuickAddSession}
                className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/40 bg-sky-500/20 text-sky-100 px-3.5 py-2 text-xs font-extrabold hover:bg-sky-500/30 transition-colors cursor-pointer"
              >
                <Plus className="size-3.5" />
                <span>تسجيل جلسة مطبّقة (+1)</span>
              </button>

              <button
                type="button"
                onClick={handleCopyReport}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 text-white px-3.5 py-2 text-xs font-bold hover:bg-white/20 transition-colors cursor-pointer"
              >
                {copied ? <Check className="size-3.5 text-emerald-300" /> : <Copy className="size-3.5" />}
                <span>{copied ? "تم نسخ التقرير!" : "نسخ التقرير"}</span>
              </button>

              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 text-white px-3.5 py-2 text-xs font-bold hover:bg-white/20 transition-colors cursor-pointer"
              >
                <Download className="size-3.5" />
                <span>تصدير Excel (CSV)</span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 text-white px-3 py-2 text-xs font-bold hover:bg-white/20 transition-colors cursor-pointer"
              >
                <Printer className="size-3.5" />
                <span>طباعة</span>
              </button>

              <button
                type="button"
                onClick={handleResetBaseline}
                title="إعادة الأرقام للقيم المرجعية (112 جلسة)"
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/35 bg-amber-500/15 text-amber-200 px-3 py-2 text-xs font-bold hover:bg-amber-500/25 transition-colors cursor-pointer"
              >
                <RotateCcw className="size-3.5" />
                <span>إعادة للمرجع (112)</span>
              </button>
            </div>
          </div>

          {/* Spotlight Hero Counter: 112 Applied Sessions + Total Interactions */}
          <div className="grid grid-cols-2 gap-3 shrink-0 lg:w-[340px]">
            <div className="rounded-2xl border-2 border-sky-400/50 bg-sky-500/15 p-5 text-center backdrop-blur-md shadow-[0_0_28px_-8px_rgba(56,189,248,0.65)]">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-200">
                <Sparkles className="size-3" />
                المؤشر الرئيسي
              </span>
              <div className="mt-2 font-mono text-4xl sm:text-5xl font-black text-white tabular-nums">
                {metrics.appliedSessions}
              </div>
              <div className="mt-1 text-xs font-extrabold text-sky-100">عدد تطبيق الجلسات</div>
            </div>

            <div className="rounded-2xl border border-white/20 bg-white/10 p-5 text-center backdrop-blur-md">
              <span className="inline-flex items-center gap-1 rounded-full bg-violet-400/20 px-2.5 py-0.5 text-[10px] font-extrabold text-violet-200">
                <TrendingUp className="size-3" />
                إجمالي الأدوات
              </span>
              <div className="mt-2 font-mono text-3xl sm:text-4xl font-black text-white tabular-nums">
                {totalInteractions.toLocaleString("en-US")}
              </div>
              <div className="mt-1 text-xs font-bold text-slate-200">تفاعل عبر 9 أدوات</div>
            </div>
          </div>
        </div>
      </div>

      {savedToast && (
        <div className="rounded-2xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-300 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="size-4 shrink-0" />
            {savedToast}
          </span>
          <button
            type="button"
            onClick={() => setSavedToast(null)}
            className="text-xs opacity-70 hover:opacity-100 cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* ==================== 2. INLINE ADMIN EDIT PANEL (OPTIONAL) ==================== */}
      {isEditing && (
        <div className="rounded-3xl border-2 border-brand/40 bg-card p-5 sm:p-6 shadow-md space-y-4">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <div>
              <h3 className="font-display text-base font-extrabold text-foreground">
                تحديث أرقام النتائج والمؤشرات التشغيلية
              </h3>
              <p className="text-xs text-muted-foreground">
                يمكنك تعديل عدد تطبيق الجلسات أو أي أداة أخرى وحفظها لتنعكس فوراً في الرسوم البيانية والتقارير.
              </p>
            </div>
            <button
              type="button"
              onClick={handleSaveEdits}
              className="inline-flex items-center gap-1.5 rounded-xl bg-brand text-brand-foreground px-4 py-2 text-xs font-extrabold cursor-pointer"
            >
              <Save className="size-3.5" />
              <span>حفظ التعديلات</span>
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TOOL_RESULT_DEFINITIONS.map((def) => (
              <div key={def.key} className="rounded-2xl border border-border bg-surface p-3 space-y-1.5">
                <label className="block text-xs font-bold text-foreground">{def.title}</label>
                <input
                  type="number"
                  min={0}
                  value={draft[def.key]}
                  onChange={(e) => updateDraftNumber(def.key, e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-3 py-2 font-mono text-sm font-extrabold text-foreground focus:outline-none focus:ring-2 focus:ring-brand/30"
                />
              </div>
            ))}

            <div className="rounded-2xl border border-border bg-surface p-3 space-y-1.5">
              <label className="block text-xs font-bold text-foreground">نسبة رضا الطلبة (%)</label>
              <input
                type="number"
                min={0}
                max={100}
                step={0.1}
                value={draft.studentSatisfactionRate}
                onChange={(e) => updateDraftNumber("studentSatisfactionRate", e.target.value, true)}
                className="w-full rounded-xl border border-border bg-background px-3 py-2 font-mono text-sm font-extrabold text-foreground"
              />
            </div>

            <div className="rounded-2xl border border-border bg-surface p-3 space-y-1.5">
              <label className="block text-xs font-bold text-foreground">نسبة العدول عن تخصص راكد (%)</label>
              <input
                type="number"
                min={0}
                max={100}
                step={0.1}
                value={draft.stagnantAvoidanceRate}
                onChange={(e) => updateDraftNumber("stagnantAvoidanceRate", e.target.value, true)}
                className="w-full rounded-xl border border-border bg-background px-3 py-2 font-mono text-sm font-extrabold text-foreground"
              />
            </div>

            <div className="rounded-2xl border border-border bg-surface p-3 space-y-1.5">
              <label className="block text-xs font-bold text-foreground">متوسط مدة الجلسة (دقيقة)</label>
              <input
                type="number"
                min={0}
                step={0.1}
                value={draft.avgSessionDurationMin}
                onChange={(e) => updateDraftNumber("avgSessionDurationMin", e.target.value, true)}
                className="w-full rounded-xl border border-border bg-background px-3 py-2 font-mono text-sm font-extrabold text-foreground"
              />
            </div>
          </div>
        </div>
      )}

      {/* ==================== 3. PRIMARY TOOL RESULTS KPI CARDS ==================== */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-extrabold text-foreground flex items-center gap-2">
            <Layers className="size-5 text-brand" />
            <span>نتائج استخدام جميع أدوات وتطبيقات المنصة</span>
          </h3>

          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "all" as const, label: "الكل (9)" },
              { id: "sessions" as const, label: "الجلسات والمستشار" },
              { id: "tools" as const, label: "الأدوات التفاعلية" },
              { id: "exploration" as const, label: "الاستكشاف" },
              { id: "growth" as const, label: "الدورات المجانية" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategoryFilter(tab.id)}
                className={`rounded-full px-3 py-1 text-xs font-bold transition-colors cursor-pointer ${
                  categoryFilter === tab.id
                    ? "bg-brand text-brand-foreground shadow-xs"
                    : "border border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => {
            const Icon = ICON_MAP[tool.key];
            const value = metrics[tool.key];
            const share = totalInteractions > 0 ? ((value / totalInteractions) * 100).toFixed(1) : "0";
            const isHighlighted = tool.key === "appliedSessions" || tool.key === "compareToolUses";

            return (
              <div
                key={tool.key}
                className={`rounded-2xl border p-5 transition-all flex flex-col justify-between ${
                  isHighlighted
                    ? "border-brand/40 bg-gradient-to-br from-brand/8 via-card to-surface shadow-md ring-1 ring-brand/15"
                    : "border-border bg-card hover:border-brand/40 shadow-xs"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className="inline-flex size-10 items-center justify-center rounded-xl text-white shadow-xs shrink-0"
                      style={{ backgroundColor: tool.color }}
                    >
                      <Icon className="size-5" />
                    </span>
                    <span className="rounded-full border border-border bg-surface-2 px-2.5 py-0.5 font-mono text-[11px] font-bold text-muted-foreground">
                      {share}% من التفاعل
                    </span>
                  </div>

                  <div className="mt-4 flex items-baseline justify-between gap-2">
                    <h4 className="font-display text-sm font-extrabold text-foreground leading-snug">
                      {tool.title}
                    </h4>
                  </div>

                  <div className="mt-2 flex items-baseline gap-2">
                    <span
                      className="font-mono text-3xl font-black tabular-nums"
                      style={{ color: tool.color }}
                    >
                      {value.toLocaleString("en-US")}
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground">
                      {tool.key === "appliedSessions"
                        ? "جلسة مطبّقة"
                        : tool.key === "compareToolUses"
                          ? "مقارنة منجزة"
                          : "استخدام"}
                    </span>
                  </div>

                  <p className="mt-2 text-xs leading-6 text-muted-foreground">{tool.description}</p>
                </div>

                {/* Progress bar + direct route link */}
                <div className="mt-4 pt-3 border-t border-border/70 space-y-2">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.min(100, Math.max(8, Number(share) * 3))}%`,
                        backgroundColor: tool.color,
                      }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-muted-foreground font-mono">{tool.routePath}</span>
                    <Link
                      to={tool.routePath}
                      className="inline-flex items-center gap-1 font-bold text-brand-ink hover:underline"
                    >
                      <span>فتح الأداة</span>
                      <ExternalLink className="size-3" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ==================== 4. ACADEMIC IMPACT QUALITY METRICS ==================== */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 space-y-1">
          <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
            <Award className="size-4" />
            <span>رضا الطلبة ووضوح القرار</span>
          </div>
          <div className="font-mono text-3xl font-black text-emerald-700 dark:text-emerald-300">
            {metrics.studentSatisfactionRate}%
          </div>
          <p className="text-[11px] text-muted-foreground">
            نسبة الطلبة الذين أكدوا وضوح اختيارهم بعد تطبيق الجلسات
          </p>
        </div>

        <div className="rounded-2xl border border-sky-500/30 bg-sky-500/10 p-4 space-y-1">
          <div className="flex items-center gap-2 text-xs font-extrabold text-sky-700 dark:text-sky-300">
            <Target className="size-4" />
            <span>تجنّب التخصصات الراكدة</span>
          </div>
          <div className="font-mono text-3xl font-black text-sky-700 dark:text-sky-300">
            {metrics.stagnantAvoidanceRate}%
          </div>
          <p className="text-[11px] text-muted-foreground">
            طلبة عدلوا عن تخصص راكد إلى بديل مطلوب بسوق العمل
          </p>
        </div>

        <div className="rounded-2xl border border-violet-500/30 bg-violet-500/10 p-4 space-y-1">
          <div className="flex items-center gap-2 text-xs font-extrabold text-violet-700 dark:text-violet-300">
            <Scale className="size-4" />
            <span>نسبة استخدام المقارنة للجلسات</span>
          </div>
          <div className="font-mono text-3xl font-black text-violet-700 dark:text-violet-300">
            {comparePerSessionRate}%
          </div>
          <p className="text-[11px] text-muted-foreground">
            {metrics.compareToolUses} مقارنة مقابل {metrics.appliedSessions} جلسة مطبّقة
          </p>
        </div>

        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 space-y-1">
          <div className="flex items-center gap-2 text-xs font-extrabold text-amber-700 dark:text-amber-300">
            <Clock className="size-4" />
            <span>متوسط مدة الجلسة التفاعلية</span>
          </div>
          <div className="font-mono text-3xl font-black text-amber-700 dark:text-amber-300">
            {metrics.avgSessionDurationMin}{" "}
            <span className="text-sm font-bold">دقيقة</span>
          </div>
          <p className="text-[11px] text-muted-foreground">
            تفاعل عميق ومتعدد الأدوار مع أدوات المنصة
          </p>
        </div>
      </div>

      {/* ==================== 5. VISUAL CHARTS (RECHARTS) ==================== */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* BarChart: All 9 tools comparison */}
        <div className="lg:col-span-7 rounded-3xl border border-border bg-card p-5 sm:p-6 shadow-sm space-y-4">
          <div>
            <h3 className="font-display text-base sm:text-lg font-extrabold text-foreground">
              مقارنة استخدام أدوات وتطبيقات المنصة
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              تمثيل بياني مباشر لعدد مرات الاستخدام والتطبيق عبر جميع الوحدات التسع
            </p>
          </div>

          <div className="h-72 w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barChartData} margin={{ top: 10, right: 12, left: 0, bottom: 28 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.22)" />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 10, fill: "currentColor" }}
                  interval={0}
                  angle={-22}
                  textAnchor="end"
                />
                <YAxis tick={{ fontSize: 11, fill: "currentColor" }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid rgba(56,189,248,0.3)",
                    backgroundColor: "var(--popover)",
                    color: "var(--popover-foreground)",
                    fontSize: "12px",
                    direction: "rtl",
                  }}
                  formatter={(value: number | string) => [`${value} استخدام`, "العدد"]}
                />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                  {barChartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Donut PieChart: Distribution by Platform Pillars */}
        <div className="lg:col-span-5 rounded-3xl border border-border bg-card p-5 sm:p-6 shadow-sm space-y-4">
          <div>
            <h3 className="font-display text-base sm:text-lg font-extrabold text-foreground">
              توزيع التفاعل حسب محاور المنصة
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              حصة كل محور رئيسي من إجمالي {totalInteractions.toLocaleString("en-US")} تفاعل
            </p>
          </div>

          <div className="h-52 w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pillarDistribution}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={82}
                  paddingAngle={4}
                >
                  {pillarDistribution.map((item) => (
                    <Cell key={item.name} fill={item.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid rgba(56,189,248,0.3)",
                    backgroundColor: "var(--popover)",
                    color: "var(--popover-foreground)",
                    fontSize: "12px",
                    direction: "rtl",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2">
            {pillarDistribution.map((p) => {
              const pct = totalInteractions > 0 ? ((p.value / totalInteractions) * 100).toFixed(1) : "0";
              return (
                <div key={p.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="size-3 rounded-full shrink-0" style={{ backgroundColor: p.color }} />
                    <span className="font-semibold text-foreground">{p.name}</span>
                  </div>
                  <span className="font-mono font-extrabold text-muted-foreground">
                    {p.value} ({pct}%)
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ==================== 6. SESSIONS GROWTH CURVE + TOP COMPARISONS ==================== */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* AreaChart: Growth reaching 112 sessions & 87 comparisons */}
        <div className="lg:col-span-6 rounded-3xl border border-border bg-card p-5 sm:p-6 shadow-sm space-y-4">
          <div>
            <h3 className="font-display text-base sm:text-lg font-extrabold text-foreground">
              منحنى تصاعد تطبيق الجلسات ({metrics.appliedSessions}) والمقارنات ({metrics.compareToolUses})
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              تدرج النمو التراكمي للجلسات المطبّقة واستخدامات مختبر المقارنة اللحظية
            </p>
          </div>

          <div className="h-64 w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={growthSeries} margin={{ top: 10, right: 12, left: 0, bottom: 5 }}>
                <defs>
                  <linearGradient id="sessionsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="compareGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.32} />
                    <stop offset="95%" stopColor="#7C3AED" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.22)" />
                <XAxis dataKey="period" tick={{ fontSize: 11, fill: "currentColor" }} />
                <YAxis tick={{ fontSize: 11, fill: "currentColor" }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid rgba(56,189,248,0.3)",
                    backgroundColor: "var(--popover)",
                    color: "var(--popover-foreground)",
                    fontSize: "12px",
                    direction: "rtl",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="sessions"
                  name="تطبيق الجلسات"
                  stroke="#2563EB"
                  strokeWidth={2.5}
                  fill="url(#sessionsGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="comparisons"
                  name="تطبيق المقارنة"
                  stroke="#7C3AED"
                  strokeWidth={2.5}
                  fill="url(#compareGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Compared Major Pairs in Comparison Tool */}
        <div className="lg:col-span-6 rounded-3xl border border-border bg-card p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-base sm:text-lg font-extrabold text-foreground">
                أكثر التخصصات مقارنةً في تطبيق المقارنة اللحظية
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                تحليل توزيع الـ {metrics.compareToolUses} عملية مقارنة أجراها الطلبة
              </p>
            </div>
            <Link
              to="/compare"
              className="rounded-xl border border-brand/30 bg-brand/10 px-3 py-1.5 text-xs font-bold text-brand-ink hover:bg-brand/20 transition-colors shrink-0"
            >
              فتح المختبر ←
            </Link>
          </div>

          <div className="space-y-3">
            {TOP_COMPARED_MAJOR_PAIRS.map((item, idx) => (
              <div
                key={item.pair}
                className="rounded-2xl border border-border/80 bg-surface/70 p-3.5 space-y-2"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-foreground flex items-center gap-2">
                    <span className="inline-flex size-5 items-center justify-center rounded-md bg-violet-500/15 font-mono text-[11px] font-extrabold text-violet-600 dark:text-violet-400">
                      {idx + 1}
                    </span>
                    <span>{item.pair}</span>
                  </span>
                  <span className="font-mono font-extrabold text-violet-600 dark:text-violet-400 shrink-0">
                    {item.count} مقارنة ({item.share}%)
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-surface-2">
                  <div
                    className="h-full rounded-full bg-gradient-to-l from-violet-500 to-blue-500"
                    style={{ width: `${Math.min(100, item.share * 3.5)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ==================== 7. COMPLETE SUMMARY TABLE ==================== */}
      <div className="rounded-3xl border border-border bg-card p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-base sm:text-lg font-extrabold text-foreground">
              الجدول التفصيلي الشامل لنتائج المنصة
            </h3>
            <p className="text-xs text-muted-foreground">
              ملخص رقمي كامل جاهز للتقارير والعروض التقديمية والتقييم
            </p>
          </div>
          <span className="rounded-full bg-emerald-500/10 border border-emerald-500/25 px-3 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
            يتحدث تلقائياً مع استخدام أدوات المنصة ✓
          </span>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="w-full border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-surface-2 text-muted-foreground border-b border-border">
                <th className="px-4 py-3 text-right font-extrabold">#</th>
                <th className="px-4 py-3 text-right font-extrabold">المؤشر / الأداة</th>
                <th className="px-4 py-3 text-center font-extrabold">العدد المسجّل</th>
                <th className="px-4 py-3 text-center font-extrabold">الحصة النسبية</th>
                <th className="px-4 py-3 text-right font-extrabold">المسار المباشر</th>
              </tr>
            </thead>
            <tbody>
              {TOOL_RESULT_DEFINITIONS.map((def, i) => {
                const val = metrics[def.key];
                const share = totalInteractions > 0 ? ((val / totalInteractions) * 100).toFixed(1) : "0";
                return (
                  <tr
                    key={def.key}
                    className={`border-b border-border/70 ${
                      def.key === "appliedSessions"
                        ? "bg-brand/5 font-bold"
                        : i % 2 === 1
                          ? "bg-surface/40"
                          : "bg-card"
                    }`}
                  >
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{i + 1}</td>
                    <td className="px-4 py-3">
                      <div className="font-bold text-foreground">{def.title}</div>
                      <div className="text-[11px] text-muted-foreground">{def.description}</div>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span
                        className="inline-block rounded-lg px-3 py-1 font-mono text-sm font-black text-white"
                        style={{ backgroundColor: def.color }}
                      >
                        {val.toLocaleString("en-US")}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center font-mono font-bold text-foreground">
                      {share}%
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        to={def.routePath}
                        className="inline-flex items-center gap-1 font-mono text-xs font-bold text-brand-ink hover:underline"
                      >
                        <span>{def.routePath}</span>
                        <ExternalLink className="size-3" />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
