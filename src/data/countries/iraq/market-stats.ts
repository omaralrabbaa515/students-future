/**
 * البيانات الرسمية لسوق العمل والقبول المركزي والأجور والرواتب في جمهورية العراق (2026)
 * المصادر الرسمية:
 * - وزارة التعليم العالي والبحث العلمي العراقية (mohesr.gov.iq / dirasat.mohesr.gov.iq)
 * - دائرة التعليم الجامعي الأهلي (pe-gate.org)
 * - وزارة التعليم العالي في إقليم كردستان (gov.krd/mhe-en / regayzanko.com)
 * - مجلس الخدمة العامة الاتحادي (fpsc.gov.iq)
 * - قانون رواتب موظفي الدولة رقم 22 لسنة 2008 المعدل + نقابة المهندسين العراقية (ieu-iq.org)
 * - هيئة الإحصاء ونظم المعلومات الجغرافية (cosit.gov.iq) + منظمة العمل الدولية (ILO Iraq)
 */

export interface IraqPrepBranch {
  id: string;
  name: string;
  systemNote: string;
  coreSubjects: string;
  eligibleColleges: string;
  admissionChannels: string;
}

export interface IraqAdmissionCutoff {
  university: string;
  sector: "حكومية اتحادية" | "تقنية اتحادية" | "حكومية - إقليم كردستان" | "أهلية معتمدة";
  governorate: string;
  majorName: string;
  slug: string;
  /** الحد الأدنى للقبول المركزي الصباحي (أو الحد الأدنى الوزاري للأهلي) */
  centralCutoff: number;
  /** الحد الأدنى التقريبي لقناة الموازي / الأهلي */
  parallelOrPrivateMin: number;
  /** القسط السنوي الرسمي بالموازي أو الأهلي بالدينار العراقي (د.ع) */
  annualTuitionIQD: string;
  status: "مطلوب" | "مشبع" | "راكد";
  govAppointment: "مشمول بالتعيين المركزي" | "تعيين حسب الحاجة" | "متوقف (فائض)";
}

export interface IraqSectorSalaryBenchmark {
  sector: string;
  /** الراتب الشهري التقديري لبداية المسار (شامل المخصصات) بالدينار العراقي */
  entrySalaryIQD: string;
  midCareerSalaryIQD: string;
  seniorSalaryIQD: string;
  govGradeNote: string;
  privateDemand: "مرتفع" | "متوسط" | "محدود";
  remotePotential: "مرتفع جداً" | "مرتفع" | "متوسط" | "نادر";
  topCertifications: string[];
}

export interface IraqFpsbSectorSummary {
  field: string;
  govStatus: "مشمول بالتعيين المركزي" | "تعيين حسب الحاجة" | "متوقف (فائض)";
  privateDemand: "مرتفع" | "متوسط" | "محدود";
  freelanceOption: string;
  demandedMajors: string[];
  saturatedOrSurplusMajors: string[];
  legalNote: string;
}

