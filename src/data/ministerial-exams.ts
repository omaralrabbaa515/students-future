import { majors, type Major } from "./majors";
import { OFFICIAL_ADMISSIONS_DATA, type UniversityAdmissionCutoff } from "./official-market-stats";

// ============================================================================
// 1. برنامج الامتحان التكميلي لعام 2026 (جيل 2008 / 2009 / BTEC)
// مطابق حرفياً للبرنامج الرسمي الصادر عن وزارة التربية والتعليم الأردنية
// ============================================================================

export type ExamTrackId = "gen2008" | "gen2009" | "btec";

export interface ExamTrackMeta {
  id: ExamTrackId;
  label: string;
  shortLabel: string;
  description: string;
  accent: string;
}

export const EXAM_TRACKS: ExamTrackMeta[] = [
  {
    id: "gen2008",
    label: "المسار الأكاديمي / جيل 2008",
    shortLabel: "جيل 2008",
    description: "يشمل جميع مباحث التخصص (14 مبحثاً) ومباحث الصف الحادي عشر المشتركة (4 مباحث).",
    accent: "from-blue-600 to-indigo-600",
  },
  {
    id: "gen2009",
    label: "المسار الأكاديمي / جيل 2009",
    shortLabel: "جيل 2009",
    description: "يشمل المباحث الأربعة المشتركة لمستوى الصف الحادي عشر (السنة الأولى 30%).",
    accent: "from-violet-600 to-purple-600",
  },
  {
    id: "btec",
    label: "المسار المهني التقني / BTEC",
    shortLabel: "BTEC المهني",
    description: "يشمل المباحث الثقافية المشتركة الأربع المعتمدة لطلبة التعليم المهني التقني BTEC.",
    accent: "from-emerald-600 to-teal-600",
  },
];

export const OFFICIAL_EXAM_META = {
  title: "برنامج الامتحان التكميلي لعام 2026",
  subtitle: "جيل 2008 / 2009 / BTEC",
  firstSessionNote: "تبدأ الجلسة الأولى الساعة (11:00) صباحاً بتوقيت الأردن.",
  secondSessionNote: "تبدأ الجلسة الثانية الساعة (2:00) ظهراً بتوقيت الأردن.",
  curriculumNote:
    "يتقدم جميع الطلبة وفق الطبعات المعتمدة للكتب المدرسية للعام الدراسي 2026/2025 ويُعمل بالتعاميم الصادرة عن إدارة المناهج والامتحانات لهذا العام.",
  dateRangeLabel: "29 كانون الأول 2026 — 18 كانون الثاني 2027",
};

export interface ExamItem {
  id: string;
  track: ExamTrackId;
  subject: string;
  level: "صف 11 (السنة الأولى)" | "تخصصي (السنة الثانية)" | "ثقافة مشتركة (BTEC)";
  date: string; // YYYY-MM-DD
  displayDate: string; // YYYY/MM/DD
  dayName: string;
  session: 1 | 2;
  sessionLabel: "الأولى" | "الثانية";
  startTime: "11:00" | "14:00";
  startTimeAr: "11:00 صباحاً" | "2:00 ظهراً";
  durationLabel: string;
  durationMinutes: number;
  /** Jordan Time is permanently UTC+03:00 */
  isoStart: string;
  isoEnd: string;
  /** Quick preset bundles this exam belongs to */
  presets?: string[] | undefined;
}

function buildExam(
  id: string,
  track: ExamTrackId,
  subject: string,
  level: ExamItem["level"],
  date: string,
  dayName: string,
  session: 1 | 2,
  durationLabel: string,
  durationMinutes: number,
  presets?: string[]
): ExamItem {
  const startHour = session === 1 ? 11 : 14;
  const startTime = session === 1 ? "11:00" : "14:00";
  const startTimeAr = session === 1 ? "11:00 صباحاً" : "2:00 ظهراً";
  const endTotalMinutes = startHour * 60 + durationMinutes;
  const endHour = Math.floor(endTotalMinutes / 60);
  const endMin = endTotalMinutes % 60;
  const pad = (n: number) => String(n).padStart(2, "0");

  return {
    id,
    track,
    subject,
    level,
    date,
    displayDate: date.replace(/-/g, "/"),
    dayName,
    session,
    sessionLabel: session === 1 ? "الأولى" : "الثانية",
    startTime,
    startTimeAr,
    durationLabel,
    durationMinutes,
    isoStart: `${date}T${startTime}:00+03:00`,
    isoEnd: `${date}T${pad(endHour)}:${pad(endMin)}:00+03:00`,
    presets,
  };
}

