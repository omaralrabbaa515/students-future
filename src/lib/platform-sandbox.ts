import { useEffect, useMemo, useState } from "react";
import type { Course, CourseCategory } from "@/data/certifications";
import type { Major, MarketClassification, RiskLevel } from "@/data/majors";
import type { University, UniversityRegion, UniversityType } from "@/data/universities";

export type SandboxItemStatus = "testing" | "published";

export type SandboxItemType =
  | "announcement"
  | "custom_card"
  | "country_file"
  | "course"
  | "major"
  | "university";

export interface SandboxCountrySection {
  heading: string;
  body: string;
  highlights?: string[];
}

export interface SandboxCountryTrack {
  trackName: string;
  mappedJordanFields: string[];
  details: string;
}

export interface SandboxItem {
  id: string;
  type: SandboxItemType;
  status: SandboxItemStatus;
  createdAt: string;
  updatedAt: string;
  isLiveDraft?: boolean;
  isSeeded?: boolean;

  // Common fields
  title: string;
  subtitle?: string;
  summary: string;

  // Announcement / Custom Card fields
  tone?: "brand" | "emerald" | "amber";
  ctaLabel?: string;
  ctaHref?: string;

  // Country File fields (جاهز لاستقبال ملفات الدول واختبارها ثم إظهارها رسمياً)
  countryName?: string;
  certificateName?: string;
  countryCategory?: 1 | 2 | 3 | 4;
  calculationRule?: string;
  equivalencyDocStatus?: string;
  tracksSummary?: string;
  countryTracks?: SandboxCountryTrack[];
  countrySections?: SandboxCountrySection[];
  specialNotes?: string;

  // Course fields
  courseCategory?: CourseCategory;
  provider?: string;
  url?: string;
  howToGet?: string;
  beneficiaryFields?: string;

  // Major fields
  majorField?: string;
  classification?: MarketClassification;
  employmentRate?: string;
  risk?: RiskLevel;
  publicUnis?: string;
  privateUnis?: string;
  accreditation?: string;

  // University fields
  englishName?: string;
  uniType?: UniversityType;
  region?: UniversityRegion;
  city?: string;
  flagshipColleges?: string;
}

/**
 * مصفوفة جاهزة لاستقبال ملفات الدول أو التحديثات المبرمجة بوضع "testing" (قيد الاختبار)
 * ليتم فحصها ومعاينتها بالمناظير الثلاثة داخل لوحة الإدارة قبل ضغط زر "إظهار".
 */
export const SEEDED_SANDBOX_ITEMS: SandboxItem[] = [
  {
    id: "seeded-country-iraq-2026",
    type: "country_file",
    status: "testing",
    isSeeded: true,
    createdAt: "2026-11-29T01:40:00.000Z",
    updatedAt: "2026-11-29T01:40:00.000Z",
    title: "منظومة جمهورية العراق الكاملة 🇮🇶 (127 جامعة + 16 مصدراً رسمياً + المؤشر المركّب)",
    subtitle: "نسخة دولة العراق المستقلة بالكامل عن الأردن (عدا بنك الـ 481 دورة مجانية)",
    summary:
      "تشمل جميع الجامعات والكليات العراقية المعتمدة (35 حكومية وتقنية اتحادية + 14 حكومية في إقليم كردستان + 78 أهلية)، دليل التخصصات بالمؤشر المركّب الثلاثي، الحدود الدنيا والأقساط والرواتب بالدينار العراقي، المستشار الذكي العراقي، ومرشد «ادرس في العراق».",
    countryName: "جمهورية العراق",
    certificateName: "الشهادة الإعدادية العراقية (السادس الإعدادي: علمي، أدبي، مهني) + الصف 12 بإقليم كردستان",
    countryCategory: 1,
    calculationRule: "المعدل من 100% (المجموع من 700 درجة للمواد الأساسية + امتيازات الدور الأول واللغة الفرنسية) في القبول المركزي.",
    equivalencyDocStatus: "مرشد الطلبة الوافدين «ادرس في العراق» (studyiniraq.scrd-gate.gov.iq) ودائرة البعثات (scrd-gate.gov.iq).",
    tracksSummary: "الفرع العلمي الموحّد، الفرع الأدبي، الفروع المهنية، ونظام ZankoLine في إقليم كردستان.",
    specialNotes:
      "عند الضغط على «إظهار رسمي» لهذا العنصر، ينفتح مبدّل الدول في الشريط العلوي لجميع الطلبة لتصفح كامل المنصة بنسخة جمهورية العراق 🇮🇶.",
  },
];

