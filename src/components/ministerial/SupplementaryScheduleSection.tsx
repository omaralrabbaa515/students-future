import { useEffect, useMemo, useState } from "react";
import {
  Calendar,
  CalendarPlus,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Flame,
  Info,
  LayoutGrid,
  Printer,
  Search,
  Sparkles,
  Table2,
  Timer,
  Trash2,
  AlertTriangle,
  Coffee,
  BookOpen,
} from "lucide-react";
import {
  EXAM_QUICK_PRESETS,
  EXAM_TRACKS,
  OFFICIAL_CALENDAR_ROWS,
  OFFICIAL_EXAM_META,
  SUPPLEMENTARY_EXAMS_2026,
  type ExamItem,
  type ExamTrackId,
} from "@/data/ministerial-exams";

const STORAGE_KEY_EXAMS = "sf_selected_supp_exams_2026_v1";
const STORAGE_KEY_TRACK = "sf_selected_exam_track_2026_v1";

interface CountdownParts {
  status: "upcoming" | "ongoing" | "finished";
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
}

function getCountdown(isoStart: string, isoEnd: string, nowMs: number | null): CountdownParts {
  if (nowMs === null) {
    return { status: "upcoming", days: 0, hours: 0, minutes: 0, seconds: 0, totalMs: 0 };
  }
  const startMs = new Date(isoStart).getTime();
  const endMs = new Date(isoEnd).getTime();

  if (nowMs >= endMs) {
    return { status: "finished", days: 0, hours: 0, minutes: 0, seconds: 0, totalMs: 0 };
  }
  if (nowMs >= startMs && nowMs < endMs) {
    const rem = endMs - nowMs;
    const hours = Math.floor(rem / (1000 * 60 * 60));
    const minutes = Math.floor((rem % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((rem % (1000 * 60)) / 1000);
    return { status: "ongoing", days: 0, hours, minutes, seconds, totalMs: rem };
  }

  const diff = startMs - nowMs;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  return { status: "upcoming", days, hours, minutes, seconds, totalMs: diff };
}

function formatGapBetweenExams(prev: ExamItem, curr: ExamItem): { label: string; tone: "warn" | "good" | "info" } {
  const prevDate = new Date(`${prev.date}T00:00:00+03:00`).getTime();
  const currDate = new Date(`${curr.date}T00:00:00+03:00`).getTime();
  const diffDays = Math.round((currDate - prevDate) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return { label: "تنبيه: نفس اليوم (جلستان متتاليتان)", tone: "warn" };
  }
  if (diffDays === 1) {
    return { label: "اليوم التالي مباشرة (بدون استراحة)", tone: "warn" };
  }
  const restDays = diffDays - 1;
  if (restDays === 1) {
    return { label: "يوم واحد للمراجعة بين الامتحانين", tone: "info" };
  }
  if (restDays === 2) {
    return { label: "يومان للمراجعة بين الامتحانين", tone: "good" };
  }
  return { label: `${restDays} أيام للمراجعة بين الامتحانين`, tone: "good" };
}

function formatEndTimeAr(isoEnd: string): string {
  const match = isoEnd.match(/T(\d{2}):(\d{2})/);
  if (!match) return "";
  const h = Number(match[1]);
  const m = match[2];
  if (h === 12) return `12:${m} ظهراً`;
  if (h > 12) return `${h - 12}:${m} ظهراً/عصراً`;
  return `${h}:${m} صباحاً`;
}

function generateIcsContent(exams: ExamItem[]): string {
  const toUtcStamp = (iso: string) => {
    const d = new Date(iso);
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(
      d.getUTCHours()
    )}${pad(d.getUTCMinutes())}00Z`;
  };

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//StudentsFuture//TawjihiExams2026//AR",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:امتحاناتي التكميلية 2026 - منصة الطلاب والمستقبل",
  ];

  for (const exam of exams) {
    lines.push(
      "BEGIN:VEVENT",
      `UID:${exam.id}@students-future.com`,
      `DTSTAMP:${toUtcStamp(new Date().toISOString())}`,
      `DTSTART:${toUtcStamp(exam.isoStart)}`,
      `DTEND:${toUtcStamp(exam.isoEnd)}`,
      `SUMMARY:امتحان وزاري: ${exam.subject}`,
      `DESCRIPTION:برنامج الامتحان التكميلي 2026 - الجلسة ${exam.sessionLabel} (${exam.startTimeAr}) - المدة: ${exam.durationLabel} - منصة الطلاب والمستقبل`,
      "BEGIN:VALARM",
      "TRIGGER:-PT12H",
      "ACTION:DISPLAY",
      `DESCRIPTION:تذكير: لديك امتحان ${exam.subject} غداً الساعة ${exam.startTimeAr}`,
      "END:VALARM",
      "END:VEVENT"
    );
  }

  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}

export function SupplementaryScheduleSection() {
  const [activeTrack, setActiveTrack] = useState<ExamTrackId>("gen2008");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<"cards" | "official-table">("cards");
  const [showRestDays, setShowRestDays] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedNotice, setCopiedNotice] = useState(false);
  const [nowMs, setNowMs] = useState<number | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate persisted selections + start real-time Jordan clock tick
  useEffect(() => {
    try {
      const savedTrack = localStorage.getItem(STORAGE_KEY_TRACK) as ExamTrackId | null;
      if (savedTrack && ["gen2008", "gen2009", "btec"].includes(savedTrack)) {
        setActiveTrack(savedTrack);
      }
      const savedIds = localStorage.getItem(STORAGE_KEY_EXAMS);
      if (savedIds) {
        const parsed = JSON.parse(savedIds);
        if (Array.isArray(parsed)) {
          setSelectedIds(parsed.filter((id) => typeof id === "string"));
        }
      }
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
    setNowMs(Date.now());
    const interval = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  // Persist selections
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY_EXAMS, JSON.stringify(selectedIds));
      localStorage.setItem(STORAGE_KEY_TRACK, activeTrack);
    } catch {
      // ignore
    }
  }, [selectedIds, activeTrack, hydrated]);

  const toggleExam = (examId: string) => {
    setSelectedIds((prev) =>
      prev.includes(examId) ? prev.filter((id) => id !== examId) : [...prev, examId]
    );
  };

  const applyPreset = (track: ExamTrackId, examIds: string[]) => {
    setActiveTrack(track);
    setSelectedIds(examIds);
  };

  const clearSelection = () => {
    setSelectedIds([]);
  };

  const selectedExams = useMemo(() => {
    const idSet = new Set(selectedIds);
    return SUPPLEMENTARY_EXAMS_2026.filter((e) => idSet.has(e.id)).sort(
      (a, b) => new Date(a.isoStart).getTime() - new Date(b.isoStart).getTime()
    );
  }, [selectedIds]);

  // Determine featured countdown exam:
  // 1) Next ongoing or upcoming exam in student's selected list
  // 2) Fallback: first upcoming exam of the entire 2026 supplementary session
  const featuredExam: ExamItem = useMemo(() => {
    const fallbackExam = SUPPLEMENTARY_EXAMS_2026[0]!;
    if (selectedExams.length > 0) {
      if (nowMs === null) return selectedExams[0] ?? fallbackExam;
      const activeOrNext = selectedExams.find((e) => new Date(e.isoEnd).getTime() > nowMs);
      return activeOrNext ?? selectedExams[selectedExams.length - 1] ?? fallbackExam;
    }
    if (nowMs === null) return fallbackExam;
    return (
      SUPPLEMENTARY_EXAMS_2026.find((e) => new Date(e.isoEnd).getTime() > nowMs) ??
      fallbackExam
    );
  }, [selectedExams, nowMs]);

  const featuredCountdown = useMemo(
    () => getCountdown(featuredExam.isoStart, featuredExam.isoEnd, nowMs),
    [featuredExam, nowMs]
  );

  const trackExams = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SUPPLEMENTARY_EXAMS_2026.filter((e) => {
      if (e.track !== activeTrack) return false;
      if (!q) return true;
      return (
        e.subject.toLowerCase().includes(q) ||
        e.dayName.includes(q) ||
        e.displayDate.includes(q) ||
        e.level.includes(q)
      );
    });
  }, [activeTrack, searchQuery]);

  const trackPresets = useMemo(
    () => EXAM_QUICK_PRESETS.filter((p) => p.track === activeTrack),
    [activeTrack]
  );

  const totalStudySpanDays = useMemo(() => {
    const firstExam = selectedExams[0];
    const lastExam = selectedExams[selectedExams.length - 1];
    if (selectedExams.length < 2 || !firstExam || !lastExam) return 0;
    const first = new Date(`${firstExam.date}T00:00:00+03:00`).getTime();
    const last = new Date(`${lastExam.date}T00:00:00+03:00`).getTime();
    return Math.round((last - first) / (1000 * 60 * 60 * 24)) + 1;
  }, [selectedExams]);

  const handleCopySchedule = async () => {
    if (selectedExams.length === 0) return;
    const header = `📅 جدولي في الامتحان التكميلي 2026 — منصة الطلاب والمستقبل\n────────────────────\n`;
    const body = selectedExams
      .map(
        (e, i) =>
          `${i + 1}. ${e.subject}\n   📆 ${e.dayName} ${e.displayDate} | ⏰ الجلسة ${e.sessionLabel} (${e.startTimeAr}) | ⏳ ${e.durationLabel}`
      )
      .join("\n");
    const footer = `\n────────────────────\nبالتوفيق والنجاح الباهر! ✨`;
    try {
      await navigator.clipboard.writeText(header + body + footer);
      setCopiedNotice(true);
      window.setTimeout(() => setCopiedNotice(false), 2600);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleDownloadIcs = () => {
    if (selectedExams.length === 0) return;
    const ics = generateIcsContent(selectedExams);
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "my-tawjihi-exams-2026.ics";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePrintSchedule = () => {
    window.print();
  };

  const pad2 = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="space-y-8">
      {/* ==================== 1. HERO COUNTDOWN SPOTLIGHT ==================== */}
      <div className="relative overflow-hidden rounded-3xl border border-brand/30 bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 p-6 sm:p-8 text-white shadow-2xl">
        {/* Decorative ambient glow */}
        <div className="pointer-events-none absolute -top-24 -left-24 size-72 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 size-72 rounded-full bg-violet-600/25 blur-3xl" />

        <div className="relative z-10 grid gap-6 lg:grid-cols-12 lg:items-center">
          {/* Right info block */}
          <div className="lg:col-span-7 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/35 bg-sky-400/15 px-3 py-1 text-xs font-bold text-sky-200">
                <Timer className="size-3.5 animate-pulse" />
                {selectedExams.length > 0
                  ? featuredCountdown.status === "ongoing"
                    ? "يجري الامتحان الآن في القاعات!"
                    : featuredCountdown.status === "finished"
                      ? "انتهت جميع امتحاناتك المختارة"
                      : "المؤقت التنازلي لامتحانك القادم"
                  : "العدّ التنازلي لانطلاق الدورة التكميلية 2026"}
              </span>
              {selectedExams.length > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-200">
                  <CheckCircle2 className="size-3.5" />
                  اخترت {selectedExams.length} {selectedExams.length === 1 ? "مادة" : selectedExams.length === 2 ? "مادتين" : selectedExams.length <= 10 ? "مواد" : "مادة"}
                </span>
              )}
            </div>

            {selectedExams.length > 0 ? (
              <>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold leading-snug text-white">
                  {featuredExam.subject}
                </h2>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-200/90">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="size-4 text-sky-400" />
                    <strong>
                      {featuredExam.dayName} {featuredExam.displayDate}
                    </strong>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="size-4 text-violet-400" />
                    الجلسة {featuredExam.sessionLabel} ({featuredExam.startTimeAr})
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-semibold">
                    المدة: {featuredExam.durationLabel}
                  </span>
                </div>
              </>
            ) : (
              <>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold leading-snug text-white">
                  اختر موادك التكميلية ليعمل مؤقتك الشخصي فوراً
                </h2>
                <p className="text-xs sm:text-sm leading-7 text-slate-300 max-w-xl">
                  حدد مسارك (جيل 2008 أو 2009 أو BTEC) وانقر على المواد التي ستتقدم لها من الجدول
                  أدناه، ليُنشئ النظام لك جدولاً شخصياً مع مؤقت تنازلي حي لكل امتحان وحساب أيام
                  المراجعة بين المواد.
                </p>
              </>
            )}
          </div>

          {/* Left live digital countdown clock */}
          <div className="lg:col-span-5">
            {featuredCountdown.status === "finished" ? (
              <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/15 p-5 text-center backdrop-blur-md">
                <Sparkles className="mx-auto size-8 text-emerald-300 mb-2" />
                <p className="font-display text-lg font-extrabold text-white">
                  أتممت جدول امتحاناتك!
                </p>
                <p className="mt-1 text-xs text-emerald-200">
                  نسأل الله لك التوفيق والنجاح والتفوق في النتائج.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="grid grid-cols-4 gap-2 sm:gap-3" dir="ltr">
                  {[
                    { value: pad2(featuredCountdown.days), label: "يوم" },
                    { value: pad2(featuredCountdown.hours), label: "ساعة" },
                    { value: pad2(featuredCountdown.minutes), label: "دقيقة" },
                    { value: pad2(featuredCountdown.seconds), label: "ثانية" },
                  ].map((unit, idx) => (
                    <div
                      key={unit.label}
                      className={`rounded-2xl border p-3 sm:p-4 text-center backdrop-blur-md transition-transform ${
                        idx === 3
                          ? "border-sky-400/50 bg-sky-500/15 shadow-[0_0_24px_-6px_rgba(56,189,248,0.65)]"
                          : "border-white/15 bg-white/10"
                      }`}
                    >
                      <div className="font-mono text-2xl sm:text-4xl font-extrabold tracking-tight text-white tabular-nums">
                        {nowMs === null ? "--" : unit.value}
                      </div>
                      <div className="mt-1 text-[11px] sm:text-xs font-bold text-sky-200/90">
                        {unit.label}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-center text-[11px] text-slate-300/80">
                  {featuredCountdown.status === "ongoing"
                    ? "الوقت المتبقي على انتهاء الجلسة الحالية بتوقيت الأردن (UTC+3)"
                    : selectedExams.length > 0
                      ? `العدّ التنازلي لموعد دخول قاعة امتحان «${featuredExam.subject}» بتوقيت الأردن`
                      : "العدّ التنازلي لأول جلسة في الدورة التكميلية (الثلاثاء 2026/12/29 — 11:00 صباحاً)"}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ==================== 2. MY PERSONAL EXAM TIMELINE (IF ANY SELECTED) ==================== */}
      {selectedExams.length > 0 && (
        <div className="card-surface p-5 sm:p-7 border-2 border-brand/25 animate-in fade-in">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="inline-flex size-9 items-center justify-center rounded-xl bg-brand/15 text-brand">
                  <Flame className="size-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-extrabold text-foreground">
                    جدولك التكميلي الشخصي ({selectedExams.length}{" "}
                    {selectedExams.length === 1 ? "امتحان" : selectedExams.length === 2 ? "امتحانان" : "امتحانات"})
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    مرتبة زمنياً مع مؤقت حي لكل مادة وحساب أيام المراجعة بين الامتحانات
                    {totalStudySpanDays > 1 ? ` · تمتد امتحاناتك على مدار ${totalStudySpanDays} يوماً` : ""}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 print:hidden">
              <button
                type="button"
                onClick={handleCopySchedule}
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-3 py-2 text-xs font-bold text-foreground transition-colors hover:border-brand hover:text-brand-ink cursor-pointer"
              >
                {copiedNotice ? (
                  <>
                    <Check className="size-3.5 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">تم النسخ!</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5" />
                    <span>نسخ الجدول</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleDownloadIcs}
                className="inline-flex items-center gap-1.5 rounded-xl border border-brand/30 bg-brand/10 px-3 py-2 text-xs font-bold text-brand-ink transition-colors hover:bg-brand/20 cursor-pointer"
              >
                <CalendarPlus className="size-3.5" />
                <span>إضافة للتقويم (.ics)</span>
              </button>
              <button
                type="button"
                onClick={handlePrintSchedule}
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-3 py-2 text-xs font-bold text-foreground transition-colors hover:border-brand cursor-pointer"
              >
                <Printer className="size-3.5" />
                <span>طباعة</span>
              </button>
              <button
                type="button"
                onClick={clearSelection}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-bold text-rose-600 dark:text-rose-400 transition-colors hover:bg-rose-500/20 cursor-pointer"
              >
                <Trash2 className="size-3.5" />
                <span>مسح الكل</span>
              </button>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {selectedExams.map((exam, index) => {
              const cd = getCountdown(exam.isoStart, exam.isoEnd, nowMs);
              const isNext = featuredExam.id === exam.id && cd.status !== "finished";
              const prevExam = index > 0 ? selectedExams[index - 1] : undefined;
              const gap = prevExam ? formatGapBetweenExams(prevExam, exam) : null;

              return (
                <div
                  key={exam.id}
                  className={`relative rounded-2xl border p-4 transition-all flex flex-col justify-between ${
                    isNext
                      ? "border-brand bg-brand/5 shadow-md ring-2 ring-brand/20"
                      : "border-border bg-surface/80 hover:border-brand/40"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex size-6 items-center justify-center rounded-lg font-mono text-xs font-extrabold ${
                            isNext
                              ? "bg-brand text-brand-foreground"
                              : "bg-surface-2 text-muted-foreground"
                          }`}
                        >
                          {index + 1}
                        </span>
                        <span className="text-[11px] font-bold text-muted-foreground">
                          {exam.dayName} · {exam.displayDate}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleExam(exam.id)}
                        title="إزالة من جدولي"
                        className="rounded-lg p-1 text-muted-foreground hover:bg-rose-500/10 hover:text-rose-500 transition-colors cursor-pointer print:hidden"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>

                    <h4 className="font-display mt-2.5 text-base font-extrabold text-foreground">
                      {exam.subject}
                    </h4>

                    <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[11px]">
                      <span className="rounded-md bg-surface-2 px-2 py-0.5 font-semibold text-foreground">
                        الجلسة {exam.sessionLabel}: {exam.startTimeAr}
                      </span>
                      <span className="rounded-md bg-violet-500/10 text-violet-700 dark:text-violet-300 px-2 py-0.5 font-semibold">
                        {exam.durationLabel} (حتى {formatEndTimeAr(exam.isoEnd)})
                      </span>
                    </div>

                    {gap && (
                      <div
                        className={`mt-2.5 inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                          gap.tone === "warn"
                            ? "bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30"
                            : gap.tone === "good"
                              ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20"
                              : "bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/20"
                        }`}
                      >
                        {gap.tone === "warn" ? (
                          <AlertTriangle className="size-3 shrink-0" />
                        ) : (
                          <Coffee className="size-3 shrink-0" />
                        )}
                        <span>{gap.label}</span>
                      </div>
                    )}
                  </div>

                  {/* Mini live timer bar */}
                  <div className="mt-4 pt-3 border-t border-border/70 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground font-semibold">
                      {cd.status === "ongoing"
                        ? "يجري الآن:"
                        : cd.status === "finished"
                          ? "الحالة:"
                          : "المتبقي:"}
                    </span>
                    {cd.status === "finished" ? (
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">
                        انتهى الامتحان ✓
                      </span>
                    ) : cd.status === "ongoing" ? (
                      <span className="font-mono font-extrabold text-amber-600 dark:text-amber-400 animate-pulse">
                        متبقي {pad2(cd.hours)}:{pad2(cd.minutes)}:{pad2(cd.seconds)}
                      </span>
                    ) : (
                      <span className="font-mono font-extrabold text-brand-ink tabular-nums">
                        {nowMs === null
                          ? "..."
                          : `${cd.days}ي · ${pad2(cd.hours)}س · ${pad2(cd.minutes)}د · ${pad2(cd.seconds)}ث`}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== 3. INTERACTIVE TRACK & SUBJECT SELECTOR ==================== */}
      <div className="card-surface p-5 sm:p-7 space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="pill bg-brand/10 text-brand-ink border border-brand/20 mb-2">
              <BookOpen className="size-3.5" />
              {OFFICIAL_EXAM_META.title} · {OFFICIAL_EXAM_META.subtitle}
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-extrabold text-foreground">
              اختر مسارك وحدّد امتحاناتك التكميلية
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              انقر على أي مادة لإضافتها أو إزالتها من مؤقتك الشخصي، أو بدّل لعرض الجدول الوزاري الرسمي الكامل.
            </p>
          </div>

          {/* View Mode Toggle */}
          <div className="inline-flex self-start rounded-2xl border border-border bg-surface-2 p-1">
            <button
              type="button"
              onClick={() => setViewMode("cards")}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all cursor-pointer ${
                viewMode === "cards"
                  ? "bg-card text-foreground shadow-sm border border-border"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <LayoutGrid className="size-3.5" />
              <span>بطاقات تفاعلية</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("official-table")}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all cursor-pointer ${
                viewMode === "official-table"
                  ? "bg-card text-foreground shadow-sm border border-border"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Table2 className="size-3.5" />
              <span>الجدول الوزاري الكامل</span>
            </button>
          </div>
        </div>

        {/* Track selector tabs */}
        <div className="grid gap-3 sm:grid-cols-3">
          {EXAM_TRACKS.map((track) => {
            const isActive = activeTrack === track.id;
            const countSelectedInTrack = selectedExams.filter((e) => e.track === track.id).length;
            const totalInTrack = SUPPLEMENTARY_EXAMS_2026.filter((e) => e.track === track.id).length;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => setActiveTrack(track.id)}
                className={`relative rounded-2xl border p-4 text-right transition-all cursor-pointer ${
                  isActive
                    ? "border-brand bg-brand/8 shadow-md ring-2 ring-brand/20"
                    : "border-border bg-surface/60 hover:bg-surface hover:border-brand/40"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-lg bg-gradient-to-l ${track.accent} px-2.5 py-1 text-[11px] font-extrabold text-white shadow-xs`}
                  >
                    {track.shortLabel}
                  </span>
                  <span className="font-mono text-xs font-bold text-muted-foreground">
                    {countSelectedInTrack > 0 ? (
                      <span className="text-brand-ink">{countSelectedInTrack} محددة / {totalInTrack}</span>
                    ) : (
                      `${totalInTrack} مباحث`
                    )}
                  </span>
                </div>
                <p className="font-display mt-2.5 text-sm font-extrabold text-foreground">
                  {track.label}
                </p>
                <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
                  {track.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Quick presets + Search bar (in cards mode) */}
        {viewMode === "cards" && (
          <div className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between bg-surface-2/70 rounded-2xl p-3.5 border border-border/70">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-extrabold text-foreground inline-flex items-center gap-1">
                  <Sparkles className="size-3.5 text-brand" />
                  تحديد سريع:
                </span>
                {trackPresets.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applyPreset(preset.track, preset.examIds)}
                    className="rounded-full border border-border bg-card px-3 py-1 text-[11px] font-bold text-foreground transition-colors hover:border-brand hover:text-brand-ink cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              {activeTrack === "gen2008" && (
                <div className="relative min-w-[200px]">
                  <Search className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="ابحث باسم المادة أو اليوم…"
                    className="w-full rounded-xl border border-border bg-card pr-9 pl-3 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand/30"
                  />
                </div>
              )}
            </div>

            {/* Interactive Selectable Subject Cards */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {trackExams.map((exam) => {
                const isSelected = selectedIds.includes(exam.id);
                const cd = getCountdown(exam.isoStart, exam.isoEnd, nowMs);

                return (
                  <button
                    key={exam.id}
                    type="button"
                    onClick={() => toggleExam(exam.id)}
                    aria-pressed={isSelected}
                    className={`group relative rounded-2xl border p-4 text-right transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? "border-brand bg-brand/10 shadow-md ring-2 ring-brand/25 -translate-y-0.5"
                        : "border-border bg-card hover:border-brand/50 hover:shadow-sm"
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold border ${
                            exam.level.includes("11")
                              ? "bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/25"
                              : exam.level.includes("BTEC")
                                ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25"
                                : "bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/25"
                          }`}
                        >
                          {exam.level}
                        </span>

                        <span
                          className={`inline-flex size-6 items-center justify-center rounded-full border transition-all ${
                            isSelected
                              ? "border-brand bg-brand text-brand-foreground scale-105"
                              : "border-border bg-surface text-transparent group-hover:border-brand/50"
                          }`}
                        >
                          <Check className="size-3.5" />
                        </span>
                      </div>

                      <h4 className="font-display mt-3 text-base font-extrabold text-foreground">
                        {exam.subject}
                      </h4>

                      <div className="mt-2.5 space-y-1 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="size-3.5 text-brand shrink-0" />
                          <span className="font-semibold text-foreground">
                            {exam.dayName} {exam.displayDate}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="size-3.5 text-violet-500 shrink-0" />
                          <span>
                            الجلسة {exam.sessionLabel} ({exam.startTimeAr}) · المدة:{" "}
                            <strong className="text-foreground">{exam.durationLabel}</strong>
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3.5 pt-2.5 border-t border-border/70 flex items-center justify-between text-[11px]">
                      <span
                        className={`font-bold ${
                          isSelected ? "text-brand-ink" : "text-muted-foreground"
                        }`}
                      >
                        {isSelected ? "مضاف لجدولك ✓" : "اضغط لإضافته لجدولك +"}
                      </span>
                      <span className="font-mono font-bold text-muted-foreground">
                        {nowMs === null
                          ? ""
                          : cd.status === "finished"
                            ? "انتهى"
                            : cd.status === "ongoing"
                              ? "يجري الآن"
                              : `بعد ${cd.days} يوم`}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {trackExams.length === 0 && (
              <div className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                لا توجد مواد مطابقة لبحثك «{searchQuery}» ضمن هذا المسار.
              </div>
            )}
          </div>
        )}

        {/* ==================== 4. FULL OFFICIAL MINISTRY TABLE VIEW ==================== */}
        {viewMode === "official-table" && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-muted-foreground">
                انقر مباشرةً على أي مادة داخل الجدول الرسمي لتحديدها في مؤقتك الشخصي.
              </p>
              <label className="inline-flex items-center gap-2 text-xs font-bold text-foreground cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={showRestDays}
                  onChange={(e) => setShowRestDays(e.target.checked)}
                  className="size-4 accent-brand rounded cursor-pointer"
                />
                <span>إظهار أيام الاستراحة والعطل الرسمية</span>
              </label>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-border shadow-sm">
              <table className="w-full min-w-[820px] border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-gradient-to-l from-amber-500/20 via-orange-500/15 to-amber-500/20 text-foreground border-b border-border">
                    <th rowSpan={2} className="border-l border-border px-3 py-3 text-center font-extrabold">
                      اليوم
                    </th>
                    <th rowSpan={2} className="border-l border-border px-3 py-3 text-center font-extrabold">
                      التاريخ
                    </th>
                    <th rowSpan={2} className="border-l border-border px-3 py-3 text-center font-extrabold">
                      الجلسة
                    </th>
                    <th colSpan={2} className="border-l border-b border-border px-3 py-2.5 text-center font-extrabold text-blue-700 dark:text-blue-300">
                      المسار الأكاديمي / جيل 2008
                    </th>
                    <th colSpan={2} className="border-l border-b border-border px-3 py-2.5 text-center font-extrabold text-violet-700 dark:text-violet-300">
                      المسار الأكاديمي / جيل 2009
                    </th>
                    <th colSpan={2} className="border-b border-border px-3 py-2.5 text-center font-extrabold text-emerald-700 dark:text-emerald-300">
                      المسار المهني التقني / BTEC
                    </th>
                  </tr>
                  <tr className="bg-surface-2 text-[11px] font-bold text-muted-foreground border-b border-border">
                    <th className="border-l border-border px-3 py-2 text-center">المبحث</th>
                    <th className="border-l border-border px-2.5 py-2 text-center">مدة الامتحان</th>
                    <th className="border-l border-border px-3 py-2 text-center">المبحث</th>
                    <th className="border-l border-border px-2.5 py-2 text-center">مدة الامتحان</th>
                    <th className="border-l border-border px-3 py-2 text-center">المبحث</th>
                    <th className="px-2.5 py-2 text-center">مدة الامتحان</th>
                  </tr>
                </thead>
                <tbody>
                  {OFFICIAL_CALENDAR_ROWS.filter((row) => showRestDays || !row.isRestDay).map(
                    (row) => {
                      if (row.isRestDay) {
                        return (
                          <tr
                            key={row.date}
                            className="bg-slate-200/50 dark:bg-slate-800/45 border-b border-border text-muted-foreground"
                          >
                            <td className="border-l border-border px-3 py-2 text-center font-bold">
                              {row.dayName}
                            </td>
                            <td className="border-l border-border px-3 py-2 text-center font-mono text-xs">
                              {row.displayDate}
                            </td>
                            <td colSpan={7} className="px-3 py-2 text-center text-xs italic">
                              لا توجد امتحانات — يوم استراحة ومراجعة
                            </td>
                          </tr>
                        );
                      }

                      return row.sessions.map((sess, sIdx) => {
                        const renderExamCell = (exam?: ExamItem) => {
                          if (!exam) {
                            return (
                              <>
                                <td className="border-l border-border px-3 py-2.5 text-center text-muted-foreground/40">
                                  ———
                                </td>
                                <td className="border-l border-border px-2.5 py-2.5 text-center text-muted-foreground/40">
                                  ———
                                </td>
                              </>
                            );
                          }
                          const isSelected = selectedIds.includes(exam.id);
                          return (
                            <>
                              <td
                                onClick={() => toggleExam(exam.id)}
                                className={`border-l border-border px-3 py-2.5 text-center font-bold cursor-pointer transition-colors ${
                                  isSelected
                                    ? "bg-brand/15 text-brand-ink"
                                    : "hover:bg-brand/5 text-foreground"
                                }`}
                              >
                                <span className="inline-flex items-center justify-center gap-1.5">
                                  {isSelected && <CheckCircle2 className="size-3.5 text-brand shrink-0" />}
                                  <span>{exam.subject}</span>
                                </span>
                              </td>
                              <td
                                onClick={() => toggleExam(exam.id)}
                                className={`border-l border-border px-2.5 py-2.5 text-center text-xs cursor-pointer transition-colors ${
                                  isSelected
                                    ? "bg-brand/15 text-brand-ink font-bold"
                                    : "text-muted-foreground hover:bg-brand/5"
                                }`}
                              >
                                {exam.durationLabel}
                              </td>
                            </>
                          );
                        };

                        return (
                          <tr
                            key={`${row.date}-${sess.session}`}
                            className={`border-b border-border ${
                              sess.session === 2
                                ? "bg-surface-2/50"
                                : "bg-card"
                            }`}
                          >
                            {sIdx === 0 && (
                              <>
                                <td
                                  rowSpan={row.sessions.length}
                                  className="border-l border-border px-3 py-2.5 text-center font-extrabold text-foreground bg-surface/60"
                                >
                                  {row.dayName}
                                </td>
                                <td
                                  rowSpan={row.sessions.length}
                                  className="border-l border-border px-3 py-2.5 text-center font-mono text-xs font-bold text-foreground bg-surface/60"
                                >
                                  {row.displayDate}
                                </td>
                              </>
                            )}
                            <td className="border-l border-border px-2.5 py-2.5 text-center">
                              <span
                                className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-bold ${
                                  sess.session === 1
                                    ? "bg-sky-500/15 text-sky-700 dark:text-sky-300"
                                    : "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                                }`}
                              >
                                {sess.sessionLabel}
                              </span>
                            </td>
                            {renderExamCell(sess.gen2008)}
                            {renderExamCell(sess.gen2009)}
                            {renderExamCell(sess.btec)}
                          </tr>
                        );
                      });
                    }
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Official Ministry Notes */}
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 sm:p-5 space-y-2 text-xs sm:text-sm">
          <div className="flex items-center gap-2 font-extrabold text-amber-800 dark:text-amber-300">
            <Info className="size-4 shrink-0" />
            <span>تعليمات ومواعيد الجلسات الرسمية المعتمدة:</span>
          </div>
          <ul className="space-y-1.5 text-foreground/90 pr-5 list-disc leading-7">
            <li>
              <strong>{OFFICIAL_EXAM_META.firstSessionNote}</strong>{" "}
              <strong>{OFFICIAL_EXAM_META.secondSessionNote}</strong>
            </li>
            <li>{OFFICIAL_EXAM_META.curriculumNote}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