export const SUPPLEMENTARY_EXAMS_2026: ExamItem[] = [
  // الثلاثاء 2026/12/29
  buildExam(
    "2008-arabic-spec",
    "gen2008",
    "اللغة العربية (تخصص)",
    "تخصصي (السنة الثانية)",
    "2026-12-29",
    "الثلاثاء",
    1,
    "ساعتان",
    120,
    ["law_sharia", "languages_social"]
  ),
  buildExam(
    "2008-geography",
    "gen2008",
    "الجغرافيا",
    "تخصصي (السنة الثانية)",
    "2026-12-29",
    "الثلاثاء",
    2,
    "ساعة ونصف",
    90,
    ["languages_social"]
  ),

  // الخميس 2026/12/31
  buildExam(
    "2008-business-math",
    "gen2008",
    "رياضيات الأعمال",
    "تخصصي (السنة الثانية)",
    "2026-12-31",
    "الخميس",
    1,
    "ساعتان ونصف",
    150,
    ["business"]
  ),
  buildExam(
    "2008-psychology-sociology",
    "gen2008",
    "علوم النفس والإجتماع",
    "تخصصي (السنة الثانية)",
    "2026-12-31",
    "الخميس",
    2,
    "ساعة ونصف",
    90,
    ["languages_social", "law_sharia"]
  ),

  // السبت 2027/01/02
  buildExam(
    "2008-math",
    "gen2008",
    "الرياضيات",
    "تخصصي (السنة الثانية)",
    "2027-01-02",
    "السبت",
    1,
    "ثلاث ساعات",
    180,
    ["engineering", "stem", "health"]
  ),

  // الثلاثاء 2027/01/05
  buildExam(
    "2008-english-adv",
    "gen2008",
    "اللغة الإنجليزية (متقدم)",
    "تخصصي (السنة الثانية)",
    "2027-01-05",
    "الثلاثاء",
    1,
    "ساعتان",
    120,
    ["health", "business", "languages_social"]
  ),

  // الخميس 2027/01/07
  buildExam(
    "2008-english-11",
    "gen2008",
    "اللغة الإنجليزية (مستوى صف 11)",
    "صف 11 (السنة الأولى)",
    "2027-01-07",
    "الخميس",
    1,
    "ساعتان",
    120,
    ["year1_all"]
  ),
  buildExam(
    "2009-english-11",
    "gen2009",
    "اللغة الإنجليزية (مستوى صف 11)",
    "صف 11 (السنة الأولى)",
    "2027-01-07",
    "الخميس",
    1,
    "ساعتان",
    120,
    ["year1_2009"]
  ),
  buildExam(
    "btec-english",
    "btec",
    "اللغة الإنجليزية",
    "ثقافة مشتركة (BTEC)",
    "2027-01-07",
    "الخميس",
    1,
    "ساعتان",
    120,
    ["btec_all"]
  ),
  buildExam(
    "2008-islamic-spec",
    "gen2008",
    "التربية الإسلامية (تخصص)",
    "تخصصي (السنة الثانية)",
    "2027-01-07",
    "الخميس",
    2,
    "ساعة ونصف",
    90,
    ["law_sharia"]
  ),

  // السبت 2027/01/09
  buildExam(
    "2008-physics",
    "gen2008",
    "الفيزياء",
    "تخصصي (السنة الثانية)",
    "2027-01-09",
    "السبت",
    1,
    "ساعتان ونصف",
    150,
    ["engineering", "stem"]
  ),
  buildExam(
    "2008-financial-literacy",
    "gen2008",
    "الثقافة المالية",
    "تخصصي (السنة الثانية)",
    "2027-01-09",
    "السبت",
    2,
    "ساعة ونصف",
    90,
    ["business"]
  ),

  // الإثنين 2027/01/11
  buildExam(
    "2008-arabic-11",
    "gen2008",
    "اللغة العربية (مستوى صف 11)",
    "صف 11 (السنة الأولى)",
    "2027-01-11",
    "الإثنين",
    1,
    "ساعتان",
    120,
    ["year1_all"]
  ),
  buildExam(
    "2009-arabic-11",
    "gen2009",
    "اللغة العربية (مستوى صف 11)",
    "صف 11 (السنة الأولى)",
    "2027-01-11",
    "الإثنين",
    1,
    "ساعتان",
    120,
    ["year1_2009"]
  ),
  buildExam(
    "btec-arabic",
    "btec",
    "اللغة العربية",
    "ثقافة مشتركة (BTEC)",
    "2027-01-11",
    "الإثنين",
    1,
    "ساعتان",
    120,
    ["btec_all"]
  ),

  // الثلاثاء 2027/01/12
  buildExam(
    "2008-chemistry",
    "gen2008",
    "الكيمياء",
    "تخصصي (السنة الثانية)",
    "2027-01-12",
    "الثلاثاء",
    1,
    "ساعتان",
    120,
    ["health", "engineering", "stem"]
  ),
  buildExam(
    "2008-philosophy",
    "gen2008",
    "الفلسفة",
    "تخصصي (السنة الثانية)",
    "2027-01-12",
    "الثلاثاء",
    2,
    "ساعة ونصف",
    90,
    ["law_sharia", "languages_social"]
  ),

  // الخميس 2027/01/14
  buildExam(
    "2008-islamic-11",
    "gen2008",
    "التربية الإسلامية (مستوى صف 11)",
    "صف 11 (السنة الأولى)",
    "2027-01-14",
    "الخميس",
    1,
    "ساعة وربع",
    75,
    ["year1_all"]
  ),
  buildExam(
    "2009-islamic-11",
    "gen2009",
    "التربية الإسلامية (مستوى صف 11)",
    "صف 11 (السنة الأولى)",
    "2027-01-14",
    "الخميس",
    1,
    "ساعة وربع",
    75,
    ["year1_2009"]
  ),
  buildExam(
    "btec-islamic",
    "btec",
    "التربية الإسلامية",
    "ثقافة مشتركة (BTEC)",
    "2027-01-14",
    "الخميس",
    1,
    "ساعة وربع",
    75,
    ["btec_all"]
  ),
  buildExam(
    "2008-earth-sciences",
    "gen2008",
    "علوم الأرض والبيئة",
    "تخصصي (السنة الثانية)",
    "2027-01-14",
    "الخميس",
    2,
    "ساعتان",
    120,
    ["stem"]
  ),

  // السبت 2027/01/16
  buildExam(
    "2008-biology",
    "gen2008",
    "العلوم الحياتية",
    "تخصصي (السنة الثانية)",
    "2027-01-16",
    "السبت",
    1,
    "ساعتان",
    120,
    ["health"]
  ),
  buildExam(
    "2008-history",
    "gen2008",
    "التاريخ",
    "تخصصي (السنة الثانية)",
    "2027-01-16",
    "السبت",
    2,
    "ساعة ونصف",
    90,
    ["law_sharia", "languages_social"]
  ),

  // الإثنين 2027/01/18
  buildExam(
    "2008-jordan-history-11",
    "gen2008",
    "تاريخ الأردن (مستوى صف 11)",
    "صف 11 (السنة الأولى)",
    "2027-01-18",
    "الإثنين",
    1,
    "ساعة وربع",
    75,
    ["year1_all"]
  ),
  buildExam(
    "2009-jordan-history-11",
    "gen2009",
    "تاريخ الأردن (مستوى صف 11)",
    "صف 11 (السنة الأولى)",
    "2027-01-18",
    "الإثنين",
    1,
    "ساعة وربع",
    75,
    ["year1_2009"]
  ),
  buildExam(
    "btec-jordan-history",
    "btec",
    "تاريخ الأردن",
    "ثقافة مشتركة (BTEC)",
    "2027-01-18",
    "الإثنين",
    1,
    "ساعة وربع",
    75,
    ["btec_all"]
  ),
];

export interface OfficialCalendarRow {
  date: string;
  displayDate: string;
  dayName: string;
  isRestDay: boolean;
  sessions: {
    session: 1 | 2;
    sessionLabel: "الأولى" | "الثانية";
    gen2008?: ExamItem | undefined;
    gen2009?: ExamItem | undefined;
    btec?: ExamItem | undefined;
  }[];
}

const ALL_OFFICIAL_DATES: { date: string; dayName: string }[] = [
  { date: "2026-12-29", dayName: "الثلاثاء" },
  { date: "2026-12-30", dayName: "الأربعاء" },
  { date: "2026-12-31", dayName: "الخميس" },
  { date: "2027-01-01", dayName: "الجمعة" },
  { date: "2027-01-02", dayName: "السبت" },
  { date: "2027-01-03", dayName: "الأحد" },
  { date: "2027-01-04", dayName: "الإثنين" },
  { date: "2027-01-05", dayName: "الثلاثاء" },
  { date: "2027-01-06", dayName: "الأربعاء" },
  { date: "2027-01-07", dayName: "الخميس" },
  { date: "2027-01-08", dayName: "الجمعة" },
  { date: "2027-01-09", dayName: "السبت" },
  { date: "2027-01-10", dayName: "الأحد" },
  { date: "2027-01-11", dayName: "الإثنين" },
  { date: "2027-01-12", dayName: "الثلاثاء" },
  { date: "2027-01-13", dayName: "الأربعاء" },
  { date: "2027-01-14", dayName: "الخميس" },
  { date: "2027-01-15", dayName: "الجمعة" },
  { date: "2027-01-16", dayName: "السبت" },
  { date: "2027-01-17", dayName: "الأحد" },
  { date: "2027-01-18", dayName: "الإثنين" },
];

