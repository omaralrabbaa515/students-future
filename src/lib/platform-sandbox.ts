import { useEffect, useMemo, useState } from "react";
import type { Course, CourseCategory } from "@/data/certifications";
import type { Major, MarketClassification, RiskLevel } from "@/data/majors";
import type { University, UniversityRegion, UniversityType } from "@/data/universities";

export type SandboxItemStatus = "testing" | "published";

export type SandboxItemType =
  | "announcement"
  | "course"
  | "major"
  | "university"
  | "custom_card";

export interface SandboxItem {
  id: string;
  type: SandboxItemType;
  status: SandboxItemStatus;
  createdAt: string;
  updatedAt: string;
  isLiveDraft?: boolean;

  // Common fields
  title: string;
  subtitle?: string;
  summary: string;

  // Announcement / Custom Card fields
  tone?: "brand" | "emerald" | "amber";
  ctaLabel?: string;
  ctaHref?: string;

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

export function readSandboxItemsLocal(): SandboxItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(SANDBOX_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SandboxItem[]) : [];
  } catch {
    return [];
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

export function detectIsSandboxPreviewFrame(): boolean {
  if (typeof window === "undefined") return false;
  try {
    if (window.name && window.name.startsWith("sf_sandbox_preview")) {
      return true;
    }
    const sp = new URLSearchParams(window.location.search);
    return sp.get("sandbox_preview") === "1";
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
  const [items, setItems] = useState<SandboxItem[]>([]);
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

    // جلب أي عناصر منشورة محفوظة على الخادم ومزامنتها
    void fetch("/api/sandbox")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { items?: SandboxItem[] } | null) => {
        if (data && Array.isArray(data.items) && data.items.length > 0) {
          const local = readSandboxItemsLocal();
          if (local.length === 0) {
            localStorage.setItem(SANDBOX_STORAGE_KEY, JSON.stringify(data.items));
            setItems(data.items);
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
export function sandboxItemToCourse(item: SandboxItem): Course & { _sandboxStatus?: SandboxItemStatus; _isDraft?: boolean } {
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
export function sandboxItemToMajor(item: SandboxItem): Major & { _sandboxStatus?: SandboxItemStatus; _isDraft?: boolean } {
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
