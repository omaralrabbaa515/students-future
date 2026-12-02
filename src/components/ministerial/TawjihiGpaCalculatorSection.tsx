import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  Bot,
  Building2,
  Calculator,
  CheckCircle2,
  Compass,
  Filter,
  GraduationCap,
  Info,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Target,
  Trash2,
  TrendingUp,
} from "lucide-react";
import {
  BTEC_GRADE_VALUES,
  DEFAULT_BTEC_Y1_UNITS,
  DEFAULT_BTEC_Y2_UNITS,
  TAWJIHI_FIELDS_BY_SYSTEM,
  YEAR1_COMMON_SUBJECTS,
  calculateBtecYearAverage,
  evaluateMajorsForStudent,
  type AdmissionChanceTier,
  type BtecGrade,
  type BtecUnit,
  type CalculatorSystemId,
  type CanonicalJordanField,
} from "@/data/ministerial-exams";

const ALL_ELECTIVE_SUBJECTS = [
  "الرياضيات",
  "الفيزياء",
  "الكيمياء",
  "العلوم الحياتية",
  "علوم الأرض والبيئة",
  "اللغة الإنجليزية (متقدم)",
  "رياضيات الأعمال",
  "الثقافة المالية",
  "اللغة العربية (تخصص)",
  "التربية الإسلامية (تخصص)",
  "التاريخ",
  "الجغرافيا",
  "الفلسفة",
  "علوم النفس والإجتماع",
];

function clamp(val: number, min: number, max: number): number {
  if (Number.isNaN(val)) return min;
  return Math.min(max, Math.max(min, val));
}

function getGradeRating(gpa: number, hasFailingSubject: boolean): {
  label: string;
  toneClass: string;
  desc: string;
} {
  if (hasFailingSubject) {
    return {
      label: "يحتاج استكمال نجاح (دون 40% في مبحث)",
      toneClass: "bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30",
      desc: "وفق تعليمات وزارة التربية والتعليم، يُشترط تحقيق 40% على الأقل في كل مبحث وزاري للنجاح.",
    };
  }
  if (gpa >= 90) {
    return {
      label: "امتياز وتفوق عالٍ",
      toneClass: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
      desc: "يفتح لك أبواب التنافس القوي في أرقى الكليات والجامعات الأردنية الحكومية.",
    };
  }
  if (gpa >= 80) {
    return {
      label: "جيد جداً — تنافس قوي",
      toneClass: "bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30",
      desc: "يؤهلك للقبول التنافسي والموازي في طيف واسع من التخصصات المطلوبة بسوق العمل.",
    };
  }
  if (gpa >= 70) {
    return {
      label: "جيد — خيارات متنوعة",
      toneClass: "bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30",
      desc: "يفتح لك تخصصات جامعية متعددة بالتنافس في جامعات الأقاليم والموازي والجامعات الخاصة.",
    };
  }
  if (gpa >= 60) {
    return {
      label: "مقبول — مؤهل للجامعات",
      toneClass: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
      desc: "يؤهلك للقبول في الجامعات الخاصة (من 60%) أو الرسمية (من 65%) والكليات التقنية والدبلوم.",
    };
  }
  if (gpa >= 50) {
    return {
      label: "ناجح — مسار الدبلوم المتوسط والتجسير",
      toneClass: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
      desc: "يمكنك الالتحاق بكليات المجتمع والدبلوم المتوسط ثم التجسير للبكالوريوس، أو رفع المعدل بالتكميلي.",
    };
  }
  return {
    label: "دون الحد الأدنى للقبول الجامعي",
    toneClass: "bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30",
    desc: "ننصح بالاستفادة من الامتحان التكميلي لرفع العلامات واستيفاء متطلبات النجاح والقبول.",
  };
}

function getTierBadge(tier: AdmissionChanceTier, gap: number) {
  switch (tier) {
    case "competitive":
      return {
        label: "قبول تنافسي متاح ✓",
        className: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
      };
    case "parallel_or_regional":
      return {
        label: "متاح موازي / جامعات أقاليم",
        className: "bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30",
      };
    case "private_only":
      return {
        label: "متاح جامعات خاصة (حد أدنى)",
        className: "bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30",
      };
    case "close_reach":
      return {
        label: `قريب جداً (ينقصك ${gap.toFixed(1)}% للتنافس)`,
        className: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
      };
  }
}