export const OFFICIAL_CALENDAR_ROWS: OfficialCalendarRow[] = ALL_OFFICIAL_DATES.map((d) => {
  const dayExams = SUPPLEMENTARY_EXAMS_2026.filter((e) => e.date === d.date);
  if (dayExams.length === 0) {
    return {
      date: d.date,
      displayDate: d.date.replace(/-/g, "/"),
      dayName: d.dayName,
      isRestDay: true,
      sessions: [],
    };
  }
  const hasSession2 = dayExams.some((e) => e.session === 2);
  const sessionNumbers: (1 | 2)[] = hasSession2 ? [1, 2] : [1];

  return {
    date: d.date,
    displayDate: d.date.replace(/-/g, "/"),
    dayName: d.dayName,
    isRestDay: false,
    sessions: sessionNumbers.map((s) => ({
      session: s,
      sessionLabel: s === 1 ? "الأولى" : "الثانية",
      gen2008: dayExams.find((e) => e.session === s && e.track === "gen2008"),
      gen2009: dayExams.find((e) => e.session === s && e.track === "gen2009"),
      btec: dayExams.find((e) => e.session === s && e.track === "btec"),
    })),
  };
});

export interface ExamQuickPreset {
  id: string;
  label: string;
  track: ExamTrackId;
  examIds: string[];
}

export const EXAM_QUICK_PRESETS: ExamQuickPreset[] = [
  {
    id: "preset-2008-y1",
    label: "مواد السنة الأولى (4)",
    track: "gen2008",
    examIds: ["2008-english-11", "2008-arabic-11", "2008-islamic-11", "2008-jordan-history-11"],
  },
  {
    id: "preset-2008-health",
    label: "الحقل الصحي (4)",
    track: "gen2008",
    examIds: ["2008-chemistry", "2008-biology", "2008-english-adv", "2008-math"],
  },
  {
    id: "preset-2008-stem",
    label: "الهندسي / العلوم والتكنولوجيا (4)",
    track: "gen2008",
    examIds: ["2008-math", "2008-physics", "2008-chemistry", "2008-english-adv"],
  },
  {
    id: "preset-2008-business",
    label: "حقل الأعمال (4)",
    track: "gen2008",
    examIds: ["2008-business-math", "2008-financial-literacy", "2008-english-adv", "2008-arabic-spec"],
  },
  {
    id: "preset-2008-humanities",
    label: "القانون واللغات (4)",
    track: "gen2008",
    examIds: ["2008-arabic-spec", "2008-islamic-spec", "2008-english-adv", "2008-history"],
  },
  {
    id: "preset-2009-all",
    label: "تحديد مواد جيل 2009 الأربع",
    track: "gen2009",
    examIds: ["2009-english-11", "2009-arabic-11", "2009-islamic-11", "2009-jordan-history-11"],
  },
  {
    id: "preset-btec-all",
    label: "تحديد مواد BTEC الأربع",
    track: "btec",
    examIds: ["btec-english", "btec-arabic", "btec-islamic", "btec-jordan-history"],
  },
];

// ============================================================================
// 2. نظام التوجيهي الأردني الجديد (السنة الأولى 30% + السنة الثانية 70% + BTEC)
// ============================================================================

export type CalculatorSystemId = "gen2008" | "gen2009" | "btec";

export interface Year1SubjectSpec {
  id: "arabic" | "english" | "islamic" | "jordanHistory";
  name: string;
  maxMark: number;
  passMark: number; // 40% of maxMark
  weightPercent: number;
  defaultMark: number;
}

export const YEAR1_COMMON_SUBJECTS: Year1SubjectSpec[] = [
  {
    id: "arabic",
    name: "اللغة العربية",
    maxMark: 100,
    passMark: 40,
    weightPercent: 10,
    defaultMark: 88,
  },
  {
    id: "english",
    name: "اللغة الإنجليزية",
    maxMark: 100,
    passMark: 40,
    weightPercent: 10,
    defaultMark: 86,
  },
  {
    id: "islamic",
    name: "التربية الإسلامية",
    maxMark: 60,
    passMark: 24,
    weightPercent: 6,
    defaultMark: 54,
  },
  {
    id: "jordanHistory",
    name: "تاريخ الأردن",
    maxMark: 40,
    passMark: 16,
    weightPercent: 4,
    defaultMark: 36,
  },
];

export type CanonicalJordanField =
  | "health"
  | "engineering"
  | "stem"
  | "business"
  | "law_sharia"
  | "languages_social"
  | "btec_it"
  | "btec_engineering"
  | "btec_business"
  | "btec_hospitality"
  | "btec_agriculture"
  | "btec_creative"
  | "btec_health";

export interface TawjihiFieldSpec {
  id: CanonicalJordanField;
  system: CalculatorSystemId;
  name: string;
  shortName: string;
  description: string;
  mandatorySubjects: string[];
  electivePool: string[];
  /** Number of Year 2 ministerial subjects (always 4 for academic) */
  defaultYear2Subjects: string[];
  opensSummary: string;
}