/** هيكلية فروع السادس الإعدادي العراقي بعد إلغاء تنويع الإحيائي والتطبيقي */
export const IRAQ_PREP_SYSTEM = {
  headline: "نظام السادس الإعدادي العراقي الموحّد (وزارة التربية + dirasat.mohesr.gov.iq)",
  summary:
    "اعتمدت وزارة التربية العراقية إلغاء تنويع التعليم (الإحيائي والتطبيقي) والعودة رسمياً إلى الفرع العلمي الموحد والفرع الأدبي والفروع المهنية، بالإضافة إلى نظام الصف الثاني عشر (ZankoLine) في إقليم كردستان.",
  scoringRules: [
    "يُحسب المعدل التنافسي من 100% (بمجموع 700 درجة للمواد السبع الأساسية في الفرع العلمي والأدبي).",
    "يُمنح خريج الدور الأول امتيازاً تنافسياً (درجة الدور الأول المضافة وفق ضوابط القبول المركزي السنوية) بينما يُحرم الدور الثاني من بعض امتيازات الإضافة.",
    "تُضاف نسبة من درجة اللغة الأجنبية الإضافية (مثل اللغة الفرنسية) إلى المجموع الكلي مما قد يرفع المعدل التنافسي فوق 100% في كليات الطب البشري.",
    "تتيح الجامعات الحكومية ثلاث قنوات رئيسية: القبول المركزي المجاني، التعليم الحكومي الخاص الصباحي (الموازي) بمعدل أقل وبأجور سنوية رسمية، والدراسة المسائية.",
  ],
  branches: [
    {
      id: "scientific",
      name: "الفرع العلمي (الموحّد)",
      systemNote: "حلّ محل فرعي الإحيائي والتطبيقي اعتباراً من العام الدراسي 2023-2024.",
      coreSubjects: "الرياضيات، الفيزياء، الكيمياء، الأحياء، اللغة العربية، اللغة الإنجليزية، التربية الإسلامية (والفرنسية لمدارسها).",
      eligibleColleges:
        "يفتح كافة كليات المجموعة الطبية (طب، أسنان، صيدلة، تمريض)، جميع أقسام الهندسة، تكنولوجيا المعلومات، العلوم، التقنيات الطبية والهندسية، إضافةً للقانون والإدارة والاقتصاد واللغات.",
      admissionChannels: "القبول المركزي (dirasat.mohesr.gov.iq)، الموازي، المسائي، والأهلي (pe-gate.org).",
    },
    {
      id: "literary",
      name: "الفرع الأدبي",
      systemNote: "المسار المخصص للعلوم الإنسانية والقانونية والإدارية والتربوية.",
      coreSubjects: "التاريخ، الجغرافيا، الاقتصاد، الرياضيات الأدبية، اللغة العربية، اللغة الإنجليزية، التربية الإسلامية.",
      eligibleColleges:
        "كليات القانون والعلوم السياسية، الإدارة والاقتصاد (المحاسبة، إدارة الأعمال، المالية)، الإعلام، اللغات والترجمة، الآداب، التربية والتربية الأساسية، والعلوم السياحية.",
      admissionChannels: "القبول المركزي، الموازي، المسائي، والجامعات الأهلية.",
    },
    {
      id: "vocational",
      name: "الفرع المهني (الصناعي، التجاري، الزراعي، الفنون التطبيقية، التمريض)",
      systemNote: "مسارات تطبيقية تؤهل مباشرة للكليات والمعاهد التقنية وبعض الكليات المناظرة للأوائل.",
      coreSubjects: "تتنوع حسب التخصص المهني (كهرباء، إلكترونيك، حاسوب، محاسبة تجارية، إنتاج زراعي، فنون، تمريض).",
      eligibleColleges:
        "الكليات والمعاهد التقنية في الجامعات التقنية الأربع (الوسطى، الجنوبية، الشمالية، الفرات الأوسط) وكليات الفنون والزراعة والتمريض والإدارة وفق قناة الأوائل والقبول المهني.",
      admissionChannels: "قناة القبول المهني المركزي، التعليم المسائي، والقبول الأهلي للتخصصات المناظرة.",
    },
    {
      id: "krg-12",
      name: "الصف الثاني عشر الإعدادي — إقليم كردستان (ZankoLine)",
      systemNote: "يُدار القبول المركزي عبر بوابة regayzanko.com التابعة لوزارة التعليم العالي في الإقليم (gov.krd/mhe-en).",
      coreSubjects: "المسار العلمي (زانستی) والمسار الأدبي (وێژەیی) باللغات الكردية والعربية والإنجليزية.",
      eligibleColleges:
        "جميع الجامعات الحكومية الـ 14 في أربيل والسليمانية ودهوك وحلبجة إضافة للجامعات الأهلية والأمريكية في الإقليم.",
      admissionChannels: "القبول العام (ZankoLine)، التعليم الموازي (Parallel)، والدراسة المسائية.",
    },
  ] as IraqPrepBranch[],
};

/**
 * عينات رسمية من الحدود الدنيا للقبول المركزي (2024-2025) والأجور السنوية للموازي والأهلي بالدينار العراقي
 * المصدر: دائرة الدراسات والتخطيط والمتابعة (dirasat.mohesr.gov.iq) + بوابة التعليم الأهلي (pe-gate.org)
 */