export const SANDBOX_STORAGE_KEY = "sf_platform_sandbox_items_v1";
export const SANDBOX_DRAFT_KEY = "sf_platform_sandbox_draft_v1";
const SANDBOX_CHANNEL_NAME = "sf_platform_sandbox_sync_v1";

function notifySandboxListeners() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event("sf-sandbox-local-change"));
  try {
    const bc = new BroadcastChannel(SANDBOX_CHANNEL_NAME);
    bc.postMessage({ type: "SANDBOX_UPDATED", ts: Date.now() });
    bc.close();
  } catch {
    // BroadcastChannel not supported in older environments
  }
}

export function mergeSeededWithLocal(stored: SandboxItem[]): SandboxItem[] {
  if (SEEDED_SANDBOX_ITEMS.length === 0) return stored;
  const byId = new Map<string, SandboxItem>();
  for (const item of stored) {
    byId.set(item.id, item);
  }
  const merged = [...stored];
  for (const seeded of SEEDED_SANDBOX_ITEMS) {
    if (!byId.has(seeded.id)) {
      merged.unshift({ ...seeded, isSeeded: true });
    }
  }
  return merged;
}

export function readSandboxItemsLocal(): SandboxItem[] {
  if (typeof window === "undefined") return SEEDED_SANDBOX_ITEMS;
  try {
    const raw = localStorage.getItem(SANDBOX_STORAGE_KEY);
    if (!raw) return mergeSeededWithLocal([]);
    const parsed = JSON.parse(raw);
    const list = Array.isArray(parsed) ? (parsed as SandboxItem[]) : [];
    return mergeSeededWithLocal(list);
  } catch {
    return mergeSeededWithLocal([]);
  }
}

export function readSandboxLiveDraft(): SandboxItem | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(SANDBOX_DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SandboxItem | null;
    if (parsed && parsed.title && parsed.title.trim()) {
      return { ...parsed, isLiveDraft: true };
    }
    return null;
  } catch {
    return null;
  }
}

export function writeSandboxLiveDraft(draft: SandboxItem | null) {
  if (typeof window === "undefined") return;
  try {
    if (!draft || !draft.title.trim()) {
      localStorage.removeItem(SANDBOX_DRAFT_KEY);
    } else {
      localStorage.setItem(
        SANDBOX_DRAFT_KEY,
        JSON.stringify({ ...draft, isLiveDraft: true }),
      );
    }
    notifySandboxListeners();
  } catch {
    // ignore quota errors
  }
}

export async function saveSandboxItems(items: SandboxItem[]): Promise<void> {
  if (typeof window !== "undefined") {
    localStorage.setItem(SANDBOX_STORAGE_KEY, JSON.stringify(items));
    notifySandboxListeners();
    try {
      await fetch("/api/sandbox", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      });
    } catch {
      // Safe fallback to localStorage if server sync is offline
    }
  }
}

/**
 * التحقق مما إذا كانت الصفحة الحالية تعمل داخل إطار المعاينة الحية المعزول (Sandbox Preview).
 * نعتمد على window.name (الذي يبقى ثابتاً حتى لو تنقل المشرف بين صفحات المعاينة أو سجل خروجاً داخلها)
 * بالإضافة إلى معامل الرابط sandbox_preview=1.
 */