export const TAWJIHI_FIELDS_BY_SYSTEM: Record<CalculatorSystemId, TawjihiFieldSpec[]> = {
  gen2008: [
    {
      id: "health",
      system: "gen2008",
      name: "الحقل الصحي",
      shortName: "الصحي",
      description: "يؤهل لدراسة الطب، طب الأسنان، الصيدلة، التمريض، والعلوم الطبية المساندة، بالإضافة لسائر الحقول.",
      mandatorySubjects: ["الكيمياء", "العلوم الحياتية", "اللغة الإنجليزية (متقدم)"],
      electivePool: ["الرياضيات", "الفيزياء", "علوم الأرض والبيئة"],
      defaultYear2Subjects: ["الكيمياء", "العلوم الحياتية", "اللغة الإنجليزية (متقدم)", "الرياضيات"],
      opensSummary: "الطب وطب الأسنان والصيدلة والتمريض والعلوم الطبية + كافة الحقول الأخرى",
    },
    {
      id: "engineering",
      system: "gen2008",
      name: "الحقل الهندسي",
      shortName: "الهندسي",
      description: "يؤهل لكافة تخصصات الهندسة والعمارة وتكنولوجيا المعلومات والعلوم الأساسية والأعمال والإنسانيات.",
      mandatorySubjects: ["الرياضيات", "الفيزياء"],
      electivePool: ["الكيمياء", "اللغة الإنجليزية (متقدم)", "علوم الأرض والبيئة", "العلوم الحياتية"],
      defaultYear2Subjects: ["الرياضيات", "الفيزياء", "الكيمياء", "اللغة الإنجليزية (متقدم)"],
      opensSummary: "كافة تخصصات الهندسة والعمارة + تكنولوجيا المعلومات + العلوم + الأعمال والإنسانيات",
    },
    {
      id: "stem",
      system: "gen2008",
      name: "حقل العلوم والتكنولوجيا",
      shortName: "العلوم والتكنولوجيا",
      description: "يؤهل لدراسة علم الحاسوب، الذكاء الاصطناعي، الأمن السيبراني، هندسة البرمجيات، والعلوم الأساسية.",
      mandatorySubjects: ["الرياضيات"],
      electivePool: ["الفيزياء", "الكيمياء", "العلوم الحياتية", "علوم الأرض والبيئة", "اللغة الإنجليزية (متقدم)"],
      defaultYear2Subjects: ["الرياضيات", "الفيزياء", "اللغة الإنجليزية (متقدم)", "الكيمياء"],
      opensSummary: "تكنولوجيا المعلومات والذكاء الاصطناعي + الهندسة (بشرط الفيزياء) + العلوم + الأعمال والإنسانيات",
    },
    {
      id: "business",
      system: "gen2008",
      name: "حقل الأعمال",
      shortName: "الأعمال",
      description: "يؤهل لدراسة المحاسبة، إدارة الأعمال، التمويل، اللوجستيات، التسويق الرقمي، ونظم المعلومات الإدارية.",
      mandatorySubjects: ["رياضيات الأعمال", "الثقافة المالية", "اللغة الإنجليزية (متقدم)"],
      electivePool: [
        "اللغة العربية (تخصص)",
        "التربية الإسلامية (تخصص)",
        "التاريخ",
        "الجغرافيا",
        "الفلسفة",
        "علوم النفس والإجتماع",
      ],
      defaultYear2Subjects: ["رياضيات الأعمال", "الثقافة المالية", "اللغة الإنجليزية (متقدم)", "اللغة العربية (تخصص)"],
      opensSummary: "الكليات الإدارية والمالية والاقتصادية + BIT/MIS + اللغات والإعلام والحقوق والسياحة",
    },
    {
      id: "law_sharia",
      system: "gen2008",
      name: "حقل القانون والعلوم الشرعية",
      shortName: "القانون والشرعية",
      description: "يؤهل لدراسة الحقوق والقانون التجاري والدولي والشريعة الإسلامية والقضاء الشرعي والآداب والإعلام.",
      mandatorySubjects: ["اللغة العربية (تخصص)", "التربية الإسلامية (تخصص)"],
      electivePool: [
        "التاريخ",
        "الجغرافيا",
        "الفلسفة",
        "علوم النفس والإجتماع",
        "اللغة الإنجليزية (متقدم)",
        "الثقافة المالية",
      ],
      defaultYear2Subjects: ["اللغة العربية (تخصص)", "التربية الإسلامية (تخصص)", "التاريخ", "الفلسفة"],
      opensSummary: "الحقوق والقانون + الشريعة الإسلامية + اللغات والإعلام والتربية والعلوم الإنسانية",
    },
    {
      id: "languages_social",
      system: "gen2008",
      name: "حقل اللغات والعلوم الاجتماعية",
      shortName: "اللغات والاجتماعية",
      description: "يؤهل لدراسة اللغات والترجمة والإعلام والصحافة وعلم النفس والتربية والفنون والسياحة والحقوق.",
      mandatorySubjects: ["اللغة العربية (تخصص)", "اللغة الإنجليزية (متقدم)"],
      electivePool: [
        "التربية الإسلامية (تخصص)",
        "التاريخ",
        "الجغرافيا",
        "الفلسفة",
        "علوم النفس والإجتماع",
        "الثقافة المالية",
      ],
      defaultYear2Subjects: ["اللغة العربية (تخصص)", "اللغة الإنجليزية (متقدم)", "التاريخ", "علوم النفس والإجتماع"],
      opensSummary: "اللغات والترجمة + الإعلام + التربية + الفنون والتصميم + السياحة + الحقوق والشريعة",
    },
  ],
  gen2009: [
    {
      id: "health",
      system: "gen2009",
      name: "الحقل الصحي",
      shortName: "الصحي",
      description: "أحد الحقول الأربعة المحدثة لجيل 2009: يؤهل للطب وطب الأسنان والصيدلة والتمريض والعلوم الطبية وكافة الحقول.",
      mandatorySubjects: ["الكيمياء", "العلوم الحياتية", "اللغة الإنجليزية (متقدم)"],
      electivePool: ["الرياضيات", "الفيزياء", "علوم الأرض والبيئة"],
      defaultYear2Subjects: ["الكيمياء", "العلوم الحياتية", "اللغة الإنجليزية (متقدم)", "الرياضيات"],
      opensSummary: "الطب وطب الأسنان والصيدلة والتمريض والمساندة + كافة الحقول الأخرى",
    },
    {
      id: "stem",
      system: "gen2009",
      name: "حقل العلوم والتكنولوجيا والهندسة (STEM)",
      shortName: "العلوم والهندسة STEM",
      description: "الحقل المدمج للهندسة وتكنولوجيا المعلومات والعلوم الأساسية لجيل 2009 وما بعده.",
      mandatorySubjects: ["الرياضيات", "الفيزياء", "اللغة الإنجليزية (متقدم)"],
      electivePool: ["الكيمياء", "العلوم الحياتية", "علوم الأرض والبيئة"],
      defaultYear2Subjects: ["الرياضيات", "الفيزياء", "اللغة الإنجليزية (متقدم)", "الكيمياء"],
      opensSummary: "كافة الهندسات والعمارة + الحاسوب والذكاء الاصطناعي والأمن السيبراني + العلوم + الأعمال والإنسانيات",
    },
    {
      id: "business",
      system: "gen2009",
      name: "حقل الأعمال",
      shortName: "الأعمال",
      description: "يؤهل لتخصصات المال والأعمال والمحاسبة والتمويل واللوجستيات والتسويق الرقمي وتكنولوجيا معلومات الأعمال.",
      mandatorySubjects: ["رياضيات الأعمال", "الثقافة المالية", "اللغة الإنجليزية (متقدم)"],
      electivePool: [
        "التربية الإسلامية (تخصص)",
        "اللغة العربية (تخصص)",
        "علوم النفس والإجتماع",
        "التاريخ",
        "الجغرافيا",
        "الفلسفة",
      ],
      defaultYear2Subjects: ["رياضيات الأعمال", "الثقافة المالية", "اللغة الإنجليزية (متقدم)", "اللغة العربية (تخصص)"],
      opensSummary: "الإدارة والمحاسبة والمالية والتسويق واللوجستيات + BIT/MIS + الإنسانيات والحقوق",
    },
    {
      id: "languages_social",
      system: "gen2009",
      name: "حقل اللغات والعلوم الإنسانية والاجتماعية",
      shortName: "اللغات والإنسانيات",
      description: "يضم القانون والشريعة واللغات والترجمة والإعلام والتربية والفنون الجميلة والتصميم والسياحة.",
      mandatorySubjects: ["اللغة العربية (تخصص)", "التربية الإسلامية (تخصص)", "اللغة الإنجليزية (متقدم)"],
      electivePool: ["التاريخ", "الجغرافيا", "علوم النفس والإجتماع", "الثقافة المالية", "الفلسفة"],
      defaultYear2Subjects: ["اللغة العربية (تخصص)", "التربية الإسلامية (تخصص)", "اللغة الإنجليزية (متقدم)", "التاريخ"],
      opensSummary: "الحقوق والقانون + الشريعة + اللغات والآداب + الإعلام + التربية + الفنون والتصميم",
    },
  ],
  btec: [
    {
      id: "btec_it",
      system: "btec",
      name: "BTEC — تكنولوجيا المعلومات (IT)",
      shortName: "تكنولوجيا المعلومات",
      description: "يؤهل لبرامج الحاسوب والبرمجيات والأمن السيبراني ونظم المعلومات في الجامعات التقنية والرسمية والخاصة.",
      mandatorySubjects: [],
      electivePool: [],
      defaultYear2Subjects: [],
      opensSummary: "كليات تكنولوجيا المعلومات والذكاء الاصطناعي والبرمجيات ونظم المعلومات والأعمال",
    },
    {
      id: "btec_engineering",
      system: "btec",
      name: "BTEC — الهندسة (Engineering)",
      shortName: "الهندسة التقنية",
      description: "يؤهل لتخصصات الهندسة التقنية والتطبيقية والميكاترونكس والطاقة المتجددة وفق شروط التعليم العالي (80%+).",
      mandatorySubjects: [],
      electivePool: [],
      defaultYear2Subjects: [],
      opensSummary: "التخصصات الهندسية التطبيقية والتقنية (يشترط 80%+ للبكالوريوس الهندسي) وتكنولوجيا المعلومات",
    },
    {
      id: "btec_business",
      system: "btec",
      name: "BTEC — الأعمال (Business)",
      shortName: "الأعمال المهني",
      description: "يؤهل لتخصصات إدارة الأعمال والمحاسبة والتسويق الرقمي والتجارة الإلكترونية واللوجستيات.",
      mandatorySubjects: [],
      electivePool: [],
      defaultYear2Subjects: [],
      opensSummary: "الكليات الإدارية والاقتصادية والمالية والسياحة والفندقة والتسويق الرقمي",
    },
    {
      id: "btec_hospitality",
      system: "btec",
      name: "BTEC — الضيافة والسياحة (Hospitality)",
      shortName: "الضيافة والسياحة",
      description: "يؤهل لتخصصات السياحة والفندقة وإدارة الفعاليات والإرشاد السياحي والإدارة.",
      mandatorySubjects: [],
      electivePool: [],
      defaultYear2Subjects: [],
      opensSummary: "السياحة والفندقة والإرشاد السياحي وإدارة الفعاليات وبعض تخصصات الأعمال",
    },
    {
      id: "btec_agriculture",
      system: "btec",
      name: "BTEC — الزراعة والبيئة (Agriculture)",
      shortName: "الزراعة والبيئة",
      description: "يؤهل لكليات الزراعة والإنتاج النباتي والحيواني وتكنولوجيا الغذاء وإدارة المياه والبيئة.",
      mandatorySubjects: [],
      electivePool: [],
      defaultYear2Subjects: [],
      opensSummary: "كليات الزراعة والبيئة وتكنولوجيا الغذاء والتغذية وإدارة المياه",
    },
    {
      id: "btec_creative",
      system: "btec",
      name: "BTEC — الفنون والتصميم والوسائط الإبداعية",
      shortName: "الفنون والتصميم",
      description: "يؤهل لتخصصات التصميم الجرافيكي والداخلي والتحريك والألعاب الإلكترونية والإعلام الرقمي.",
      mandatorySubjects: [],
      electivePool: [],
      defaultYear2Subjects: [],
      opensSummary: "كليات الفنون والتصميم والإعلام الرقمي وتطوير الألعاب والوسائط التفاعلية",
    },
    {
      id: "btec_health",
      system: "btec",
      name: "BTEC — الرعاية الصحية والاجتماعية",
      shortName: "الرعاية الصحية",
      description: "يؤهل لتخصصات الإدارة الصحية والصحة العامة وبعض التخصصات المساندة والاجتماعية وفق أسس القبول.",
      mandatorySubjects: [],
      electivePool: [],
      defaultYear2Subjects: [],
      opensSummary: "الإدارة الصحية، الصحة العامة، الخدمة الاجتماعية، والتأهيل والتربية الخاصة",
    },
  ],
};

