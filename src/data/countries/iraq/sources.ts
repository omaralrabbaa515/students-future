/**
 * شبكة المصادر الرسمية المعتمدة لمنصة «الطلاب والمستقبل» — جمهورية العراق (2026)
 * بإشراف عمر الرباع ومحمود جوارنة
 */

export type IraqSourceCategory =
  | "التعليم العالي والقبول المركزي (الحكومة الاتحادية)"
  | "التعليم العالي في إقليم كردستان العراق"
  | "الإحصاءات الوطنية ومجلس الخدمة وسوق العمل"
  | "النقابات المهنية العراقية"
  | "المصادر الدولية الموثوقة (بيانات العراق)";

export interface IraqOfficialSource {
  id: string;
  name: string;
  englishName?: string;
  category: IraqSourceCategory;
  url: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
  dataFormat: string;
  accessNote: string;
  extractedData: string;
  sectors: string[];
}

export interface IraqCoverageMatrixRow {
  infoType: string;
  primarySource: string;
  secondarySource: string;
  format: string;
}

export interface IraqCompositeIndicatorDef {
  indicator: string;
  values: string[];
  officialSource: string;
  description: string;
}

export const IRAQ_COMPOSITE_INDEX_METHODOLOGY: IraqCompositeIndicatorDef[] = [
  {
    indicator: "1. وضع التعيين الحكومي",
    values: ["مشمول بالتعيين المركزي", "تعيين حسب الحاجة", "متوقف (فائض)"],
    officialSource: "مجلس الخدمة العامة الاتحادي (fpsc.gov.iq)",
    description:
      "يرصد التخصصات المشمولة بقوانين التدرج والتعيين المركزي مقابل التخصصات التي تعاني من فائض وتأخير في الدرجات الوظيفية.",
  },
  {
    indicator: "2. الطلب في القطاع الخاص",
    values: ["مرتفع", "متوسط", "محدود"],
    officialSource: "مسح القوى العاملة — وزارة التخطيط (cosit.gov.iq) ومنظمة العمل الدولية (ILO)",
    description:
      "يربط التخصص بالقطاعات الأعلى تشغيلاً في العراق: البناء والتشييد (16.3%)، التجارة والمبيعات (14.2%)، النفط والطاقة، والخدمات والاتصالات والتحول الرقمي.",
  },
  {
    indicator: "3. فرص العمل الحر والنقابي",
    values: ["متاح بامتياز نقابي", "عمل حر مستقل", "يعتمد على الوظيفة"],
    officialSource: "النقابات المهنية العراقية + هيئة الإحصاء ونظم المعلومات الجغرافية",
    description:
      "يميّز التخصصات التي تمنح خريجها هوية نقابية وامتياز ممارسة مهنة حرة مستقلة (عيادات، صيدليات، مكاتب هندسية أو قانونية أو محاسبية) أو عمل رقمي حر.",
  },
];

export const IRAQ_COVERAGE_MATRIX: IraqCoverageMatrixRow[] = [
  {
    infoType: "الجامعات الحكومية والأهلية والتقنية (127 مؤسسة)",
    primarySource: "وزارة التعليم العالي (mohesr.gov.iq) + بوابة التعليم الأهلي (pe-gate.org)",
    secondarySource: "وزارة التعليم العالي - إقليم كردستان (gov.krd/mhe-en)",
    format: "HTML / PDF",
  },
  {
    infoType: "الكليات والتخصصات الرئيسية المعتمدة",
    primarySource: "دليل الطالب للقبول المركزي (dirasat.mohesr.gov.iq)",
    secondarySource: "المواقع الرسمية للجامعات العراقية الـ 127",
    format: "PDF / HTML",
  },
  {
    infoType: "الخطط الدراسية ومسار بولونيا (Bologna Process)",
    primarySource: "مواقع الكليات + اللجان القطاعية في جهاز الإشراف والتقويم العلمي",
    secondarySource: "أدلة الوصف الأكاديمي (Bologna Process) في الجامعات العراقية",
    format: "PDF / HTML",
  },
  {
    infoType: "شروط القبول ومعدلات الحدود الدنيا والأقساط",
    primarySource: "دائرة الدراسات والتخطيط والمتابعة (dirasat.mohesr.gov.iq)",
    secondarySource: "نظام زانكولاين لإقليم كردستان (regayzanko.com) + بوابة الأهلي (pe-gate.org)",
    format: "PDF / HTML",
  },
  {
    infoType: "الاعتماد الأكاديمي والتصنيف العراقي (IRU)",
    primarySource: "جهاز الإشراف والتقويم العلمي + بوابة التعليم الأهلي (pe-gate.org)",
    secondarySource: "النقابات المهنية العراقية (شرط الانتماء القانوني)",
    format: "PDF / HTML",
  },
  {
    infoType: "البطالة والتشغيل ومسح القوى العاملة",
    primarySource: "هيئة الإحصاء ونظم المعلومات الجغرافية (cosit.gov.iq)",
    secondarySource: "منظمة العمل الدولية (ilo.org) + البنك الدولي (data.worldbank.org)",
    format: "Excel / PDF / CSV",
  },
  {
    infoType: "التخصصات المطلوبة والمشبعة والراكدة والتعيين المركزي",
    primarySource: "مجلس الخدمة العامة الاتحادي (fpsc.gov.iq) + وزارة التخطيط",
    secondarySource: "قانون التدرج الطبي رقم 6 لسنة 2000 وتعديلاته + مسح سوق العمل الخاص",
    format: "HTML / PDF",
  },
  {
    infoType: "النقابات وشروط مزاولة المهن وسلّم الرواتب",
    primarySource: "المواقع الرسمية للنقابات الخمس + قانون رواتب موظفي الدولة رقم 22 لسنة 2008",
    secondarySource: "الجريدة الرسمية العراقية (الوقائع العراقية)",
    format: "HTML / PDF",
  },
  {
    infoType: "الطلاب الوافدون ومعادلة الشهادات (ادرس في العراق)",
    primarySource: "دائرة البعثات والعلاقات الثقافية (scrd-gate.gov.iq) + (studyiniraq.scrd-gate.gov.iq)",
    secondarySource: "وزارة الخارجية العراقية (mofa.gov.iq) والملحقيات الثقافية",
    format: "HTML / PDF",
  },
];