export function detectIsSandboxPreviewFrame(): boolean {
  if (typeof window === "undefined") return false;
  try {
    if (window.name && window.name.startsWith("sf_sandbox_preview")) {
      return true;
    }
    const sp = new URLSearchParams(window.location.search);
    if (sp.get("sandbox_preview") === "1") {
      // تثبيت الاسم على النافذة الفرعية لضمان بقاء العزل التام طوال التصفح داخل المعاينة
      try {
        if (window.self !== window.top && !window.name) {
          window.name = "sf_sandbox_preview_frame";
        }
      } catch {
        // ignore cross-origin check
      }
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

/**
 * خطاف قراءة عناصر بيئة اختبار المنصة:
 * - للطلاب والزوار العاديين: يُرجع حصراً العناصر ذات الحالة "published" (المعتمدة رسمياً للظهور).
 * - داخل شاشة المعاينة الحية للمشرف (Desktop / iPad / Phone): يُرجع العناصر المنشورة + عناصر "قيد الاختبار" + المسودة الحية أثناء الكتابة.
 */
export function usePlatformSandbox() {
  const [items, setItems] = useState<SandboxItem[]>(SEEDED_SANDBOX_ITEMS);
  const [liveDraft, setLiveDraft] = useState<SandboxItem | null>(null);
  const [isPreviewFrame, setIsPreviewFrame] = useState(false);

  useEffect(() => {
    const preview = detectIsSandboxPreviewFrame();
    setIsPreviewFrame(preview);

    const refreshFromLocal = () => {
      setItems(readSandboxItemsLocal());
      setLiveDraft(preview ? readSandboxLiveDraft() : null);
    };

    refreshFromLocal();

    void fetch("/api/sandbox")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { items?: SandboxItem[] } | null) => {
        if (data && Array.isArray(data.items) && data.items.length > 0) {
          const localRaw = localStorage.getItem(SANDBOX_STORAGE_KEY);
          if (!localRaw) {
            const merged = mergeSeededWithLocal(data.items);
            localStorage.setItem(SANDBOX_STORAGE_KEY, JSON.stringify(merged));
            setItems(merged);
          }
        }
      })
      .catch(() => {
        // ignore network errors
      });

    const onStorage = (e: StorageEvent) => {
      if (e.key === SANDBOX_STORAGE_KEY || e.key === SANDBOX_DRAFT_KEY || e.key === null) {
        refreshFromLocal();
      }
    };

    window.addEventListener("storage", onStorage);
    window.addEventListener("sf-sandbox-local-change", refreshFromLocal);

    let bc: BroadcastChannel | null = null;
    try {
      bc = new BroadcastChannel(SANDBOX_CHANNEL_NAME);
      bc.onmessage = () => refreshFromLocal();
    } catch {
      bc = null;
    }

    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("sf-sandbox-local-change", refreshFromLocal);
      bc?.close();
    };
  }, []);

  const visibleItems = useMemo(() => {
    const base = isPreviewFrame
      ? items
      : items.filter((item) => item.status === "published");

    if (isPreviewFrame && liveDraft) {
      const filtered = base.filter((x) => x.id !== liveDraft.id);
      return [liveDraft, ...filtered];
    }
    return base;
  }, [items, liveDraft, isPreviewFrame]);

  return {
    allItems: items,
    visibleItems,
    isPreviewFrame,
  };
}

/** تحويل عنصر دورة من بيئة الاختبار إلى نموذج Course المعتمد في صفحة الدورات */
export function sandboxItemToCourse(
  item: SandboxItem,
): Course & { _sandboxStatus?: SandboxItemStatus; _isDraft?: boolean } {
  const fieldsArr = (item.beneficiaryFields || "جميع التخصصات ذات الصلة")
    .split(/[،,]/)
    .map((s) => s.trim())
    .filter(Boolean);

  return {
    id: item.id,
    title: item.title,
    provider: item.provider?.trim() || "منصة معتمدة",
    url: item.url?.trim() || "https://www.edraak.org",
    category: item.courseCategory || "دورات التكنولوجيا والذكاء الاصطناعي",
    summary: item.summary || "دورة تدريبية مجانية معتمدة لتعزيز المهارات العملية.",
    howToGet:
      item.howToGet?.trim() ||
      "التسجيل مجاناً عبر الرابط الرسمي وإتمام متطلبات الدورة للحصول على الشهادة.",
    fields: fieldsArr.length > 0 ? fieldsArr : ["تطوير المهارات المهنية"],
    _sandboxStatus: item.status,
    _isDraft: item.isLiveDraft,
  };
}