export const IRAQ_ADMISSIONS_DATA: IraqAdmissionCutoff[] = [
  {
    university: "جامعة بغداد",
    sector: "حكومية اتحادية",
    governorate: "بغداد",
    majorName: "الطب البشري",
    slug: "iq-human-medicine",
    centralCutoff: 100.89,
    parallelOrPrivateMin: 98.5,
    annualTuitionIQD: "9,000,000 د.ع (موازي قبل التخفيض) / مجاني مركزي",
    status: "مطلوب",
    govAppointment: "مشمول بالتعيين المركزي",
  },
  {
    university: "جامعة النهرين",
    sector: "حكومية اتحادية",
    governorate: "بغداد",
    majorName: "الطب البشري",
    slug: "iq-human-medicine",
    centralCutoff: 100.38,
    parallelOrPrivateMin: 98.0,
    annualTuitionIQD: "9,000,000 د.ع (موازي قبل التخفيض) / مجاني مركزي",
    status: "مطلوب",
    govAppointment: "مشمول بالتعيين المركزي",
  },
  {
    university: "جامعة الكوفة / جامعة كربلاء / جامعة البصرة",
    sector: "حكومية اتحادية",
    governorate: "النجف / كربلاء / البصرة",
    majorName: "الطب البشري",
    slug: "iq-human-medicine",
    centralCutoff: 99.6,
    parallelOrPrivateMin: 97.5,
    annualTuitionIQD: "9,000,000 د.ع (موازي قبل التخفيض) / مجاني مركزي",
    status: "مطلوب",
    govAppointment: "مشمول بالتعيين المركزي",
  },
  {
    university: "الجامعات الأهلية (التراث، الكفيل، المستقبل، البيان، العميد)",
    sector: "أهلية معتمدة",
    governorate: "بغداد / بابل / النجف / كربلاء",
    majorName: "الطب البشري (أهلي)",
    slug: "iq-human-medicine",
    centralCutoff: 95.0,
    parallelOrPrivateMin: 95.0,
    annualTuitionIQD: "10,000,000 – 15,000,000 د.ع سنوياً",
    status: "مطلوب",
    govAppointment: "تعيين حسب الحاجة",
  },
  {
    university: "الجامعات الحكومية العراقية (بغداد، المستنصرية، النهرين، البصرة، الموصل)",
    sector: "حكومية اتحادية",
    governorate: "عموم العراق",
    majorName: "الصيدلة",
    slug: "iq-pharmacy",
    centralCutoff: 98.5,
    parallelOrPrivateMin: 95.5,
    annualTuitionIQD: "7,000,000 د.ع (موازي) / 7.5 – 10 مليون (أهلي)",
    status: "مشبع",
    govAppointment: "تعيين حسب الحاجة",
  },
  {
    university: "الجامعات الحكومية العراقية",
    sector: "حكومية اتحادية",
    governorate: "عموم العراق",
    majorName: "طب الأسنان",
    slug: "iq-dentistry",
    centralCutoff: 98.8,
    parallelOrPrivateMin: 95.8,
    annualTuitionIQD: "7,500,000 د.ع (موازي) / 7.5 – 10 مليون (أهلي)",
    status: "مشبع",
    govAppointment: "تعيين حسب الحاجة",
  },
  {
    university: "جامعة بغداد / الكوفة / الموصل / التكنولوجية",
    sector: "حكومية اتحادية",
    governorate: "بغداد / النجف / نينوى",
    majorName: "هندسة العمارة",
    slug: "iq-architecture",
    centralCutoff: 95.5,
    parallelOrPrivateMin: 91.5,
    annualTuitionIQD: "3,000,000 د.ع (موازي) / 2.5 – 4 مليون (أهلي)",
    status: "مشبع",
    govAppointment: "متوقف (فائض)",
  },
  {
    university: "جامعة البصرة للنفط والغاز / بغداد / التكنولوجية",
    sector: "حكومية اتحادية",
    governorate: "البصرة / بغداد",
    majorName: "هندسة النفط والغاز",
    slug: "iq-petroleum-engineering",
    centralCutoff: 95.0,
    parallelOrPrivateMin: 91.0,
    annualTuitionIQD: "3,000,000 د.ع (موازي) / مجاني مركزي",
    status: "مطلوب",
    govAppointment: "تعيين حسب الحاجة",
  },
  {
    university: "الجامعات الحكومية (بغداد، البصرة، الموصل، الكوفة، بابل)",
    sector: "حكومية اتحادية",
    governorate: "عموم العراق",
    majorName: "التمريض",
    slug: "iq-nursing",
    centralCutoff: 92.5,
    parallelOrPrivateMin: 88.5,
    annualTuitionIQD: "2,250,000 د.ع (موازي) / 2.5 – 4.5 مليون (أهلي)",
    status: "مطلوب",
    govAppointment: "مشمول بالتعيين المركزي",
  },
  {
    university: "الجامعات التقنية الأربع (الوسطى، الجنوبية، الشمالية، الفرات الأوسط)",
    sector: "تقنية اتحادية",
    governorate: "بغداد / البصرة / نينوى / النجف",
    majorName: "التقنيات الصحية والطبية (تخدير، مختبرات، أشعة)",
    slug: "iq-medical-lab-tech",
    centralCutoff: 93.0,
    parallelOrPrivateMin: 89.0,
    annualTuitionIQD: "2,000,000 د.ع (موازي) / 2.5 – 4.5 مليون (أهلي)",
    status: "مشبع",
    govAppointment: "تعيين حسب الحاجة",
  },
  {
    university: "الجامعة التكنولوجية / جامعة تكنولوجيا المعلومات والاتصالات / النهرين",
    sector: "حكومية اتحادية",
    governorate: "بغداد",
    majorName: "الذكاء الاصطناعي وعلوم البيانات والأمن السيبراني",
    slug: "iq-ai-cybersecurity",
    centralCutoff: 88.0,
    parallelOrPrivateMin: 83.0,
    annualTuitionIQD: "2,500,000 د.ع (موازي) / 2.5 – 3.5 مليون (أهلي)",
    status: "مطلوب",
    govAppointment: "تعيين حسب الحاجة",
  },
  {
    university: "الجامعة التكنولوجية / جامعة بغداد / المستنصرية / البصرة",
    sector: "حكومية اتحادية",
    governorate: "عموم العراق",
    majorName: "هندسة الحاسوب وعلوم الحاسوب وهندسة البرمجيات",
    slug: "iq-computer-science",
    centralCutoff: 82.0,
    parallelOrPrivateMin: 77.0,
    annualTuitionIQD: "2,500,000 د.ع (موازي) / 2 – 3.5 مليون (أهلي)",
    status: "مطلوب",
    govAppointment: "تعيين حسب الحاجة",
  },
  {
    university: "الجامعات الحكومية والتقنية (متوسط كليات الهندسة)",
    sector: "حكومية اتحادية",
    governorate: "عموم العراق",
    majorName: "الهندسة المدنية والكهربائية والميكانيكية",
    slug: "iq-civil-engineering",
    centralCutoff: 84.4,
    parallelOrPrivateMin: 79.0,
    annualTuitionIQD: "2,500,000 د.ع (موازي) / 2.5 – 4 مليون (أهلي)",
    status: "مشبع",
    govAppointment: "متوقف (فائض)",
  },
  {
    university: "جامعة بغداد / المستنصرية / النهرين / البصرة / الكوفة",
    sector: "حكومية اتحادية",
    governorate: "عموم العراق",
    majorName: "القانون والحقوق",
    slug: "iq-law",
    centralCutoff: 80.0,
    parallelOrPrivateMin: 74.0,
    annualTuitionIQD: "1,500,000 د.ع (موازي) / 1.5 – 2.5 مليون (أهلي)",
    status: "مشبع",
    govAppointment: "متوقف (فائض)",
  },
  {
    university: "جامعة بغداد / المستنصرية / البصرة / الموصل / صلاح الدين",
    sector: "حكومية اتحادية",
    governorate: "عموم العراق",
    majorName: "المحاسبة والعلوم المالية والمصرفية وإدارة الأعمال",
    slug: "iq-accounting",
    centralCutoff: 70.0,
    parallelOrPrivateMin: 64.0,
    annualTuitionIQD: "1,500,000 د.ع (موازي) / 1.2 – 2.2 مليون (أهلي)",
    status: "مطلوب",
    govAppointment: "متوقف (فائض)",
  },
  {
    university: "جامعة بغداد / المستنصرية / الموصل / الكوفة / صلاح الدين",
    sector: "حكومية اتحادية",
    governorate: "عموم العراق",
    majorName: "اللغة الإنجليزية والترجمة",
    slug: "iq-english-translation",
    centralCutoff: 74.0,
    parallelOrPrivateMin: 68.0,
    annualTuitionIQD: "1,500,000 د.ع (موازي) / 1.2 – 2 مليون (أهلي)",
    status: "مطلوب",
    govAppointment: "متوقف (فائض)",
  },
  {
    university: "الجامعات الحكومية والأهلية (كليات التربية والآداب والعلوم الإنسانية)",
    sector: "حكومية اتحادية",
    governorate: "عموم العراق",
    majorName: "التخصصات التربوية والإنسانية العامة",
    slug: "iq-humanities-education",
    centralCutoff: 63.0,
    parallelOrPrivateMin: 55.0,
    annualTuitionIQD: "1,000,000 – 1,500,000 د.ع (موازي/أهلي)",
    status: "راكد",
    govAppointment: "متوقف (فائض)",
  },
  {
    university: "جامعات إقليم كردستان (صلاح الدين، هولير الطبية، السليمانية، دهوك، UKH)",
    sector: "حكومية - إقليم كردستان",
    governorate: "أربيل / السليمانية / دهوك",
    majorName: "قبول إقليم كردستان (ZankoLine + Parallel)",
    slug: "iq-ai-cybersecurity",
    centralCutoff: 85.0,
    parallelOrPrivateMin: 78.0,
    annualTuitionIQD: "مجاني (ZankoLine) / 2 – 8 مليون د.ع (Parallel حسب الكلية)",
    status: "مطلوب",
    govAppointment: "تعيين حسب الحاجة",
  },
];