export const IRAQ_OFFICIAL_SOURCES: IraqOfficialSource[] = [
  {
    id: "mohesr",
    name: "وزارة التعليم العالي والبحث العلمي العراقية",
    englishName: "Ministry of Higher Education & Scientific Research (MOHESR)",
    category: "التعليم العالي والقبول المركزي (الحكومة الاتحادية)",
    url: "https://mohesr.gov.iq/",
    dataFormat: "PDF / HTML",
    accessNote: "مجاني بالكامل دون تسجيل — موثوقية رسمية من الدرجة الأولى",
    extractedData:
      "قوائم الجامعات الحكومية والأهلية المعتمدة، ضوابط القبول المركزي والموازي والمسائي، وقرارات التخفيض السنوي للأجور الدراسية.",
    sectors: ["الجامعات الحكومية", "القبول المركزي", "الموازي والمسائي"],
  },
  {
    id: "dirasat",
    name: "بوابة القبول المركزي (دائرة الدراسات والتخطيط والمتابعة)",
    englishName: "Central Admission Portal — Dirasat",
    category: "التعليم العالي والقبول المركزي (الحكومة الاتحادية)",
    url: "https://dirasat.mohesr.gov.iq/",
    dataFormat: "PDF / HTML",
    accessNote: "الأدلة والحدود الدنيا مجانية بالكامل؛ الاستعلام الفردي يتطلب الرقم الامتحاني",
    extractedData:
      "دليل الطالب للقبول المركزي، الحدود الدنيا التاريخية لكافة الكليات والمعاهد الحكومية، وضوابط فروع السادس الإعدادي (العلمي، الأدبي، المهني).",
    sectors: ["الحدود الدنيا", "دليل الطالب", "السادس الإعدادي"],
  },
  {
    id: "pe-gate",
    name: "بوابة التعليم الجامعي الأهلي (دائرة التعليم الجامعي الأهلي)",
    englishName: "Private Higher Education Gate (PE-Gate)",
    category: "التعليم العالي والقبول المركزي (الحكومة الاتحادية)",
    url: "https://pe-gate.org/",
    dataFormat: "HTML / PDF",
    accessNote: "مجاني للتصفح — المرجع الرسمي الوحيد للاعتراف بالجامعات والكليات الأهلية",
    extractedData:
      "القائمة المعتمدة للجامعات والكليات الأهلية في العراق، التخصصات المرخصة صباحياً ومسائياً، الحدود الدنيا، والأجور الدراسية السنوية بالدينار العراقي.",
    sectors: ["الجامعات الأهلية", "الأقساط السنوية", "الاعتراف الوزاري"],
  },
  {
    id: "iru-supervision",
    name: "جهاز الإشراف والتقويم العلمي (التصنيف العراقي للجامعات IRU)",
    englishName: "Scientific Supervision & Evaluation Authority",
    category: "التعليم العالي والقبول المركزي (الحكومة الاتحادية)",
    url: "https://mohesr.gov.iq/ar/ministry-formations",
    dataFormat: "PDF / HTML",
    accessNote: "مجاني — موثوقية رسمية من الدرجة الأولى",
    extractedData:
      "التصنيف العراقي للجامعات (IRU)، أدلة ضمان الجودة والاعتماد الأكاديمي، واللجان القطاعية لتطبيق مسار بولونيا (Bologna Process).",
    sectors: ["ضمان الجودة", "التصنيف العراقي IRU", "مسار بولونيا"],
  },
  {
    id: "scrd-studyiniraq",
    name: "دائرة البعثات والعلاقات الثقافية ومبادرة «ادرس في العراق»",
    englishName: "Scholarships & Cultural Relations Directorate — Study in Iraq",
    category: "التعليم العالي والقبول المركزي (الحكومة الاتحادية)",
    url: "https://studyiniraq.scrd-gate.gov.iq/",
    secondaryUrl: "https://scrd-gate.gov.iq/",
    secondaryLabel: "بوابة معادلة الشهادات والجامعات الموصى بها",
    dataFormat: "HTML / PDF",
    accessNote: "مجاني للتصفح، ويتطلب إنشاء حساب للتقديم على المنح والمعادلة",
    extractedData:
      "شروط قبول الطلبة العرب والأجانب، مسارات المنح (المجانية، نصف المجانية، النفقة الخاصة)، وضوابط معادلة الشهادات غير العراقية.",
    sectors: ["الطلبة الوافدون", "المنح الدراسية", "معادلة الشهادات"],
  },
  {
    id: "mhe-krg",
    name: "وزارة التعليم العالي والبحث العلمي — حكومة إقليم كردستان",
    englishName: "Ministry of Higher Education — Kurdistan Regional Government (MHE-KRG)",
    category: "التعليم العالي في إقليم كردستان العراق",
    url: "https://gov.krd/mhe-en/",
    secondaryUrl: "https://regayzanko.com/",
    secondaryLabel: "بوابة القبول المركزي لإقليم كردستان (ZankoLine)",
    dataFormat: "HTML / PDF",
    accessNote: "الأدلة مفتوحة ومجانية؛ الاستعلام الفردي عبر زانكولاين يتطلب الرقم الامتحاني",
    extractedData:
      "قائمة الجامعات الحكومية الـ 14 والأهلية في أربيل والسليمانية ودهوك وحلبجة، أنظمة القبول (الصباحي، باراليل الموازي، والمسائي)، والحدود الدنيا.",
    sectors: ["إقليم كردستان", "نظام زانكولاين", "جامعات أربيل والسليمانية ودهوك"],
  },
  {
    id: "cosit",
    name: "هيئة الإحصاء ونظم المعلومات الجغرافية (وزارة التخطيط العراقية)",
    englishName: "Central Statistical Organization (COSIT)",
    category: "الإحصاءات الوطنية ومجلس الخدمة وسوق العمل",
    url: "https://cosit.gov.iq/ar/",
    dataFormat: "PDF / Excel",
    accessNote: "مجاني بالكامل دون تسجيل",
    extractedData:
      "المجموعة الإحصائية السنوية (فصل التعليم العالي وفصل القوى العاملة والبطالة)، أعداد الخريجين حسب الكلية، ومقارنة العرض الوظيفي.",
    sectors: ["إحصاءات الخريجين", "البطالة والعمالة", "سوق العمل"],
  },
  {
    id: "fpsc",
    name: "مجلس الخدمة العامة الاتحادي",
    englishName: "Federal Public Service Council (FPSC)",
    category: "الإحصاءات الوطنية ومجلس الخدمة وسوق العمل",
    url: "https://fpsc.gov.iq/",
    dataFormat: "HTML / PDF",
    accessNote: "مجاني — المرجع القانوني الحاسم للتوظيف الحكومي",
    extractedData:
      "التخصصات المشمولة بالتعيين المركزي، تعيين الأوائل وحملة الشهادات العليا، الاحتياج الوظيفي للوزارات، ورصد التخصصات ذات الفائض.",
    sectors: ["التعيين المركزي", "توظيف الأوائل", "الاحتياج الحكومي"],
  },
  {
    id: "molsa",
    name: "وزارة العمل والشؤون الاجتماعية العراقية (منصة مهن)",
    englishName: "Ministry of Labour & Social Affairs (MOLSA)",
    category: "الإحصاءات الوطنية ومجلس الخدمة وسوق العمل",
    url: "https://molsa.gov.iq/",
    dataFormat: "HTML / PDF",
    accessNote: "الإحصاءات العامة مفتوحة؛ التقديم للوظائف يتطلب تسجيلاً",
    extractedData:
      "المهن المطلوبة في القطاع الخاص العراقي، برامج التدريب المهني، قانون الضمان الاجتماعي للعمال، وبيانات الباحثين عن عمل.",
    sectors: ["القطاع الخاص", "التدريب المهني", "الضمان الاجتماعي"],
  },
  {
    id: "ima-iq",
    name: "نقابة الأطباء العراقيين",
    englishName: "Iraqi Medical Association (IMA)",
    category: "النقابات المهنية العراقية",
    url: "https://ima-iq.org/",
    dataFormat: "HTML / PDF",
    accessNote: "مجاني",
    extractedData: "ضوابط التسجيل النقابي للأطباء، كليات الطب المعترف بها، وامتيازات فتح العيادات الخاصة ومزاولة المهنة.",
    sectors: ["الطب البشري", "مزاولة المهنة"],
  },
  {
    id: "ieu-iq",
    name: "نقابة المهندسين العراقية",
    englishName: "Iraqi Engineers Union (IEU)",
    category: "النقابات المهنية العراقية",
    url: "https://ieu-iq.org/",
    dataFormat: "HTML / PDF",
    accessNote: "مجاني",
    extractedData: "تصنيف التخصصات الهندسية المعتمدة، شروط الانتماء النقابي، والمخصصات الهندسية (35% و50%) في مؤسسات الدولة.",
    sectors: ["الهندسة", "المخصصات الهندسية", "المكاتب الاستشارية"],
  },
  {
    id: "iraqipharm",
    name: "نقابة الصيادلة العراقيين",
    englishName: "Syndicate of Iraqi Pharmacists",
    category: "النقابات المهنية العراقية",
    url: "https://iraqipharm.org/",
    dataFormat: "HTML / PDF",
    accessNote: "مجاني",
    extractedData: "ضوابط الانتماء النقابي، شروط منح إجازات فتح الصيدليات والمذاخر الدوائية ومزاولة المهنة في العراق.",
    sectors: ["الصيدلة", "المذاخر والصيدليات"],
  },
  {
    id: "iraqbar",
    name: "نقابة المحامين العراقيين",
    englishName: "Iraqi Bar Association",
    category: "النقابات المهنية العراقية",
    url: "https://iraqbar.org/",
    dataFormat: "HTML / PDF",
    accessNote: "مجاني",
    extractedData: "شروط الانتماء لخريجي كليات القانون، درجات صلاحية المحاماة، ومتطلبات مزاولة العمل القانوني المستقل.",
    sectors: ["القانون", "المحاماة"],
  },
  {
    id: "iaaa",
    name: "نقابة المحاسبين والمدققين العراقيين",
    englishName: "Iraqi Union of Accountants & Auditors",
    category: "النقابات المهنية العراقية",
    url: "http://iaaa.org.iq/",
    dataFormat: "HTML / PDF",
    accessNote: "مجاني",
    extractedData: "شروط مزاولة مهنة المحاسبة وتدقيق الحسابات، والترقية المهنية لمراقبي الحسابات في القطاعين العام والخاص.",
    sectors: ["المحاسبة والتدقيق", "القطاع المالي"],
  },
  {
    id: "ilo-iraq",
    name: "منظمة العمل الدولية (ILO) — مكتب العراق",
    englishName: "International Labour Organization — Iraq",
    category: "المصادر الدولية الموثوقة (بيانات العراق)",
    url: "https://www.ilo.org/regions-and-countries/arab-states/iraq",
    dataFormat: "PDF / Excel",
    accessNote: "مجاني بالكامل",
    extractedData:
      "مسح القوى العاملة الوطني في العراق بالتعاون مع هيئة الإحصاء، فجوة المهارات، والقطاعات الاقتصادية الأعلى نمواً وتشغيلاً.",
    sectors: ["مسح القوى العاملة", "فجوة المهارات", "الأجور"],
  },
  {
    id: "worldbank-iraq",
    name: "البنك الدولي — بوابة بيانات العراق",
    englishName: "World Bank Open Data — Iraq",
    category: "المصادر الدولية الموثوقة (بيانات العراق)",
    url: "https://data.worldbank.org/country/iraq",
    dataFormat: "CSV / Excel / API",
    accessNote: "مجاني بالكامل",
    extractedData: "مؤشرات التعليم العالي، نمو القطاعات الاقتصادية غير النفطية، ومعدلات بطالة الشباب والخريجين في العراق.",
    sectors: ["الاقتصاد العراقي", "بطالة الشباب", "مؤشرات التعليم"],
  },
];