/** تحويل عنصر تخصص من بيئة الاختبار إلى نموذج Major المعتمد في دليل التخصصات */
export function sandboxItemToMajor(
  item: SandboxItem,
): Major & { _sandboxStatus?: SandboxItemStatus; _isDraft?: boolean } {
  const pubList = (item.publicUnis || "الجامعة الأردنية، جامعة العلوم والتكنولوجيا")
    .split(/[،,]/)
    .map((s) => s.trim())
    .filter(Boolean);
  const privList = (item.privateUnis || "جامعة الأميرة سمية للتكنولوجيا، جامعة العلوم التطبيقية")
    .split(/[،,]/)
    .map((s) => s.trim())
    .filter(Boolean);

  return {
    slug: item.id,
    name: item.title,
    field: item.majorField || "كليات تكنولوجيا المعلومات والذكاء الاصطناعي",
    classification: item.classification || "مطلوب",
    employmentRate: item.employmentRate || "82% – 90%",
    risk: item.risk || "منخفض",
    summary: item.summary || "تخصص أكاديمي حديث يواكب متطلبات سوق العمل المحلي والإقليمي.",
    publicUniversities: pubList,
    privateUniversities: privList,
    accreditation: item.accreditation || "اعتماد هيئة اعتماد مؤسسات التعليم العالي وضمان جودتها (HEAC)",
    trainingNotes: "يتضمن تدريباً عملياً ومشاريع تطبيقية حديثة.",
    automation: {
      exposure: "منخفض",
      note: "يركز على المهارات التحليلية والتطبيقية المدعومة بالذكاء الاصطناعي.",
    },
    certificationIds: [],
    alternatives: [],
    _sandboxStatus: item.status,
    _isDraft: item.isLiveDraft,
  };
}

/** تحويل عنصر جامعة من بيئة الاختبار إلى نموذج University المعتمد في مستكشف الجامعات */
export function sandboxItemToUniversity(
  item: SandboxItem,
): University & { _sandboxStatus?: SandboxItemStatus; _isDraft?: boolean } {
  const colleges = (item.flagshipColleges || "كلية تكنولوجيا المعلومات، كلية الهندسة، كلية الأعمال")
    .split(/[،,]/)
    .map((s) => s.trim())
    .filter(Boolean);

  return {
    id: item.id,
    name: item.title,
    englishName: item.englishName || "Jordanian Accredited University",
    type: item.uniType || "حكومية",
    establishedYear: 2026,
    location: {
      city: item.city || "عمّان",
      region: item.region || "الوسط",
    },
    website: item.url || "https://mohe.gov.jo",
    rankingSummary: item.subtitle || "معتمدة رسمياً من وزارة التعليم العالي وهيئة الاعتماد الأردنية",
    overview: item.summary || "مؤسسة تعليم عالي أردنية معتمدة تقدم برامج أكاديمية وتطبيقية حديثة.",
    uniqueAdvantages: [
      item.summary || "برامج أكاديمية مواكبة لسوق العمل الحديث",
      "بيئة تعليمية وتدريبية متطورة ومختبرات حديثة",
    ],
    flagshipColleges: colleges,
    internationalAccreditations: [
      item.accreditation || "هيئة اعتماد مؤسسات التعليم العالي وضمان جودتها (HEAC)",
    ],
    trainingFacilities: "مختبرات تخصصية ومراكز ريادة أعمال وتدريب ميداني.",
    advisorRecommendation: "خيار مناسب للطلبة الباحثين عن بيئة تطبيقية حديثة وتخصصات عصرية.",
    sourcesUsed: ["وزارة التعليم العالي والبحث العلمي الأردنية (MOHE)", "هيئة الاعتماد (HEAC)"],
    _sandboxStatus: item.status,
    _isDraft: item.isLiveDraft,
  };
}