export type BtecGrade = "D" | "M" | "P" | "U";

export const BTEC_GRADE_VALUES: Record<BtecGrade, { score: number; label: string; badge: string }> = {
  D: { score: 100, label: "Distinction (امتياز)", badge: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30" },
  M: { score: 80, label: "Merit (جيد جداً)", badge: "bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30" },
  P: { score: 60, label: "Pass (مقبول/ناجح)", badge: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30" },
  U: { score: 0, label: "U (غير مجتاز)", badge: "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30" },
};

export interface BtecUnit {
  id: string;
  name: string;
  credits: number;
  grade: BtecGrade;
}

export const DEFAULT_BTEC_Y1_UNITS: BtecUnit[] = [
  { id: "y1-u1", name: "الوحدة الأساسية 1", credits: 60, grade: "D" },
  { id: "y1-u2", name: "الوحدة الأساسية 2", credits: 60, grade: "M" },
  { id: "y1-u3", name: "الوحدة التطبيقية 3", credits: 60, grade: "D" },
  { id: "y1-u4", name: "الوحدة التخصصية 4", credits: 60, grade: "M" },
];

export const DEFAULT_BTEC_Y2_UNITS: BtecUnit[] = [
  { id: "y2-u1", name: "مشروع التخصص المتقدم 1", credits: 90, grade: "D" },
  { id: "y2-u2", name: "الوحدة التخصصية المتقدمة 2", credits: 60, grade: "D" },
  { id: "y2-u3", name: "الوحدة التطبيقية المتقدمة 3", credits: 60, grade: "M" },
  { id: "y2-u4", name: "الوحدة الاختيارية المهنية 4", credits: 60, grade: "M" },
];

export function calculateBtecYearAverage(units: BtecUnit[]): number {
  const totalCredits = units.reduce((acc, u) => acc + Math.max(0, u.credits), 0);
  if (totalCredits <= 0) return 0;
  const weightedSum = units.reduce(
    (acc, u) => acc + Math.max(0, u.credits) * BTEC_GRADE_VALUES[u.grade].score,
    0
  );
  return weightedSum / totalCredits;
}

// ============================================================================
// 3. محرك مطابقة التخصصات والجامعات مع المعدل المحسوب (جميع الـ 121 تخصصاً بالمنصة)
// ============================================================================

export type AdmissionChanceTier =
  | "competitive"
  | "parallel_or_regional"
  | "private_only"
  | "close_reach";

export interface MajorAdmissionMatch {
  major: Major;
  competitiveMin: number;
  parallelMin: number;
  privateMin: number;
  moheMin: number;
  tier: AdmissionChanceTier;
  gapToCompetitive: number;
  officialSamples: UniversityAdmissionCutoff[];
  isFieldEligible: boolean;
  eligibilityNote?: string | undefined;
}

/** خريطة ربط دقيقة بين slug التخصص في majors.ts والبيانات التفصيلية في OFFICIAL_ADMISSIONS_DATA */
const SLUG_TO_OFFICIAL_ALIAS: Record<string, string[]> = {
  "human-medicine": ["medicine"],
  "data-science-ai": ["data-science", "artificial-intelligence"],
  "computer-science": ["computer-science"],
  "software-engineering": ["software-engineering"],
  cybersecurity: ["cybersecurity"],
  "civil-engineering": ["civil-engineering"],
  "mechanical-engineering": ["mechanical-engineering"],
  "industrial-engineering": ["industrial-engineering"],
  "mechatronics-engineering": ["mechatronics-engineering"],
  nursing: ["nursing"],
  "business-information-technology": ["business-information-technology"],
  "special-education": ["special-education"],
  translation: ["translation"],
};

/** تقديرات الحدود الدنيا المعتمدة في الأردن (وحدة تنسيق القبول الموحد + أسس مجلس التعليم العالي) */
const SPECIFIC_MAJOR_CUTOFFS: Record<
  string,
  { competitiveMin: number; parallelMin: number; privateMin: number; moheMin: number; publicOnly?: boolean }
> = {
  "human-medicine": { competitiveMin: 97.6, parallelMin: 92.0, privateMin: 85.0, moheMin: 85.0, publicOnly: true },
  dentistry: { competitiveMin: 96.8, parallelMin: 91.0, privateMin: 85.0, moheMin: 85.0, publicOnly: true },
  "pharm-d": { competitiveMin: 95.5, parallelMin: 88.0, privateMin: 80.0, moheMin: 80.0 },
  pharmacy: { competitiveMin: 93.8, parallelMin: 85.0, privateMin: 80.0, moheMin: 80.0 },
  nursing: { competitiveMin: 86.0, parallelMin: 78.0, privateMin: 70.0, moheMin: 70.0 },
  midwifery: { competitiveMin: 83.0, parallelMin: 75.0, privateMin: 70.0, moheMin: 70.0 },
  "physical-therapy": { competitiveMin: 89.5, parallelMin: 81.0, privateMin: 70.0, moheMin: 70.0 },
  "occupational-therapy": { competitiveMin: 86.5, parallelMin: 78.0, privateMin: 70.0, moheMin: 70.0 },
  "radiology-medical-imaging": { competitiveMin: 90.0, parallelMin: 81.0, privateMin: 70.0, moheMin: 70.0 },
  "audiology-speech-pathology": { competitiveMin: 87.5, parallelMin: 79.0, privateMin: 70.0, moheMin: 70.0 },
  "medical-lab": { competitiveMin: 87.0, parallelMin: 78.0, privateMin: 70.0, moheMin: 70.0 },
  "clinical-nutrition-dietetics": { competitiveMin: 85.0, parallelMin: 76.0, privateMin: 70.0, moheMin: 70.0 },
  optometry: { competitiveMin: 86.0, parallelMin: 77.0, privateMin: 70.0, moheMin: 70.0 },
  "medical-equipment-technology": { competitiveMin: 82.0, parallelMin: 74.0, privateMin: 70.0, moheMin: 70.0 },
  "health-administration-hospitals": { competitiveMin: 78.0, parallelMin: 70.0, privateMin: 65.0, moheMin: 65.0 },
  "public-health-environment": { competitiveMin: 78.0, parallelMin: 70.0, privateMin: 65.0, moheMin: 65.0 },
  "anatomy-basic-medical-sciences": { competitiveMin: 84.0, parallelMin: 75.0, privateMin: 70.0, moheMin: 70.0 },

  // IT & AI
  "data-science-ai": { competitiveMin: 89.5, parallelMin: 80.0, privateMin: 65.0, moheMin: 65.0 },
  cybersecurity: { competitiveMin: 89.0, parallelMin: 80.0, privateMin: 65.0, moheMin: 65.0 },
  "computer-science": { competitiveMin: 88.0, parallelMin: 78.0, privateMin: 65.0, moheMin: 65.0 },
  "software-engineering": { competitiveMin: 88.5, parallelMin: 79.0, privateMin: 65.0, moheMin: 65.0 },
  "cloud-computing": { competitiveMin: 85.0, parallelMin: 76.0, privateMin: 65.0, moheMin: 65.0 },
  "computer-information-systems": { competitiveMin: 83.5, parallelMin: 75.0, privateMin: 65.0, moheMin: 65.0 },
  "business-information-technology": { competitiveMin: 82.0, parallelMin: 74.0, privateMin: 65.0, moheMin: 65.0 },
  "virtual-augmented-reality": { competitiveMin: 82.0, parallelMin: 74.0, privateMin: 65.0, moheMin: 65.0 },
  "game-development": { competitiveMin: 80.5, parallelMin: 72.0, privateMin: 65.0, moheMin: 65.0 },
  "web-design-interactive-media": { competitiveMin: 78.5, parallelMin: 70.0, privateMin: 65.0, moheMin: 65.0 },

  // Engineering (MOHE minimum 80%)
  "computer-engineering": { competitiveMin: 91.5, parallelMin: 84.0, privateMin: 80.0, moheMin: 80.0 },
  "architectural-engineering": { competitiveMin: 88.5, parallelMin: 82.0, privateMin: 80.0, moheMin: 80.0 },
  "biomedical-engineering": { competitiveMin: 89.0, parallelMin: 82.0, privateMin: 80.0, moheMin: 80.0 },
  "industrial-engineering": { competitiveMin: 86.5, parallelMin: 81.0, privateMin: 80.0, moheMin: 80.0 },
  "mechatronics-engineering": { competitiveMin: 85.0, parallelMin: 80.5, privateMin: 80.0, moheMin: 80.0 },
  "renewable-energy-engineering": { competitiveMin: 84.5, parallelMin: 80.5, privateMin: 80.0, moheMin: 80.0 },
  "electrical-engineering": { competitiveMin: 84.0, parallelMin: 80.5, privateMin: 80.0, moheMin: 80.0 },
  "civil-engineering": { competitiveMin: 83.5, parallelMin: 80.5, privateMin: 80.0, moheMin: 80.0 },
  "mechanical-engineering": { competitiveMin: 83.5, parallelMin: 80.5, privateMin: 80.0, moheMin: 80.0 },

  // Law & Sharia
  law: { competitiveMin: 83.0, parallelMin: 74.0, privateMin: 65.0, moheMin: 65.0 },
  "commercial-law": { competitiveMin: 80.0, parallelMin: 72.0, privateMin: 65.0, moheMin: 65.0 },
  "international-law": { competitiveMin: 80.0, parallelMin: 72.0, privateMin: 65.0, moheMin: 65.0 },
  "fiqh-usul": { competitiveMin: 78.5, parallelMin: 75.0, privateMin: 75.0, moheMin: 75.0 },
  "sharia-judiciary": { competitiveMin: 79.0, parallelMin: 75.0, privateMin: 75.0, moheMin: 75.0 },
  "islamic-banking": { competitiveMin: 78.0, parallelMin: 75.0, privateMin: 75.0, moheMin: 75.0 },
};

function getCutoffByFieldDefault(major: Major): {
  competitiveMin: number;
  parallelMin: number;
  privateMin: number;
  moheMin: number;
  publicOnly?: boolean;
} {
  const specific = SPECIFIC_MAJOR_CUTOFFS[major.slug];
  if (specific) {
    return specific;
  }

  switch (major.field) {
    case "الكليات الطبية والصحية":
      return { competitiveMin: 85.0, parallelMin: 76.0, privateMin: 70.0, moheMin: 70.0 };
    case "الكليات الهندسية":
      return { competitiveMin: 83.0, parallelMin: 80.5, privateMin: 80.0, moheMin: 80.0 };
    case "كليات تكنولوجيا المعلومات والذكاء الاصطناعي":
      return { competitiveMin: 84.0, parallelMin: 75.0, privateMin: 65.0, moheMin: 65.0 };
    case "الكليات الإدارية والاقتصادية والمالية":
      return {
        competitiveMin: major.classification === "مطلوب" ? 80.5 : 77.0,
        parallelMin: 70.0,
        privateMin: 60.0,
        moheMin: 60.0,
      };
    case "كليات حقوق وقانون":
      return { competitiveMin: 81.5, parallelMin: 72.0, privateMin: 65.0, moheMin: 65.0 };
    case "كليات الشريعة والدراسات الإسلامية":
      return { competitiveMin: 77.5, parallelMin: 75.0, privateMin: 75.0, moheMin: 75.0 };
    case "كليات العلوم الأساسية والتطبيقية":
      return { competitiveMin: 79.0, parallelMin: 71.0, privateMin: 65.0, moheMin: 65.0 };
    case "كليات الأدب واللغات والعلوم الإنسانية":
      return {
        competitiveMin: major.slug.includes("english") || major.slug.includes("german") || major.slug === "translation" ? 83.5 : 75.5,
        parallelMin: 69.0,
        privateMin: 60.0,
        moheMin: 60.0,
      };
    case "كليات الإعلام والاتصال":
      return { competitiveMin: 78.5, parallelMin: 70.0, privateMin: 60.0, moheMin: 60.0 };
    case "كليات التربية والعلوم التربوية":
      return { competitiveMin: 77.0, parallelMin: 69.0, privateMin: 65.0, moheMin: 65.0 };
    case "كليات الفنون والتصميم":
      return { competitiveMin: 75.5, parallelMin: 68.0, privateMin: 60.0, moheMin: 60.0 };
    case "كليات الزراعة والبيئة":
      return { competitiveMin: 74.0, parallelMin: 67.0, privateMin: 65.0, moheMin: 65.0 };
    case "كليات الرياضة والسياحة":
      return { competitiveMin: 73.5, parallelMin: 66.0, privateMin: 60.0, moheMin: 60.0 };
    default:
      return { competitiveMin: 76.0, parallelMin: 68.0, privateMin: 60.0, moheMin: 60.0 };
  }
}

/** التحقق من أهلية الحقل الأكاديمي / المسار المهني لدراسة تخصص معين وفق أسس التعليم العالي الأردني */
export function checkFieldEligibility(
  major: Major,
  studentField: CanonicalJordanField,
  selectedYear2Subjects?: string[]
): { eligible: boolean; note?: string } {
  const f = major.field;
  const hasMath = selectedYear2Subjects?.includes("الرياضيات") ?? false;
  const hasPhysics = selectedYear2Subjects?.includes("الفيزياء") ?? false;

  // الحقل الصحي يفتح الطبية وكل الحقول (مع ملاحظة للهندسة)
  if (studentField === "health") {
    if (f === "الكليات الهندسية" && !hasMath && !hasPhysics) {
      return {
        eligible: true,
        note: "يُنصح باختيار الرياضيات أو الفيزياء كمبحث رابع لتسهيل القبول الهندسي.",
      };
    }
    return { eligible: true };
  }

  // الحقل الهندسي وحقل العلوم والتكنولوجيا STEM
  if (studentField === "engineering" || studentField === "stem") {
    if (f === "الكليات الطبية والصحية") {
      // يمكن دراسة الإدارة الصحية وبعض التخصصات المساندة، بينما الطب والأسنان والصيدلة للحقل الصحي
      if (
        major.slug === "health-administration-hospitals" ||
        major.slug === "medical-equipment-technology" ||
        major.slug === "public-health-environment"
      ) {
        return { eligible: true };
      }
      return { eligible: false, note: "يتطلب الحقل الصحي" };
    }
    return { eligible: true };
  }

  // حقل الأعمال
  if (studentField === "business") {
    if (
      f === "الكليات الإدارية والاقتصادية والمالية" ||
      f === "كليات حقوق وقانون" ||
      f === "كليات الإعلام والاتصال" ||
      f === "كليات الأدب واللغات والعلوم الإنسانية" ||
      f === "كليات التربية والعلوم التربوية" ||
      f === "كليات الفنون والتصميم" ||
      f === "كليات الرياضة والسياحة" ||
      f === "كليات الشريعة والدراسات الإسلامية"
    ) {
      return { eligible: true };
    }
    if (
      major.slug === "business-information-technology" ||
      major.slug === "computer-information-systems" ||
      major.slug === "web-design-interactive-media" ||
      major.slug === "health-administration-hospitals"
    ) {
      return { eligible: true, note: "متاح لطلبة حقل الأعمال كبرنامج تقني وإداري مشترك" };
    }
    return { eligible: false, note: "يتطلب الحقل الصحي أو حقل العلوم والتكنولوجيا" };
  }

  // حقل القانون والشرعية / حقل اللغات والعلوم الإنسانية والاجتماعية
  if (studentField === "law_sharia" || studentField === "languages_social") {
    if (
      f === "كليات حقوق وقانون" ||
      f === "كليات الشريعة والدراسات الإسلامية" ||
      f === "كليات الأدب واللغات والعلوم الإنسانية" ||
      f === "كليات الإعلام والاتصال" ||
      f === "كليات التربية والعلوم التربوية" ||
      f === "كليات الفنون والتصميم" ||
      f === "كليات الرياضة والسياحة"
    ) {
      return { eligible: true };
    }
    if (f === "الكليات الإدارية والاقتصادية والمالية" && major.slug !== "actuarial-science") {
      return { eligible: true, note: "متاح في معظم الجامعات وفق المباحث المختارة" };
    }
    return { eligible: false, note: "يتطلب الحقل العلمي/الصحي أو العلوم والتكنولوجيا" };
  }

  // مسارات BTEC المهنية التقنية
  if (studentField === "btec_it") {
    if (
      f === "كليات تكنولوجيا المعلومات والذكاء الاصطناعي" ||
      f === "الكليات الإدارية والاقتصادية والمالية" ||
      major.slug === "animation-multimedia" ||
      major.slug === "graphic-design" ||
      major.slug === "digital-new-media"
    ) {
      return { eligible: true, note: "مسار BTEC IT مؤهل لبرامج تكنولوجيا المعلومات" };
    }
    return { eligible: false };
  }

  if (studentField === "btec_engineering") {
    if (
      f === "الكليات الهندسية" ||
      f === "كليات تكنولوجيا المعلومات والذكاء الاصطناعي" ||
      major.slug === "medical-equipment-technology"
    ) {
      return { eligible: true, note: "مسار BTEC هندسة (يشترط 80% فأعلى للهندسة)" };
    }
    return { eligible: false };
  }

  if (studentField === "btec_business") {
    if (
      f === "الكليات الإدارية والاقتصادية والمالية" ||
      f === "كليات الرياضة والسياحة" ||
      major.slug === "business-information-technology" ||
      major.slug === "digital-new-media" ||
      major.slug === "public-relations-advertising"
    ) {
      return { eligible: true };
    }
    return { eligible: false };
  }

  if (studentField === "btec_hospitality") {
    if (
      f === "كليات الرياضة والسياحة" ||
      major.slug === "event-management" ||
      major.slug === "business-administration" ||
      major.slug === "marketing" ||
      major.slug === "digital-marketing"
    ) {
      return { eligible: true };
    }
    return { eligible: false };
  }

  if (studentField === "btec_agriculture") {
    if (f === "كليات الزراعة والبيئة" || major.slug === "clinical-nutrition-dietetics") {
      return { eligible: true };
    }
    return { eligible: false };
  }

  if (studentField === "btec_creative") {
    if (
      f === "كليات الفنون والتصميم" ||
      f === "كليات الإعلام والاتصال" ||
      major.slug === "game-development" ||
      major.slug === "web-design-interactive-media" ||
      major.slug === "virtual-augmented-reality"
    ) {
      return { eligible: true };
    }
    return { eligible: false };
  }

  if (studentField === "btec_health") {
    if (
      major.slug === "health-administration-hospitals" ||
      major.slug === "public-health-environment" ||
      major.slug === "sociology-social-work" ||
      major.slug === "special-education" ||
      major.slug === "early-childhood-education" ||
      major.slug === "clinical-nutrition-dietetics"
    ) {
      return { eligible: true };
    }
    return { eligible: false };
  }

  return { eligible: true };
}

export function evaluateMajorsForStudent(
  gpa: number,
  studentField: CanonicalJordanField,
  selectedYear2Subjects?: string[]
): MajorAdmissionMatch[] {
  const results: MajorAdmissionMatch[] = [];

  for (const major of majors) {
    const elig = checkFieldEligibility(major, studentField, selectedYear2Subjects);
    if (!elig.eligible) continue;

    const cutoffs = getCutoffByFieldDefault(major);
    const aliases = SLUG_TO_OFFICIAL_ALIAS[major.slug] || [major.slug];
    const officialSamples = OFFICIAL_ADMISSIONS_DATA.filter((item) => aliases.includes(item.slug));

    // If student GPA is below MOHE minimum - 4, skip unless close
    let tier: AdmissionChanceTier | null = null;
    if (gpa >= cutoffs.competitiveMin) {
      tier = "competitive";
    } else if (gpa >= cutoffs.parallelMin) {
      tier = "parallel_or_regional";
    } else if (!cutoffs.publicOnly && gpa >= cutoffs.privateMin) {
      tier = "private_only";
    } else if (cutoffs.publicOnly && gpa >= cutoffs.moheMin) {
      tier = "parallel_or_regional";
    } else if (gpa >= cutoffs.moheMin - 4) {
      tier = "close_reach";
    }

    if (!tier) continue;

    results.push({
      major,
      competitiveMin: cutoffs.competitiveMin,
      parallelMin: cutoffs.parallelMin,
      privateMin: cutoffs.privateMin,
      moheMin: cutoffs.moheMin,
      tier,
      gapToCompetitive: Number(Math.max(0, cutoffs.competitiveMin - gpa).toFixed(2)),
      officialSamples,
      isFieldEligible: true,
      eligibilityNote: elig.note,
    });
  }

  // Sort: competitive first -> parallel -> private -> close_reach; inside each tier: مطلوب -> مشبع -> راكد; then highest competitiveMin
  const tierOrder: Record<AdmissionChanceTier, number> = {
    competitive: 0,
    parallel_or_regional: 1,
    private_only: 2,
    close_reach: 3,
  };
  const classOrder: Record<Major["classification"], number> = {
    مطلوب: 0,
    مشبع: 1,
    راكد: 2,
  };

  return results.sort((a, b) => {
    if (tierOrder[a.tier] !== tierOrder[b.tier]) {
      return tierOrder[a.tier] - tierOrder[b.tier];
    }
    if (classOrder[a.major.classification] !== classOrder[b.major.classification]) {
      return classOrder[a.major.classification] - classOrder[b.major.classification];
    }
    return b.competitiveMin - a.competitiveMin;
  });
}