export function TawjihiGpaCalculatorSection() {
  // 1. System & Field Selection
  const [system, setSystem] = useState<CalculatorSystemId>("gen2008");
  const [fieldId, setFieldId] = useState<CanonicalJordanField>("stem");

  // 2. Year 1 marks (Common 4 subjects - 30% / 300 marks)
  const [year1Marks, setYear1Marks] = useState<Record<"arabic" | "english" | "islamic" | "jordanHistory", number>>({
    arabic: 88,
    english: 86,
    islamic: 54,
    jordanHistory: 36,
  });

  // 3. Year 2 marks (Academic 4 specialized subjects - 70% / 700 marks)
  // Stored internally as official marks out of 175 for zero rounding drift!
  const [y2InputMode, setY2InputMode] = useState<"percent100" | "raw175">("percent100");
  const [year2Subjects, setYear2Subjects] = useState<string[]>([
    "الرياضيات",
    "الفيزياء",
    "اللغة الإنجليزية (متقدم)",
    "الكيمياء",
  ]);
  const [year2Marks175, setYear2Marks175] = useState<[number, number, number, number]>([
    154, 150.5, 157.5, 154,
  ]); // corresponds to 88%, 86%, 90%, 88%

  // 4. BTEC Year 1 (35%) & Year 2 (35%) state
  const [btecMode, setBtecMode] = useState<"direct" | "units">("direct");
  const [btecY1Direct, setBtecY1Direct] = useState<number>(88);
  const [btecY2Direct, setBtecY2Direct] = useState<number>(90);
  const [btecY1Units, setBtecY1Units] = useState<BtecUnit[]>(DEFAULT_BTEC_Y1_UNITS);
  const [btecY2Units, setBtecY2Units] = useState<BtecUnit[]>(DEFAULT_BTEC_Y2_UNITS);

  // 5. Year 2 Target GPA Planner
  const [targetFinalGpa, setTargetFinalGpa] = useState<number>(90);

  // 6. Major Matcher Filters
  const [tierFilter, setTierFilter] = useState<"all" | AdmissionChanceTier>("all");
  const [marketFilter, setMarketFilter] = useState<"الكل" | "مطلوب" | "مشبع" | "راكد">("الكل");
  const [facultyFilter, setFacultyFilter] = useState<string>("الكل");
  const [majorSearch, setMajorSearch] = useState<string>("");
  const [visibleCount, setVisibleCount] = useState<number>(12);

  const availableFields = TAWJIHI_FIELDS_BY_SYSTEM[system];
  const currentField = useMemo(
    () => availableFields.find((f) => f.id === fieldId) ?? availableFields[0]!,
    [availableFields, fieldId]
  );

  const handleSystemChange = (nextSys: CalculatorSystemId) => {
    setSystem(nextSys);
    const firstField = TAWJIHI_FIELDS_BY_SYSTEM[nextSys][0]!;
    setFieldId(firstField.id);
    if (nextSys !== "btec" && firstField.defaultYear2Subjects.length === 4) {
      setYear2Subjects([...firstField.defaultYear2Subjects]);
    }
    setFacultyFilter("الكل");
    setVisibleCount(12);
  };

  const handleFieldChange = (nextFieldId: CanonicalJordanField) => {
    setFieldId(nextFieldId);
    const spec = availableFields.find((f) => f.id === nextFieldId);
    if (spec && system !== "btec" && spec.defaultYear2Subjects.length === 4) {
      setYear2Subjects([...spec.defaultYear2Subjects]);
    }
    setFacultyFilter("الكل");
    setVisibleCount(12);
  };

  const resetDefaults = () => {
    setYear1Marks({ arabic: 88, english: 86, islamic: 54, jordanHistory: 36 });
    setYear2Marks175([154, 150.5, 157.5, 154]);
    setBtecY1Direct(88);
    setBtecY2Direct(90);
    setBtecY1Units(DEFAULT_BTEC_Y1_UNITS);
    setBtecY2Units(DEFAULT_BTEC_Y2_UNITS);
    setTargetFinalGpa(90);
  };

  // ==================== EXACT OFFICIAL CALCULATIONS ====================
  const year1TotalOutOf300 =
    year1Marks.arabic + year1Marks.english + year1Marks.islamic + year1Marks.jordanHistory;
  const year1PercentOf100 = (year1TotalOutOf300 / 300) * 100;
  const year1Contribution = year1TotalOutOf300 / 10; // exact weight out of 30%

  const year1HasFail = YEAR1_COMMON_SUBJECTS.some((s) => year1Marks[s.id] < s.passMark);

  // Academic Year 2 (70% / 700 marks)
  const academicYear2Total700 =
    year2Marks175[0] + year2Marks175[1] + year2Marks175[2] + year2Marks175[3];
  const academicYear2Percent100 = (academicYear2Total700 / 700) * 100;
  const academicYear2Contribution = academicYear2Total700 / 10; // exact weight out of 70%
  const academicYear2HasFail = year2Marks175.some((m) => m < 70); // 40% of 175 = 70

  // BTEC Year 1 (35%) + Year 2 (35%)
  const btecY1Avg = btecMode === "direct" ? btecY1Direct : calculateBtecYearAverage(btecY1Units);
  const btecY2Avg = btecMode === "direct" ? btecY2Direct : calculateBtecYearAverage(btecY2Units);
  const btecY1Contribution = btecY1Avg * 0.35;
  const btecY2Contribution = btecY2Avg * 0.35;
  const btecHasFail =
    btecMode === "units"
      ? btecY1Units.some((u) => u.grade === "U") || btecY2Units.some((u) => u.grade === "U")
      : btecY1Direct < 60 || btecY2Direct < 60;

  const finalGpa =
    system === "btec"
      ? Number((year1Contribution + btecY1Contribution + btecY2Contribution).toFixed(2))
      : Number((year1Contribution + academicYear2Contribution).toFixed(2));

  const totalOutOf1000 = Math.round(finalGpa * 10);
  const hasAnyFailingSubject =
    year1HasFail || (system === "btec" ? btecHasFail : academicYear2HasFail);

  const rating = getGradeRating(finalGpa, hasAnyFailingSubject);

  // Smart Target Year-2 Planner (for Academic 30% + 70%)
  const targetPlanner = useMemo(() => {
    const neededFromY2 = targetFinalGpa - year1Contribution; // out of 70
    const requiredY2Percent = (neededFromY2 / 70) * 100;
    const requiredY2Total700 = neededFromY2 * 10;
    const requiredPerSubject175 = requiredY2Total700 / 4;
    const achievable = requiredY2Percent <= 100 && requiredY2Percent >= 0;
    const extraY1Needed =
      requiredY2Percent > 100 ? Number(((requiredY2Percent - 100) * 0.7 * 10).toFixed(1)) : 0;

    return {
      neededFromY2,
      requiredY2Percent: Math.max(0, requiredY2Percent),
      requiredY2Total700: Math.max(0, requiredY2Total700),
      requiredPerSubject175: Math.max(0, requiredPerSubject175),
      achievable,
      extraY1Needed,
    };
  }, [targetFinalGpa, year1Contribution]);

  // ==================== PLATFORM MAJORS MATCHING ENGINE ====================
  const allMatchedMajors = useMemo(
    () => evaluateMajorsForStudent(finalGpa, currentField.id, system === "btec" ? undefined : year2Subjects),
    [finalGpa, currentField.id, system, year2Subjects]
  );

  const tierStats = useMemo(() => {
    let competitive = 0;
    let parallel = 0;
    let priv = 0;
    let close = 0;
    let demandedAvailable = 0;
    for (const m of allMatchedMajors) {
      if (m.tier === "competitive") competitive++;
      else if (m.tier === "parallel_or_regional") parallel++;
      else if (m.tier === "private_only") priv++;
      else if (m.tier === "close_reach") close++;
      if (m.tier !== "close_reach" && m.major.classification === "مطلوب") {
        demandedAvailable++;
      }
    }
    return { competitive, parallel, priv, close, demandedAvailable };
  }, [allMatchedMajors]);

  const matchedFaculties = useMemo(() => {
    const set = new Set<string>();
    for (const item of allMatchedMajors) set.add(item.major.field);
    return Array.from(set);
  }, [allMatchedMajors]);

  const filteredMatches = useMemo(() => {
    const q = majorSearch.trim().toLowerCase();
    return allMatchedMajors.filter((item) => {
      if (tierFilter !== "all" && item.tier !== tierFilter) return false;
      if (marketFilter !== "الكل" && item.major.classification !== marketFilter) return false;
      if (facultyFilter !== "الكل" && item.major.field !== facultyFilter) return false;
      if (q) {
        const hay = `${item.major.name} ${item.major.field} ${item.major.publicUniversities.join(" ")} ${item.major.privateUniversities.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [allMatchedMajors, tierFilter, marketFilter, facultyFilter, majorSearch]);

  // Helper to update Year 2 subject mark
  const updateY2Mark = (index: number, rawInput: number) => {
    setYear2Marks175((prev) => {
      const next: [number, number, number, number] = [...prev];
      if (y2InputMode === "percent100") {
        const pct = clamp(rawInput, 0, 100);
        next[index] = Number(((pct / 100) * 175).toFixed(2));
      } else {
        next[index] = clamp(rawInput, 0, 175);
      }
      return next;
    });
  };

  // BTEC unit helpers
  const updateBtecUnit = (
    year: 1 | 2,
    id: string,
    patch: Partial<Pick<BtecUnit, "name" | "credits" | "grade">>
  ) => {
    const setter = year === 1 ? setBtecY1Units : setBtecY2Units;
    setter((prev) => prev.map((u) => (u.id === id ? { ...u, ...patch } : u)));
  };

  const addBtecUnit = (year: 1 | 2) => {
    const setter = year === 1 ? setBtecY1Units : setBtecY2Units;
    setter((prev) => [
      ...prev,
      {
        id: `y${year}-u-${Date.now()}`,
        name: `وحدة مهنية ${prev.length + 1}`,
        credits: 60,
        grade: "M",
      },
    ]);
  };

  const removeBtecUnit = (year: 1 | 2, id: string) => {
    const setter = year === 1 ? setBtecY1Units : setBtecY2Units;
    setter((prev) => (prev.length > 1 ? prev.filter((u) => u.id !== id) : prev));
  };

  return (
    <div className="space-y-8">
      {/* ==================== 1. SYSTEM & FIELD SELECTION ==================== */}
      <div className="card-surface p-5 sm:p-7 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="pill bg-violet-500/15 text-violet-700 dark:text-violet-300 border border-violet-500/25 mb-2">
              <Calculator className="size-3.5" />
              النظام التراكمي الأردني المعتمد (سنتان)
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-foreground">
              حاسبة معدل التوجيهي الأردني ومكتشف التخصصات الجامعية
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              مبنية بدقة على تعليمات وزارة التربية والتعليم الأردنية (السنة الأولى 30% + السنة الثانية 70%، ومسار BTEC 30%/35%/35%) ومربوطة بـ 121 تخصصاً في المنصة.
            </p>
          </div>
          <button
            type="button"
            onClick={resetDefaults}
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-3.5 py-2 text-xs font-bold text-muted-foreground hover:text-foreground hover:border-brand transition-colors cursor-pointer"
          >
            <RotateCcw className="size-3.5" />
            <span>إعادة القيم الافتراضية</span>
          </button>
        </div>

        {/* System Switcher */}
        <div className="grid gap-3 md:grid-cols-3">
          {[
            {
              id: "gen2008" as const,
              title: "المسار الأكاديمي — جيل 2008",
              badge: "نظام الحقول الستة",
              formula: "30% سنة أولى (300) + 70% سنة ثانية (700)",
            },
            {
              id: "gen2009" as const,
              title: "المسار الأكاديمي — جيل 2009+",
              badge: "نظام الحقول الأربعة المحدث",
              formula: "30% سنة أولى (300) + 70% سنة ثانية (700)",
            },
            {
              id: "btec" as const,
              title: "المسار المهني التقني — BTEC",
              badge: "التعليم المهني والتقني",
              formula: "30% مشتركة + 35% سنة أولى + 35% سنة ثانية",
            },
          ].map((item) => {
            const active = system === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSystemChange(item.id)}
                className={`rounded-2xl border p-4 text-right transition-all cursor-pointer ${
                  active
                    ? "border-brand bg-brand/10 shadow-md ring-2 ring-brand/20"
                    : "border-border bg-surface/60 hover:bg-surface hover:border-brand/40"
                }`}
              >
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                    active
                      ? "bg-brand text-brand-foreground"
                      : "bg-surface-2 text-muted-foreground"
                  }`}
                >
                  {item.badge}
                </span>
                <p className="font-display mt-2 text-sm font-extrabold text-foreground">
                  {item.title}
                </p>
                <p className="mt-1 text-[11px] font-semibold text-muted-foreground">
                  {item.formula}
                </p>
              </button>
            );
          })}
        </div>

        {/* Academic Field / BTEC Specialty Selector */}
        <div className="space-y-3 pt-2 border-t border-border/70">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="text-xs sm:text-sm font-extrabold text-foreground flex items-center gap-1.5">
              <Compass className="size-4 text-brand" />
              <span>
                {system === "btec"
                  ? "اختر تخصصك المهني التقني (BTEC):"
                  : system === "gen2008"
                    ? "اختر حقلك الأكاديمي من الحقول الستة (جيل 2008):"
                    : "اختر حقلك الأكاديمي من الحقول الأربعة (جيل 2009 وما بعده):"}
              </span>
            </label>
            <span className="text-[11px] text-muted-foreground">
              يُحدد الحقل تلقائياً التخصصات الجامعية المؤهل لها في القبول الموحد
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {availableFields.map((f) => {
              const active = currentField.id === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => handleFieldChange(f.id)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? "border-brand bg-brand text-brand-foreground shadow-sm"
                      : "border-border bg-surface text-foreground hover:border-brand/50"
                  }`}
                >
                  {f.name}
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-brand/20 bg-brand/5 px-4 py-3 text-xs leading-6 text-foreground flex items-start gap-2">
            <Info className="size-4 text-brand shrink-0 mt-0.5" />
            <div>
              <strong className="text-brand-ink">الكليات التي يفتحها {currentField.name}: </strong>
              <span className="text-muted-foreground">{currentField.opensSummary}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ==================== 2. GRADE INPUTS (YEAR 1 & YEAR 2) + LIVE RESULT ==================== */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Right column (7 cols): Year 1 + Year 2 Inputs */}
        <div className="lg:col-span-7 space-y-6">
          {/* PANEL A: YEAR 1 (30% / 300 MARKS) */}
          <div className="card-surface p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
              <div>
                <span className="text-[11px] font-extrabold text-sky-600 dark:text-sky-400">
                  المرحلة الأولى · الوزن الرسمي 30% (من 300 علامة)
                </span>
                <h3 className="font-display text-lg font-extrabold text-foreground">
                  {system === "btec"
                    ? "المباحث الثقافية المشتركة الأربع (وزارية — 30%)"
                    : "علامات السنة الأولى — الصف الحادي عشر (30%)"}
                </h3>
              </div>
              <div className="rounded-xl bg-sky-500/10 border border-sky-500/25 px-3 py-1.5 text-left">
                <span className="block text-[10px] font-bold text-sky-700 dark:text-sky-300">
                  مساهمة السنة الأولى
                </span>
                <span className="font-mono text-base font-extrabold text-sky-700 dark:text-sky-300">
                  {year1Contribution.toFixed(2)}%{" "}
                  <span className="text-[11px] opacity-75">/ 30%</span>
                </span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {YEAR1_COMMON_SUBJECTS.map((subj) => {
                const val = year1Marks[subj.id];
                const isFail = val < subj.passMark;
                const contrib = val / 10;

                return (
                  <div
                    key={subj.id}
                    className={`rounded-2xl border p-3.5 transition-colors ${
                      isFail
                        ? "border-rose-500/40 bg-rose-500/5"
                        : "border-border bg-surface/70"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div>
                        <span className="text-xs font-extrabold text-foreground block">
                          {subj.name}
                        </span>
                        <span className="text-[10px] text-muted-foreground">
                          الوزن {subj.weightPercent}% · النجاح الصغرى {subj.passMark}/{subj.maxMark}
                        </span>
                      </div>
                      <div className="flex items-center gap-1" dir="ltr">
                        <input
                          type="number"
                          min={0}
                          max={subj.maxMark}
                          step={0.5}
                          aria-label={`علامة ${subj.name}`}
                          value={val}
                          onChange={(e) => {
                            const num = clamp(parseFloat(e.target.value), 0, subj.maxMark);
                            setYear1Marks((prev) => ({ ...prev, [subj.id]: num }));
                          }}
                          className="w-16 rounded-lg border border-border bg-card px-2 py-1 text-center font-mono text-sm font-extrabold text-foreground focus:outline-none focus:ring-2 focus:ring-brand/40"
                        />
                        <span className="text-[11px] font-mono text-muted-foreground">
                          /{subj.maxMark}
                        </span>
                      </div>
                    </div>

                    <input
                      type="range"
                      min={0}
                      max={subj.maxMark}
                      step={0.5}
                      value={val}
                      onChange={(e) =>
                        setYear1Marks((prev) => ({
                          ...prev,
                          [subj.id]: parseFloat(e.target.value),
                        }))
                      }
                      className="w-full accent-sky-500 cursor-pointer"
                    />

                    <div className="mt-1.5 flex items-center justify-between text-[11px]">
                      {isFail ? (
                        <span className="inline-flex items-center gap-1 font-bold text-rose-600 dark:text-rose-400">
                          <AlertTriangle className="size-3" />
                          دون النجاح الصغرى ({subj.passMark})
                        </span>
                      ) : (
                        <span className="text-muted-foreground">
                          النسبة: <strong className="font-mono text-foreground">{((val / subj.maxMark) * 100).toFixed(0)}%</strong>
                        </span>
                      )}
                      <span className="font-mono font-bold text-sky-600 dark:text-sky-400">
                        +{contrib.toFixed(2)}% للمعدل
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-surface-2/80 px-4 py-2.5 text-xs">
              <span className="text-muted-foreground font-semibold">
                مجموع علامات السنة الأولى:{" "}
                <strong className="font-mono text-foreground">
                  {year1TotalOutOf300.toFixed(1)} / 300
                </strong>
              </span>
              <span className="text-muted-foreground font-semibold">
                معدل السنة الأولى منفردة:{" "}
                <strong className="font-mono text-sky-600 dark:text-sky-400">
                  {year1PercentOf100.toFixed(2)}%
                </strong>
              </span>
            </div>
          </div>

          {/* PANEL B: YEAR 2 (ACADEMIC 70% OR BTEC 35% + 35%) */}
          {system !== "btec" ? (
            <div className="card-surface p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
                <div>
                  <span className="text-[11px] font-extrabold text-violet-600 dark:text-violet-400">
                    المرحلة الثانية · الوزن الرسمي 70% (4 مباحث × 175 = 700 علامة)
                  </span>
                  <h3 className="font-display text-lg font-extrabold text-foreground">
                    علامات السنة الثانية — الصف الثاني عشر ({currentField.shortName})
                  </h3>
                </div>
                <div className="rounded-xl bg-violet-500/10 border border-violet-500/25 px-3 py-1.5 text-left">
                  <span className="block text-[10px] font-bold text-violet-700 dark:text-violet-300">
                    مساهمة السنة الثانية
                  </span>
                  <span className="font-mono text-base font-extrabold text-violet-700 dark:text-violet-300">
                    {academicYear2Contribution.toFixed(2)}%{" "}
                    <span className="text-[11px] opacity-75">/ 70%</span>
                  </span>
                </div>
              </div>

              {/* Scale mode toggle: Out of 100% vs Out of 175 */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-surface-2/70 p-2.5 border border-border/70">
                <span className="text-xs font-bold text-foreground px-1">طريقة إدخال علامة كل مبحث:</span>
                <div className="inline-flex rounded-xl bg-card p-0.5 border border-border">
                  <button
                    type="button"
                    onClick={() => setY2InputMode("percent100")}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      y2InputMode === "percent100"
                        ? "bg-violet-600 text-white shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    من 100% (مئوية)
                  </button>
                  <button
                    type="button"
                    onClick={() => setY2InputMode("raw175")}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      y2InputMode === "raw175"
                        ? "bg-violet-600 text-white shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    من 175 (النهاية الرسمية)
                  </button>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {year2Subjects.map((subjectName, idx) => {
                  const isMandatory = idx < currentField.mandatorySubjects.length;
                  const mark175 = year2Marks175[idx] ?? 0;
                  const mark100 = Number(((mark175 / 175) * 100).toFixed(1));
                  const displayVal = y2InputMode === "percent100" ? mark100 : Number(mark175.toFixed(1));
                  const maxForMode = y2InputMode === "percent100" ? 100 : 175;
                  const isFail = mark175 < 70; // 40% of 175
                  const contrib = mark175 / 10; // out of 17.5%

                  return (
                    <div
                      key={idx}
                      className={`rounded-2xl border p-3.5 transition-colors ${
                        isFail
                          ? "border-rose-500/40 bg-rose-500/5"
                          : "border-border bg-surface/70"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="min-w-0 flex-1">
                          <span
                            className={`inline-block rounded-md px-1.5 py-0.5 text-[10px] font-bold mb-1 ${
                              isMandatory
                                ? "bg-violet-500/15 text-violet-700 dark:text-violet-300"
                                : "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                            }`}
                          >
                            {isMandatory ? `مبحث إجباري ${idx + 1} · 17.5%` : `مبحث اختياري ${idx + 1} · 17.5%`}
                          </span>

                          {isMandatory ? (
                            <span className="block text-xs font-extrabold text-foreground truncate">
                              {subjectName}
                            </span>
                          ) : (
                            <select
                              aria-label={`اختر المبحث الاختياري ${idx + 1}`}
                              value={subjectName}
                              onChange={(e) => {
                                const next = [...year2Subjects];
                                next[idx] = e.target.value;
                                setYear2Subjects(next);
                              }}
                              className="w-full rounded-lg border border-border bg-card px-2 py-1 text-xs font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-brand/30"
                            >
                              {Array.from(
                                new Set([
                                  ...currentField.electivePool,
                                  ...ALL_ELECTIVE_SUBJECTS,
                                ])
                              ).map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          )}
                        </div>

                        <div className="flex items-center gap-1 shrink-0 pt-3" dir="ltr">
                          <input
                            type="number"
                            min={0}
                            max={maxForMode}
                            step={0.5}
                            aria-label={`علامة ${subjectName}`}
                            value={displayVal}
                            onChange={(e) => updateY2Mark(idx, parseFloat(e.target.value))}
                            className="w-16 rounded-lg border border-border bg-card px-2 py-1 text-center font-mono text-sm font-extrabold text-foreground focus:outline-none focus:ring-2 focus:ring-violet-500/40"
                          />
                          <span className="text-[11px] font-mono text-muted-foreground">
                            /{maxForMode}
                          </span>
                        </div>
                      </div>

                      <input
                        type="range"
                        min={0}
                        max={maxForMode}
                        step={0.5}
                        value={displayVal}
                        onChange={(e) => updateY2Mark(idx, parseFloat(e.target.value))}
                        className="w-full accent-violet-600 cursor-pointer"
                      />

                      <div className="mt-1.5 flex items-center justify-between text-[11px]">
                        {isFail ? (
                          <span className="inline-flex items-center gap-1 font-bold text-rose-600 dark:text-rose-400">
                            <AlertTriangle className="size-3" />
                            دون النجاح (40% = 70/175)
                          </span>
                        ) : (
                          <span className="text-muted-foreground font-mono">
                            {y2InputMode === "percent100"
                              ? `= ${mark175.toFixed(1)} / 175`
                              : `= ${mark100.toFixed(1)}%`}
                          </span>
                        )}
                        <span className="font-mono font-bold text-violet-600 dark:text-violet-400">
                          +{contrib.toFixed(2)}% للمعدل
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-surface-2/80 px-4 py-2.5 text-xs">
                <span className="text-muted-foreground font-semibold">
                  مجموع السنة الثانية:{" "}
                  <strong className="font-mono text-foreground">
                    {academicYear2Total700.toFixed(1)} / 700
                  </strong>
                </span>
                <span className="text-muted-foreground font-semibold">
                  معدل السنة الثانية منفردة:{" "}
                  <strong className="font-mono text-violet-600 dark:text-violet-400">
                    {academicYear2Percent100.toFixed(2)}%
                  </strong>
                </span>
              </div>
            </div>
          ) : (
            /* BTEC YEARS 1 (35%) & 2 (35%) PANEL */
            <div className="card-surface p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
                <div>
                  <span className="text-[11px] font-extrabold text-emerald-600 dark:text-emerald-400">
                    التخصص المهني التقني BTEC · 70% موزعة (35% سنة أولى + 35% سنة ثانية)
                  </span>
                  <h3 className="font-display text-lg font-extrabold text-foreground">
                    علامات وتقديرات وحدات BTEC
                  </h3>
                </div>
                <div className="inline-flex rounded-xl bg-surface-2 p-0.5 border border-border">
                  <button
                    type="button"
                    onClick={() => setBtecMode("direct")}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      btecMode === "direct"
                        ? "bg-emerald-600 text-white shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    إدخال سريع للمعدل
                  </button>
                  <button
                    type="button"
                    onClick={() => setBtecMode("units")}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      btecMode === "units"
                        ? "bg-emerald-600 text-white shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    حساب بالوحدات (D / M / P)
                  </button>
                </div>
              </div>

              {btecMode === "direct" ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    {
                      label: "السنة الأولى BTEC (الحادي عشر — 35%)",
                      value: btecY1Direct,
                      setter: setBtecY1Direct,
                      contrib: btecY1Contribution,
                    },
                    {
                      label: "السنة الثانية BTEC (الثاني عشر — 35%)",
                      value: btecY2Direct,
                      setter: setBtecY2Direct,
                      contrib: btecY2Contribution,
                    },
                  ].map((yr) => (
                    <div key={yr.label} className="rounded-2xl border border-border bg-surface/70 p-4 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-foreground">{yr.label}</span>
                        <span className="font-mono text-sm font-extrabold text-emerald-600 dark:text-emerald-400">
                          {yr.value.toFixed(1)}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        step={0.5}
                        value={yr.value}
                        onChange={(e) => yr.setter(parseFloat(e.target.value))}
                        className="w-full accent-emerald-600 cursor-pointer"
                      />
                      <div className="flex items-center justify-between text-[11px]">
                        <div className="flex gap-1">
                          {[
                            { g: "P (60)", v: 60 },
                            { g: "M (80)", v: 80 },
                            { g: "D (100)", v: 100 },
                          ].map((p) => (
                            <button
                              key={p.g}
                              type="button"
                              onClick={() => yr.setter(p.v)}
                              className="rounded-md border border-border bg-card px-2 py-0.5 text-[10px] font-bold hover:border-emerald-500 cursor-pointer"
                            >
                              {p.g}
                            </button>
                          ))}
                        </div>
                        <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                          +{yr.contrib.toFixed(2)}% للمعدل
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="flex flex-wrap gap-2 text-[11px]">
                    {(["D", "M", "P", "U"] as BtecGrade[]).map((g) => (
                      <span
                        key={g}
                        className={`rounded-full border px-2.5 py-0.5 font-bold ${BTEC_GRADE_VALUES[g].badge}`}
                      >
                        {g} = {BTEC_GRADE_VALUES[g].score} ({BTEC_GRADE_VALUES[g].label})
                      </span>
                    ))}
                  </div>

                  {[
                    { year: 1 as const, title: "وحدات السنة الأولى BTEC (35%)", units: btecY1Units, avg: btecY1Avg, contrib: btecY1Contribution },
                    { year: 2 as const, title: "وحدات السنة الثانية BTEC (35%)", units: btecY2Units, avg: btecY2Avg, contrib: btecY2Contribution },
                  ].map((block) => (
                    <div key={block.year} className="rounded-2xl border border-border bg-surface/60 p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-display text-sm font-extrabold text-foreground">
                          {block.title}
                        </h4>
                        <span className="font-mono text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                          المعدل: {block.avg.toFixed(2)}% (+{block.contrib.toFixed(2)}%)
                        </span>
                      </div>

                      <div className="space-y-2">
                        {block.units.map((u) => (
                          <div
                            key={u.id}
                            className="grid grid-cols-12 gap-2 items-center rounded-xl border border-border/70 bg-card p-2"
                          >
                            <input
                              type="text"
                              value={u.name}
                              onChange={(e) =>
                                updateBtecUnit(block.year, u.id, { name: e.target.value })
                              }
                              className="col-span-5 rounded-lg bg-surface-2/70 px-2.5 py-1.5 text-xs font-semibold text-foreground focus:outline-none"
                            />
                            <select
                              value={u.credits}
                              onChange={(e) =>
                                updateBtecUnit(block.year, u.id, { credits: Number(e.target.value) })
                              }
                              className="col-span-3 rounded-lg border border-border bg-surface px-2 py-1.5 text-xs font-mono font-bold text-foreground"
                            >
                              {[30, 60, 90, 120].map((hr) => (
                                <option key={hr} value={hr}>
                                  {hr} ساعة
                                </option>
                              ))}
                            </select>
                            <select
                              value={u.grade}
                              onChange={(e) =>
                                updateBtecUnit(block.year, u.id, {
                                  grade: e.target.value as BtecGrade,
                                })
                              }
                              className="col-span-3 rounded-lg border border-border bg-surface px-2 py-1.5 text-xs font-bold text-foreground"
                            >
                              <option value="D">D (100)</option>
                              <option value="M">M (80)</option>
                              <option value="P">P (60)</option>
                              <option value="U">U (0)</option>
                            </select>
                            <button
                              type="button"
                              onClick={() => removeBtecUnit(block.year, u.id)}
                              className="col-span-1 flex justify-center text-muted-foreground hover:text-rose-500 cursor-pointer"
                              title="حذف الوحدة"
                            >
                              <Trash2 className="size-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => addBtecUnit(block.year)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-emerald-500/40 bg-emerald-500/5 px-3 py-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/10 cursor-pointer"
                      >
                        <Plus className="size-3.5" />
                        <span>إضافة وحدة جديدة</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Left column (5 cols): Sticky Live GPA Score Card + Target Planner */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
          {/* LIVE RESULT CARD */}
          <div className="relative overflow-hidden rounded-3xl border-2 border-brand/35 bg-gradient-to-br from-card via-surface to-brand/5 p-6 shadow-xl">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-brand-ink">
                <Award className="size-4" />
                النتيجة التراكمية النهائية
              </span>
              {system !== "btec" && (
                <span className="font-mono text-xs font-bold text-muted-foreground bg-surface-2 px-2.5 py-1 rounded-full border border-border">
                  {totalOutOf1000} / 1000
                </span>
              )}
            </div>

            <div className="mt-5 text-center">
              <div className="inline-flex items-baseline justify-center gap-1">
                <span className="font-mono text-5xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-l from-brand to-secondary bg-clip-text text-transparent tabular-nums">
                  {finalGpa.toFixed(2)}
                </span>
                <span className="font-mono text-2xl font-extrabold text-muted-foreground">%</span>
              </div>

              <div className="mt-3">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-extrabold ${rating.toneClass}`}
                >
                  {hasAnyFailingSubject ? (
                    <AlertTriangle className="size-3.5" />
                  ) : (
                    <CheckCircle2 className="size-3.5" />
                  )}
                  {rating.label}
                </span>
              </div>
              <p className="mt-2.5 text-xs leading-6 text-muted-foreground">{rating.desc}</p>
            </div>

            {/* Stacked Composition Progress Bar */}
            <div className="mt-6 space-y-2.5">
              <div className="flex justify-between text-[11px] font-bold">
                <span className="text-sky-600 dark:text-sky-400">
                  السنة الأولى: {year1Contribution.toFixed(2)}% / 30%
                </span>
                <span className="text-violet-600 dark:text-violet-400">
                  {system === "btec"
                    ? `BTEC (س1+س2): ${(btecY1Contribution + btecY2Contribution).toFixed(2)}% / 70%`
                    : `السنة الثانية: ${academicYear2Contribution.toFixed(2)}% / 70%`}
                </span>
              </div>
              <div className="h-3.5 w-full overflow-hidden rounded-full bg-surface-2 flex border border-border">
                <div
                  style={{ width: `${clamp(year1Contribution, 0, 30)}%` }}
                  className="bg-gradient-to-l from-sky-500 to-blue-600 transition-all duration-300"
                  title={`السنة الأولى: ${year1Contribution.toFixed(2)}%`}
                />
                <div
                  style={{
                    width: `${clamp(
                      system === "btec"
                        ? btecY1Contribution + btecY2Contribution
                        : academicYear2Contribution,
                      0,
                      70
                    )}%`,
                  }}
                  className="bg-gradient-to-l from-violet-500 to-purple-600 transition-all duration-300"
                  title="السنة الثانية"
                />
              </div>
            </div>

            {/* Instant Summary Grid */}
            <div className="mt-5 grid grid-cols-2 gap-2.5 pt-4 border-t border-border/80">
              <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-3 text-center">
                <span className="font-mono text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
                  {tierStats.competitive}
                </span>
                <span className="block text-[11px] font-bold text-foreground mt-0.5">
                  تخصص متاح تنافسياً
                </span>
              </div>
              <div className="rounded-xl bg-brand/10 border border-brand/20 p-3 text-center">
                <span className="font-mono text-2xl font-extrabold text-brand-ink">
                  {tierStats.demandedAvailable}
                </span>
                <span className="block text-[11px] font-bold text-foreground mt-0.5">
                  تخصص مطلوب بسوق العمل
                </span>
              </div>
            </div>

            <div className="mt-4">
              <Link
                to="/advisor"
                search={{
                  q: `معدلي المتوقع ${finalGpa.toFixed(1)}% في ${currentField.name}، ما هي أفضل التخصصات المطلوبة والجامعات المناسبة لي في الأردن؟`,
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl gradient-cta px-4 py-3 text-xs sm:text-sm font-extrabold text-white shadow-md transition-transform hover:-translate-y-0.5"
              >
                <Bot className="size-4" />
                <span>اسأل المستشار الذكي عن خيارات معدلي ({finalGpa.toFixed(1)}%)</span>
              </Link>
            </div>
          </div>

          {/* SMART YEAR-2 TARGET PLANNER (FOR ACADEMIC SYSTEM) */}
          {system !== "btec" && (
            <div className="card-surface p-5 space-y-4">
              <div className="flex items-center gap-2">
                <span className="inline-flex size-8 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
                  <Target className="size-4" />
                </span>
                <div>
                  <h4 className="font-display text-sm font-extrabold text-foreground">
                    مخطط الهدف: كم أحتاج في السنة الثانية؟
                  </h4>
                  <p className="text-[11px] text-muted-foreground">
                    بناءً على نتيجتك الحالية في السنة الأولى ({year1Contribution.toFixed(2)}% من 30%)
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span>المعدل النهائي الذي تطمح إليه:</span>
                  <span className="font-mono text-sm font-extrabold text-brand-ink">
                    {targetFinalGpa.toFixed(1)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={65}
                  max={99.5}
                  step={0.5}
                  value={targetFinalGpa}
                  onChange={(e) => setTargetFinalGpa(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { label: "طب 98%", val: 98 },
                    { label: "ذكاء اصطناعي 90%", val: 90 },
                    { label: "هندسة 85%", val: 85 },
                    { label: "أعمال 80%", val: 80 },
                  ].map((q) => (
                    <button
                      key={q.label}
                      type="button"
                      onClick={() => setTargetFinalGpa(q.val)}
                      className="rounded-lg border border-border bg-surface-2 px-2 py-1 text-[10px] font-bold hover:border-amber-500 cursor-pointer"
                    >
                      {q.label}
                    </button>
                  ))}
                </div>
              </div>

              <div
                className={`rounded-2xl border p-3.5 text-xs leading-6 ${
                  targetPlanner.achievable
                    ? "border-emerald-500/30 bg-emerald-500/10 text-foreground"
                    : "border-rose-500/30 bg-rose-500/10 text-foreground"
                }`}
              >
                {targetPlanner.achievable ? (
                  <>
                    <p className="font-extrabold text-emerald-700 dark:text-emerald-300">
                      هدفك ({targetFinalGpa.toFixed(1)}%) قابل للتحقيق رياضياً!
                    </p>
                    <p className="mt-1">
                      تحتاج لتحقيق معدل{" "}
                      <strong className="font-mono text-foreground">
                        {targetPlanner.requiredY2Percent.toFixed(1)}%
                      </strong>{" "}
                      في السنة الثانية (أي متوسط{" "}
                      <strong className="font-mono text-foreground">
                        {targetPlanner.requiredPerSubject175.toFixed(1)} من 175
                      </strong>{" "}
                      في كل مبحث من مباحثك الأربعة).
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-extrabold text-rose-700 dark:text-rose-300">
                      معدل السنة الأولى وحده لا يكفي للوصول إلى {targetFinalGpa.toFixed(1)}% حتى بعلامة كاملة في السنة الثانية!
                    </p>
                    <p className="mt-1">
                      أعلى معدل نهائي ممكن الآن هو{" "}
                      <strong className="font-mono">
                        {(year1Contribution + 70).toFixed(2)}%
                      </strong>
                      . ننصحك برفع علامات السنة الأولى في <strong>الامتحان التكميلي</strong> بمقدار{" "}
                      <strong className="font-mono">+{targetPlanner.extraY1Needed} علامة</strong> من 300 على الأقل.
                    </p>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ==================== 3. MATCHED MAJORS & UNIVERSITIES EXPLORER ==================== */}
      <div className="card-surface p-5 sm:p-7 space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-border pb-5">
          <div>
            <span className="pill tone-good mb-2">
              <GraduationCap className="size-3.5" />
              ربط مباشر مع قاعدة بيانات المنصة (121 تخصصاً · 19 جامعة أردنية)
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-extrabold text-foreground">
              التخصصات التي تطلع لك بمعدل{" "}
              <span className="font-mono text-brand-ink">{finalGpa.toFixed(2)}%</span> في{" "}
              {currentField.name}
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              مرتّبة تلقائياً بحسب قوة فرصتك في القبول وحالة التخصص في سوق العمل الأردني (المطلوبة أولاً!).
            </p>
          </div>

          <div className="text-xs font-bold text-muted-foreground bg-surface-2 rounded-xl px-3.5 py-2 border border-border self-start">
            النتائج المطابقة:{" "}
            <span className="font-mono text-base font-extrabold text-foreground">
              {filteredMatches.length}
            </span>{" "}
            تخصص
          </div>
        </div>

        {/* Tier Summary Filter Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {[
            { id: "all" as const, label: "كل الخيارات", count: allMatchedMajors.length, color: "border-brand text-brand-ink bg-brand/10" },
            { id: "competitive" as const, label: "تنافسي حكومي", count: tierStats.competitive, color: "border-emerald-500/40 text-emerald-700 dark:text-emerald-300 bg-emerald-500/10" },
            { id: "parallel_or_regional" as const, label: "موازي / أقاليم", count: tierStats.parallel, color: "border-sky-500/40 text-sky-700 dark:text-sky-300 bg-sky-500/10" },
            { id: "private_only" as const, label: "جامعات خاصة", count: tierStats.priv, color: "border-violet-500/40 text-violet-700 dark:text-violet-300 bg-violet-500/10" },
            { id: "close_reach" as const, label: "قريب (تكميلي)", count: tierStats.close, color: "border-amber-500/40 text-amber-700 dark:text-amber-300 bg-amber-500/10" },
          ].map((btn) => {
            const active = tierFilter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => {
                  setTierFilter(btn.id);
                  setVisibleCount(12);
                }}
                className={`rounded-2xl border p-3 text-right transition-all cursor-pointer ${
                  active ? `${btn.color} ring-2 ring-brand/25 shadow-sm` : "border-border bg-surface/60 hover:bg-surface"
                }`}
              >
                <span className="font-mono text-xl font-extrabold block">{btn.count}</span>
                <span className="text-[11px] font-bold">{btn.label}</span>
              </button>
            );
          })}
        </div>

        {/* Filter Bar: Market Status + Faculty + Search */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between bg-surface-2/60 p-3.5 rounded-2xl border border-border/70">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-extrabold text-muted-foreground inline-flex items-center gap-1 ml-1">
              <Filter className="size-3.5" />
              سوق العمل:
            </span>
            {(["الكل", "مطلوب", "مشبع", "راكد"] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => {
                  setMarketFilter(status);
                  setVisibleCount(12);
                }}
                className={`rounded-full px-3 py-1 text-xs font-bold transition-colors cursor-pointer ${
                  marketFilter === status
                    ? status === "مطلوب"
                      ? "bg-emerald-600 text-white"
                      : status === "مشبع"
                        ? "bg-amber-600 text-white"
                        : status === "راكد"
                          ? "bg-rose-600 text-white"
                          : "bg-brand text-brand-foreground"
                    : "bg-card border border-border text-foreground hover:border-brand/50"
                }`}
              >
                {status === "مطلوب" ? "مطلوب ⭐" : status}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="تصفية حسب الكلية"
              value={facultyFilter}
              onChange={(e) => {
                setFacultyFilter(e.target.value);
                setVisibleCount(12);
              }}
              className="rounded-xl border border-border bg-card px-3 py-2 text-xs font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-brand/30"
            >
              <option value="الكل">جميع الكليات المؤهلة ({matchedFaculties.length})</option>
              {matchedFaculties.map((fac) => (
                <option key={fac} value={fac}>
                  {fac}
                </option>
              ))}
            </select>

            <div className="relative min-w-[210px] flex-1 sm:flex-initial">
              <Search className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
              <input
                type="text"
                value={majorSearch}
                onChange={(e) => {
                  setMajorSearch(e.target.value);
                  setVisibleCount(12);
                }}
                placeholder="ابحث بتخصص أو جامعة…"
                className="w-full rounded-xl border border-border bg-card pr-9 pl-3 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand/30"
              />
            </div>
          </div>
        </div>

        {/* Matched Majors Cards Grid */}
        {filteredMatches.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-10 text-center space-y-2">
            <p className="font-display text-base font-bold text-foreground">
              لا توجد تخصصات مطابقة لهذا المعدل أو الفلتر حالياً
            </p>
            <p className="text-xs text-muted-foreground max-w-md mx-auto leading-6">
              جرّب تغيير الفلتر إلى «الكل» أو رفع العلامات لمحاكاة أثر الامتحان التكميلي على التخصصات
              المتاحة لك (الحد الأدنى الرسمي للبكالوريوس في الأردن 60% للخاصة و65% للحكومية).
            </p>
          </div>
        ) : (
          <>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredMatches.slice(0, visibleCount).map((item) => {
                const { major } = item;
                const tierBadge = getTierBadge(item.tier, item.gapToCompetitive);
                const marketTone =
                  major.classification === "مطلوب"
                    ? "tone-good"
                    : major.classification === "مشبع"
                      ? "tone-warn"
                      : "tone-bad";

                return (
                  <div
                    key={major.slug}
                    className="rounded-2xl border border-border bg-surface/80 p-4 sm:p-5 flex flex-col justify-between transition-all hover:border-brand/50 hover:shadow-md"
                  >
                    <div className="space-y-3">
                      {/* Top badges */}
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className={`pill border text-[11px] ${tierBadge.className}`}>
                          {tierBadge.label}
                        </span>
                        <span className={`pill text-[11px] ${marketTone}`}>
                          {major.classification}
                        </span>
                      </div>

                      <div>
                        <h4 className="font-display text-base font-extrabold text-foreground leading-snug">
                          {major.name}
                        </h4>
                        <p className="text-[11px] font-semibold text-muted-foreground mt-0.5">
                          {major.field}
                        </p>
                      </div>

                      {/* Key metrics */}
                      <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-surface-2/80 p-2.5 text-center border border-border/60">
                        <div>
                          <span className="block text-[10px] text-muted-foreground">التنافسي</span>
                          <span className="font-mono text-xs font-extrabold text-foreground">
                            ~{item.competitiveMin}%
                          </span>
                        </div>
                        <div className="border-x border-border/70">
                          <span className="block text-[10px] text-muted-foreground">الحد الأدنى</span>
                          <span className="font-mono text-xs font-extrabold text-foreground">
                            {item.moheMin}%
                          </span>
                        </div>
                        <div>
                          <span className="block text-[10px] text-muted-foreground">التشغيل</span>
                          <span className="font-mono text-xs font-extrabold text-brand-ink">
                            {(major.employmentRate.split("–")[0] ?? major.employmentRate).trim()}
                          </span>
                        </div>
                      </div>

                      {/* Official Admission Sample if present */}
                      {item.officialSamples.length > 0 && (
                        <div className="rounded-xl border border-brand/20 bg-brand/5 px-3 py-2 text-[11px] space-y-1">
                          <span className="font-extrabold text-brand-ink flex items-center gap-1">
                            <TrendingUp className="size-3" />
                            عيّنة القبول الموحد الموثقة:
                          </span>
                          {item.officialSamples.slice(0, 2).map((s) => (
                            <div
                              key={`${s.university}-${s.majorName}`}
                              className="flex items-center justify-between gap-2 text-foreground/90"
                            >
                              <span className="truncate">{s.university}</span>
                              <span className="font-mono font-bold shrink-0">
                                {s.cutoff2024}% · {s.regularHourPriceJOD} د.أ
                              </span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Universities preview */}
                      <div className="space-y-1">
                        <span className="text-[11px] font-bold text-muted-foreground flex items-center gap-1">
                          <Building2 className="size-3" />
                          أبرز الجامعات التي تدرّسه:
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {[...major.publicUniversities.slice(0, 2), ...major.privateUniversities.slice(0, 1)].map(
                            (uni) => (
                              <span
                                key={uni}
                                className="rounded-md bg-card border border-border px-2 py-0.5 text-[10px] font-semibold text-foreground"
                              >
                                {uni}
                              </span>
                            )
                          )}
                        </div>
                      </div>

                      {item.eligibilityNote && (
                        <p className="text-[11px] text-amber-700 dark:text-amber-300 bg-amber-500/10 rounded-lg px-2.5 py-1.5">
                          💡 {item.eligibilityNote}
                        </p>
                      )}
                    </div>

                    {/* Action links */}
                    <div className="mt-4 pt-3 border-t border-border/70 flex items-center gap-2">
                      <Link
                        to="/majors/$slug"
                        params={{ slug: major.slug }}
                        className="flex-1 inline-flex items-center justify-center gap-1 rounded-xl bg-brand/10 hover:bg-brand/20 border border-brand/25 px-3 py-2 text-xs font-extrabold text-brand-ink transition-colors"
                      >
                        <span>تفاصيل التخصص</span>
                        <ArrowLeft className="size-3.5" />
                      </Link>
                      <Link
                        to="/advisor"
                        search={{
                          q: `معدلي ${finalGpa.toFixed(1)}% في ${currentField.name}، هل أختار تخصص ${major.name} وما فرص قبولي في الجامعات الأردنية؟`,
                        }}
                        title="اسأل المستشار الذكي عن هذا التخصص"
                        className="inline-flex items-center justify-center rounded-xl border border-border bg-card hover:border-brand hover:text-brand-ink p-2 text-muted-foreground transition-colors"
                      >
                        <Bot className="size-4" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredMatches.length > visibleCount && (
              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 12)}
                  className="inline-flex items-center gap-2 rounded-xl border border-brand/30 bg-brand/10 px-6 py-2.5 text-xs font-extrabold text-brand-ink hover:bg-brand/20 transition-colors cursor-pointer"
                >
                  <Sparkles className="size-4" />
                  <span>
                    عرض المزيد من التخصصات ({filteredMatches.length - visibleCount} تخصص متبقٍ)
                  </span>
                </button>
              </div>
            )}
          </>
        )}

        {/* Academic disclaimer */}
        <div className="rounded-2xl border border-border bg-surface-2/60 p-4 text-xs leading-6 text-muted-foreground flex items-start gap-2.5">
          <Info className="size-4 text-brand shrink-0 mt-0.5" />
          <p>
            <strong>ملاحظة مرجعية:</strong> معدلات القبول التنافسي في الجامعات الحكومية تتغير سنوياً
            حسب نسب النجاح وأعداد المتقدمين في كل دورة قبول موحد؛ القيم المعروضة تستند إلى أحدث
            الحدود الدنيا الصادرة عن وحدة تنسيق القبول الموحد وأسس مجلس التعليم العالي الأردني
            لأغراض الاسترشاد والتخطيط المبكر.
          </p>
        </div>
      </div>
    </div>
  );
}