/**
 * مؤشرات الرواتب والأجور الشهرية في جمهورية العراق بالدينار العراقي (د.ع)
 * استناداً إلى قانون رواتب موظفي الدولة رقم 22 لسنة 2008 المعدل (الدرجة السابعة اسمي 296,000 د.ع + المخصصات)
 * ومخصصات نقابة المهندسين (35% مقرات / 50% مواقع) ومسح القوى العاملة في العراق (COSIT + ILO)
 */
export const IRAQ_SALARY_BENCHMARKS: IraqSectorSalaryBenchmark[] = [
  {
    sector: "تكنولوجيا المعلومات، البرمجة، والذكاء الاصطناعي",
    entrySalaryIQD: "750,000 – 1,250,000 د.ع",
    midCareerSalaryIQD: "1,500,000 – 2,800,000 د.ع",
    seniorSalaryIQD: "3,000,000 – 5,500,000+ د.ع",
    govGradeNote: "الدرجة السابعة حكومياً (~600–750 ألف د.ع بالمخصصات)، وأعلى بكثير في شركات الاتصالات والبنوك والعمل عن بُعد.",
    privateDemand: "مرتفع",
    remotePotential: "مرتفع جداً",
    topCertifications: ["CS50x", "Full Stack Open", "Cisco Cybersecurity", "Google Data Analytics"],
  },
  {
    sector: "النفط والغاز والطاقة والبتروكيمياويات",
    entrySalaryIQD: "1,000,000 – 1,600,000 د.ع",
    midCareerSalaryIQD: "2,000,000 – 3,800,000 د.ع",
    seniorSalaryIQD: "4,000,000 – 7,500,000+ د.ع",
    govGradeNote: "مخصصات هندسية وموقعية وخطورة تصل 50% وأكثر في شركات التراخيص والحقول النفطية بالبصرة وكركوك وميسان.",
    privateDemand: "مرتفع",
    remotePotential: "نادر",
    topCertifications: ["HSE / OSHA Safety", "Project Management PMP", "Python for Engineering"],
  },
  {
    sector: "المجموعة الطبية والصحية والتمريض",
    entrySalaryIQD: "850,000 – 1,400,000 د.ع",
    midCareerSalaryIQD: "1,600,000 – 3,200,000 د.ع",
    seniorSalaryIQD: "3,500,000 – 8,000,000+ د.ع (مع العيادة الخاصة)",
    govGradeNote: "الراتب الحكومي يشمل مخصصات طبية وخطورة، مع دخل إضافي مرتفع للأطباء الاختصاص وأصحاب الصيدليات والعيادات.",
    privateDemand: "مرتفع",
    remotePotential: "نادر",
    topCertifications: ["WHO Infection Prevention", "Healthcare Management", "Medical Data Analysis"],
  },
  {
    sector: "الهندسة والإنشاءات والبنية التحتية",
    entrySalaryIQD: "600,000 – 1,000,000 د.ع",
    midCareerSalaryIQD: "1,250,000 – 2,400,000 د.ع",
    seniorSalaryIQD: "2,800,000 – 5,000,000 د.ع",
    govGradeNote: "الاسمي للدرجة السابعة 296,000 د.ع + مخصصات شهادة 45% + مخصصات هندسية 35% (مقر) أو 50% (موقع/مشروع).",
    privateDemand: "متوسط",
    remotePotential: "متوسط",
    topCertifications: ["BIM & AutoCAD", "PMP Foundations", "Renewable Energy Basics"],
  },
  {
    sector: "الأعمال، المحاسبة، المصارف، والتسويق الرقمي",
    entrySalaryIQD: "550,000 – 950,000 د.ع",
    midCareerSalaryIQD: "1,200,000 – 2,300,000 د.ع",
    seniorSalaryIQD: "2,500,000 – 4,800,000 د.ع",
    govGradeNote: "طلب نشط جداً في المصارف الأهلية، شركات الدفع الإلكتروني (زين كاش/سوبر كي)، والشركات التجارية والمقاولات.",
    privateDemand: "مرتفع",
    remotePotential: "مرتفع",
    topCertifications: ["Financial Accounting", "Excel & Power BI", "Digital Marketing"],
  },
  {
    sector: "القانون والمحاماة واللغات والترجمة والإعلام",
    entrySalaryIQD: "500,000 – 850,000 د.ع",
    midCareerSalaryIQD: "1,000,000 – 2,000,000 د.ع",
    seniorSalaryIQD: "2,200,000 – 4,500,000+ د.ع (محاماة شركات/ترجمة دولية)",
    govGradeNote: "المحاماة والترجمة تعتمد بقوة على العمل النقابي والمكاتب الخاصة والمنظمات الدولية والشركات الأجنبية العاملة بالعراق.",
    privateDemand: "متوسط",
    remotePotential: "مرتفع",
    topCertifications: ["Contract & Commercial Law", "Business English", "Content & SEO"],
  },
];

/** ملخص واقع التعيين الحكومي والفائض حسب مجلس الخدمة العامة الاتحادي (fpsc.gov.iq) */
export const IRAQ_FPSB_METRICS: IraqFpsbSectorSummary[] = [
  {
    field: "الطب البشري والتمريض الجامعي",
    govStatus: "مشمول بالتعيين المركزي",
    privateDemand: "مرتفع",
    freelanceOption: "متاح بامتياز نقابي (عيادات ومراكز تخصصية)",
    demandedMajors: ["الطب البشري", "التمريض الجامعي", "الطب الطارئ والتخدير السريري"],
    saturatedOrSurplusMajors: ["التوسع الكبير في خريجي الكليات الأهلية رفع المنافسة على التدرج"],
    legalNote: "يخضع لقانون التدرج الطبي رقم 6 لسنة 2000 وتعديلاته ومخصصات الموازنة الاتحادية عبر مجلس الخدمة.",
  },
  {
    field: "طب الأسنان والصيدلة والتقنيات الصحية",
    govStatus: "تعيين حسب الحاجة",
    privateDemand: "متوسط",
    freelanceOption: "متاح بامتياز نقابي (فتح صيدلية/عيادة/مختبر أهلي)",
    demandedMajors: ["الصيدلة الصناعية والسريرية", "الأشعة والسونار", "البصريات والأطراف الصناعية"],
    saturatedOrSurplusMajors: ["طب الأسنان العام", "المختبرات الطبية", "الصيدلة العامة (فائض خريجين)"],
    legalNote: "أدى التوسع الهائل في الكليات الأهلية إلى فائض كبير وتوجه الدولة لتقييد التعيين المركزي وفق الحاجة الفعلية للموازنة.",
  },
  {
    field: "تكنولوجيا المعلومات، الذكاء الاصطناعي، والأمن السيبراني",
    govStatus: "تعيين حسب الحاجة",
    privateDemand: "مرتفع",
    freelanceOption: "عمل حر مستقل (محلي ودولي عن بُعد)",
    demandedMajors: ["الأمن السيبراني", "الذكاء الاصطناعي وعلم البيانات", "هندسة البرمجيات", "هندسة الشبكات والاتصالات"],
    saturatedOrSurplusMajors: ["الحاسوب النظري بدون مشاريع تطبيقية"],
    legalNote: "الأعلى نمواً في القطاع الخاص العراقي (المصارف، شركات الدفع الإلكتروني، الاتصالات، والتحول الرقمي الحكومي).",
  },
  {
    field: "الهندسة والنفط والطاقة",
    govStatus: "متوقف (فائض)",
    privateDemand: "متوسط",
    freelanceOption: "متاح بامتياز نقابي (هوية نقابة المهندسين والمكاتب الاستشارية)",
    demandedMajors: ["هندسة النفط والغاز", "هندسة الأجهزة الطبية", "الطاقة المتجددة", "الهندسة الكيمياوية والصناعية"],
    saturatedOrSurplusMajors: ["الهندسة المدنية العامة", "الهندسة الكهربائية التقليدية", "الهندسة الميكانيكية العامة"],
    legalNote: "التعيين الحكومي شبه متوقف عدا الأوائل وحملة الشهادات العليا، والفرصة الحقيقية في قطاع البناء والتشييد (16.3% من العمالة) وشركات النفط.",
  },
  {
    field: "الإدارة والاقتصاد، المحاسبة، والقانون",
    govStatus: "متوقف (فائض)",
    privateDemand: "مرتفع",
    freelanceOption: "متاح بامتياز نقابي (نقابة المحامين / نقابة المحاسبين)",
    demandedMajors: ["المحاسبة وتدقيق الحسابات", "العلوم المالية والمصرفية", "التسويق الرقمي وسلاسل الإمداد", "القانون التجاري والشركات"],
    saturatedOrSurplusMajors: ["إدارة الأعمال العامة بدون مهارات رقمية", "الإدارة العامة"],
    legalNote: "لا يوجد تعيين مركزي؛ لكن قطاع التجارة والمبيعات (14.2% من العمالة) والمصارف الأهلية يخلق طلباً مستمراً على الكفاءات العملية.",
  },
  {
    field: "التربية والآداب والعلوم الإنسانية والزراعة التقليدية",
    govStatus: "متوقف (فائض)",
    privateDemand: "محدود",
    freelanceOption: "يعتمد على الوظيفة (باستثناء اللغات والترجمة والإعلام الرقمي)",
    demandedMajors: ["اللغة الإنجليزية والترجمة", "الإعلام الرقمي", "التربية الخاصة"],
    saturatedOrSurplusMajors: ["التاريخ", "الجغرافيا", "علم الاجتماع", "الفلسفة", "اللغة العربية العامة"],
    legalNote: "أعلى فائض في أعداد الخريجين مقابل الدرجات الحكومية؛ يتطلب دمجه مع مهارات رقمية أو تعليم خاص أو لغات.",
  },
];
