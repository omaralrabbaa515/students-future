import { useEffect, useMemo, useRef, useState } from "react";
import {
  Monitor,
  Tablet,
  Smartphone,
  Columns3,
  Eye,
  EyeOff,
  FlaskConical,
  Rocket,
  PlusCircle,
  Trash2,
  Edit3,
  RotateCw,
  Maximize2,
  Minimize2,
  CheckCircle2,
  Sparkles,
  Megaphone,
  Award,
  GraduationCap,
  Building2,
  LayoutGrid,
  ExternalLink,
  Globe2,
  ShieldCheck,
} from "lucide-react";

import { courseCategories, type CourseCategory } from "@/data/certifications";
import { majorFields, type MarketClassification, type RiskLevel } from "@/data/majors";
import type { UniversityRegion, UniversityType } from "@/data/universities";
import {
  readSandboxItemsLocal,
  saveSandboxItems,
  writeSandboxLiveDraft,
  type SandboxItem,
  type SandboxItemStatus,
  type SandboxItemType,
} from "@/lib/platform-sandbox";

type ViewportMode = "desktop" | "ipad" | "phone" | "triple";

const PREVIEW_PAGES = [
  { label: "🇮🇶 معاينة العراق كاملة", path: "/?country=iq" },
  { label: "الصفحة الرئيسية", path: "/" },
  { label: "مرشد الطلبة الوافدين (الدول)", path: "/international-guide" },
  { label: "دليل التخصصات", path: "/majors" },
  { label: "استكشاف الجامعات", path: "/universities" },
  { label: "مختبر المقارنة", path: "/compare" },
  { label: "المستشار الذكي", path: "/advisor" },
  { label: "الدورات المجانية", path: "/certifications" },
  { label: "المصادر الرسمية", path: "/sources" },
] as const;

const ITEM_TYPE_META: {
  id: SandboxItemType;
  label: string;
  defaultPage: string;
  icon: typeof Megaphone;
  desc: string;
}[] = [
  {
    id: "country_file",
    label: "ملف دولة / شهادة دولة 🌍",
    defaultPage: "/international-guide",
    icon: Globe2,
    desc: "إضافة ملف دولة أو نظام شهادة ثانوية ومراجعته في مرشد الطلبة الوافدين قبل نشره للطلاب",
  },
  {
    id: "announcement",
    label: "شريط إعلان / تنبيه عام",
    defaultPage: "/",
    icon: Megaphone,
    desc: "شريط علوي يظهر أعلى جميع صفحات المنصة لتنبيه الطلاب",
  },
  {
    id: "custom_card",
    label: "بطاقة أو قسم بالرئيسية",
    defaultPage: "/",
    icon: LayoutGrid,
    desc: "بطاقة معلوماتية بارزة تُعرض في الصفحة الرئيسية للمنصة",
  },
  {
    id: "course",
    label: "دورة مجانية معتمدة",
    defaultPage: "/certifications",
    icon: Award,
    desc: "دورة تدريبية جديدة تُضاف إلى قسمها في بنك الدورات المجانية",
  },
  {
    id: "major",
    label: "تخصص جامعي جديد",
    defaultPage: "/majors",
    icon: GraduationCap,
    desc: "تخصص أكاديمي جديد مع مؤشرات التشغيل والخطر في دليل التخصصات",
  },
  {
    id: "university",
    label: "جامعة / ميزة جامعية",
    defaultPage: "/universities",
    icon: Building2,
    desc: "إضافة جامعة أو برنامج جامعي في مستكشف الجامعات الأردنية",
  },
];

export function AdminSandboxStudio() {
  const [items, setItems] = useState<SandboxItem[]>([]);
  const [statusFilter, setStatusFilter] = useState<"all" | SandboxItemStatus>("all");

  // Viewport & Live Preview Controls
  const [viewport, setViewport] = useState<ViewportMode>("desktop");
  const [ipadLandscape, setIpadLandscape] = useState(false);
  const [previewPath, setPreviewPath] = useState<string>("/international-guide");
  const [iframeReloadKey, setIframeReloadKey] = useState(0);
  const [isFullscreenPreview, setIsFullscreenPreview] = useState(false);
  const [liveTypingSync, setLiveTypingSync] = useState(true);

  // Form State for Adding / Editing Item
  const [editingId, setEditingId] = useState<string | null>(null);
  const [itemType, setItemType] = useState<SandboxItemType>("country_file");
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("تحديث معتمد 2026");
  const [summary, setSummary] = useState("");
  const [tone, setTone] = useState<"brand" | "emerald" | "amber">("brand");
  const [ctaLabel, setCtaLabel] = useState("");
  const [ctaHref, setCtaHref] = useState("");

  // Country File specific fields
  const [countryName, setCountryName] = useState("");
  const [certificateName, setCertificateName] = useState("");
  const [calculationRule, setCalculationRule] = useState("");
  const [equivalencyDocStatus, setEquivalencyDocStatus] = useState("");
  const [tracksSummary, setTracksSummary] = useState("");
  const [specialNotes, setSpecialNotes] = useState("");

  // Course-specific fields
  const [courseCategory, setCourseCategory] = useState<CourseCategory>(
    courseCategories[2] ?? "دورات التكنولوجيا والذكاء الاصطناعي",
  );
  const [provider, setProvider] = useState("Google / Edraak");
  const [url, setUrl] = useState("https://www.edraak.org");
  const [howToGet, setHowToGet] = useState(
    "التسجيل مجاناً وإتمام الوحدات التدريبية للحصول على شهادة إتمام رقمية.",
  );
  const [beneficiaryFields, setBeneficiaryFields] = useState("علوم الحاسوب، الذكاء الاصطناعي");

  // Major-specific fields
  const [majorField, setMajorField] = useState<string>(
    majorFields[2] ?? "كليات تكنولوجيا المعلومات والذكاء الاصطناعي",
  );
  const [classification, setClassification] = useState<MarketClassification>("مطلوب");
  const [employmentRate, setEmploymentRate] = useState("85% – 92%");
  const [risk, setRisk] = useState<RiskLevel>("منخفض");
  const [publicUnis, setPublicUnis] = useState("الجامعة الأردنية، جامعة العلوم والتكنولوجيا");
  const [privateUnis, setPrivateUnis] = useState("جامعة الأميرة سمية للتكنولوجيا");
  const [accreditation, setAccreditation] = useState("هيئة اعتماد مؤسسات التعليم العالي (HEAC) + ABET");

  // University-specific fields
  const [englishName, setEnglishName] = useState("Jordanian University");
  const [uniType, setUniType] = useState<UniversityType>("حكومية");
  const [region, setRegion] = useState<UniversityRegion>("الوسط");
  const [city, setCity] = useState("عمّان");
  const [flagshipColleges, setFlagshipColleges] = useState(
    "كلية الذكاء الاصطناعي، كلية الهندسة، كلية الطب",
  );

  const [toast, setToast] = useState<string | null>(null);
  const initializedRef = useRef(false);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4500);
  };

  useEffect(() => {
    const loaded = readSandboxItemsLocal();
    setItems(loaded);
    initializedRef.current = true;
    return () => {
      writeSandboxLiveDraft(null);
    };
  }, []);

  // مزامنة المسودة الحية لحظياً أثناء الكتابة ليظهر التغيير فوراً داخل شاشات المعاينة الثلاث
  useEffect(() => {
    if (!initializedRef.current) return;
    if (!liveTypingSync || (!title.trim() && !countryName.trim())) {
      writeSandboxLiveDraft(null);
      return;
    }

    const draftObj: SandboxItem = {
      id: editingId ?? "live-draft-preview-item",
      type: itemType,
      status: "testing",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isLiveDraft: true,
      title: title.trim() || countryName.trim(),
      subtitle,
      summary,
      tone,
      ctaLabel,
      ctaHref,
      countryName,
      certificateName,
      calculationRule,
      equivalencyDocStatus,
      tracksSummary,
      specialNotes,
      courseCategory,
      provider,
      url,
      howToGet,
      beneficiaryFields,
      majorField,
      classification,
      employmentRate,
      risk,
      publicUnis,
      privateUnis,
      accreditation,
      englishName,
      uniType,
      region,
      city,
      flagshipColleges,
    };

    writeSandboxLiveDraft(draftObj);
  }, [
    liveTypingSync,
    editingId,
    itemType,
    title,
    subtitle,
    summary,
    tone,
    ctaLabel,
    ctaHref,
    countryName,
    certificateName,
    calculationRule,
    equivalencyDocStatus,
    tracksSummary,
    specialNotes,
    courseCategory,
    provider,
    url,
    howToGet,
    beneficiaryFields,
    majorField,
    classification,
    employmentRate,
    risk,
    publicUnis,
    privateUnis,
    accreditation,
    englishName,
    uniType,
    region,
    city,
    flagshipColleges,
  ]);

  const handleSelectItemType = (nextType: SandboxItemType) => {
    setItemType(nextType);
    const meta = ITEM_TYPE_META.find((m) => m.id === nextType);
    if (meta) {
      setPreviewPath(meta.defaultPage);
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setSummary("");
    setCtaLabel("");
    setCtaHref("");
    setCountryName("");
    setCertificateName("");
    setCalculationRule("");
    setEquivalencyDocStatus("");
    setTracksSummary("");
    setSpecialNotes("");
    writeSandboxLiveDraft(null);
  };

  const handleSaveItem = async (targetStatus: SandboxItemStatus) => {
    const finalTitle = title.trim() || countryName.trim();
    if (!finalTitle) {
      showToast("⚠️ يرجى كتابة العنوان أو اسم الدولة أولاً قبل الحفظ.");
      return;
    }

    const existingItem = editingId ? items.find((i) => i.id === editingId) : undefined;
    const now = new Date().toISOString();
    const newItem: SandboxItem = {
      ...(existingItem ?? {}),
      id: editingId ?? `sb-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type: itemType,
      status: targetStatus,
      createdAt: existingItem?.createdAt ?? now,
      updatedAt: now,
      title: finalTitle,
      subtitle: subtitle.trim(),
      summary: summary.trim(),
      tone,
      ctaLabel: ctaLabel.trim(),
      ctaHref: ctaHref.trim(),
      countryName: countryName.trim(),
      certificateName: certificateName.trim(),
      calculationRule: calculationRule.trim(),
      equivalencyDocStatus: equivalencyDocStatus.trim(),
      tracksSummary: tracksSummary.trim(),
      specialNotes: specialNotes.trim(),
      courseCategory,
      provider,
      url,
      howToGet,
      beneficiaryFields,
      majorField,
      classification,
      employmentRate,
      risk,
      publicUnis,
      privateUnis,
      accreditation,
      englishName,
      uniType,
      region,
      city,
      flagshipColleges,
    };

    const updatedList = editingId
      ? items.map((x) => (x.id === editingId ? newItem : x))
      : [newItem, ...items];

    setItems(updatedList);
    writeSandboxLiveDraft(null);
    await saveSandboxItems(updatedList);
    resetForm();

    if (targetStatus === "testing") {
      showToast(
        "🧪 تم الحفظ في «قيد الاختبار»! يظهر العنصر الآن في المعاينة الحية فقط وهو مخفي تماماً عن الطلاب حتى تضغط «إظهار».",
      );
    } else {
      showToast(
        "🚀 تم الاعتماد والإظهار الرسمي على المنصة! العنصر ظاهر الآن رسمياً لجميع الطلاب.",
      );
    }
  };

  const handleTogglePublishStatus = async (item: SandboxItem) => {
    const nextStatus: SandboxItemStatus =
      item.status === "testing" ? "published" : "testing";
    const updatedList = items.map((x) =>
      x.id === item.id
        ? { ...x, status: nextStatus, updatedAt: new Date().toISOString() }
        : x,
    );
    setItems(updatedList);
    await saveSandboxItems(updatedList);

    if (nextStatus === "published") {
      showToast(`✅ تم إظهار «${item.title}» ونشره رسمياً على المنصة أمام جميع الطلاب!`);
    } else {
      showToast(`🧪 تم تحويل «${item.title}» إلى وضع «قيد الاختبار» وإخفاؤه عن الطلاب فوراً.`);
    }
  };

  const handlePublishAllTesting = async () => {
    const updatedList = items.map((x) =>
      x.status === "testing"
        ? { ...x, status: "published" as const, updatedAt: new Date().toISOString() }
        : x,
    );
    setItems(updatedList);
    await saveSandboxItems(updatedList);
    showToast("🚀 تم إظهار ونشر جميع العناصر قيد الاختبار رسمياً على المنصة!");
  };

  const handleEditItem = (item: SandboxItem) => {
    setEditingId(item.id);
    setItemType(item.type);
    setTitle(item.title);
    setSubtitle(item.subtitle || "");
    setSummary(item.summary || "");
    if (item.tone) setTone(item.tone);
    setCtaLabel(item.ctaLabel || "");
    setCtaHref(item.ctaHref || "");
    setCountryName(item.countryName || "");
    setCertificateName(item.certificateName || "");
    setCalculationRule(item.calculationRule || "");
    setEquivalencyDocStatus(item.equivalencyDocStatus || "");
    setTracksSummary(item.tracksSummary || "");
    setSpecialNotes(item.specialNotes || "");
    if (item.courseCategory) setCourseCategory(item.courseCategory);
    if (item.provider) setProvider(item.provider);
    if (item.url) setUrl(item.url);
    if (item.howToGet) setHowToGet(item.howToGet);
    if (item.beneficiaryFields) setBeneficiaryFields(item.beneficiaryFields);
    if (item.majorField) setMajorField(item.majorField);
    if (item.classification) setClassification(item.classification);
    if (item.employmentRate) setEmploymentRate(item.employmentRate);
    if (item.risk) setRisk(item.risk);
    if (item.publicUnis) setPublicUnis(item.publicUnis);
    if (item.privateUnis) setPrivateUnis(item.privateUnis);
    if (item.accreditation) setAccreditation(item.accreditation);
    if (item.englishName) setEnglishName(item.englishName);
    if (item.uniType) setUniType(item.uniType);
    if (item.region) setRegion(item.region);
    if (item.city) setCity(item.city);
    if (item.flagshipColleges) setFlagshipColleges(item.flagshipColleges);

    const meta = ITEM_TYPE_META.find((m) => m.id === item.type);
    if (meta) setPreviewPath(meta.defaultPage);
  };

  const handleDeleteItem = async (id: string) => {
    const updatedList = items.filter((x) => x.id !== id);
    setItems(updatedList);
    if (editingId === id) resetForm();
    await saveSandboxItems(updatedList);
    showToast("🗑️ تم حذف العنصر من بيئة الاختبار والمنصة.");
  };

  const testingCount = useMemo(
    () => items.filter((i) => i.status === "testing").length,
    [items],
  );
  const publishedCount = useMemo(
    () => items.filter((i) => i.status === "published").length,
    [items],
  );

  const filteredItems = useMemo(() => {
    if (statusFilter === "all") return items;
    return items.filter((i) => i.status === statusFilter);
  }, [items, statusFilter]);

  const previewUrl = useMemo(() => {
    const sep = previewPath.includes("?") ? "&" : "?";
    return `${previewPath}${sep}sandbox_preview=1`;
  }, [previewPath]);

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* ================= TOP STUDIO HEADER & COUNTERS ================= */}
      <div className="rounded-3xl border-2 border-brand/30 bg-gradient-to-br from-brand/10 via-card to-surface p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-brand/15 border border-brand/35 px-3.5 py-1 text-xs font-extrabold text-brand-ink">
                <FlaskConical className="size-3.5" />
                <span>بيئة العمل التجريبية والمعاينة الحية قبل النشر</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 px-3 py-1 text-[11px] font-extrabold text-emerald-700 dark:text-emerald-300">
                <ShieldCheck className="size-3.5" />
                <span>جلسة المعاينة معزولة 100% عن حسابك الإداري</span>
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-foreground">
              بيئة «اختبار المنصة» والمعاينة الحية بالمناظير الثلاثة 🧪🖥️📱
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-7">
              أضف وجرّب أي محتوى جديد (ملفات الدول، دورات، تخصصات، جامعات، أو إعلانات) في وضع{" "}
              <strong className="text-amber-600 dark:text-amber-400">«قيد الاختبار»</strong> دون أن يظهر للطلاب إطلاقاً، وشاهد شكله الحي أمامك بمنظور{" "}
              <strong className="text-foreground">الكمبيوتر واللابتوب، والآيباد، والتلفون</strong>، ثم اضغط{" "}
              <strong className="text-emerald-600 dark:text-emerald-400">«إظهار على المنصة»</strong> لاعتماده ونشره رسمياً عندما تتأكد منه 100%.
            </p>
          </div>

          {/* Live Status Counters */}
          <div className="flex flex-wrap gap-3">
            <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-center min-w-[130px]">
              <span className="font-mono text-2xl font-extrabold text-amber-600 dark:text-amber-400 block">
                {testingCount}
              </span>
              <span className="text-[11px] font-bold text-foreground">
                🧪 قيد الاختبار (مخفي)
              </span>
            </div>
            <div className="rounded-2xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-center min-w-[130px]">
              <span className="font-mono text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 block">
                {publishedCount}
              </span>
              <span className="text-[11px] font-bold text-foreground">
                ✅ مُظهر رسمياً للطلاب
              </span>
            </div>
          </div>
        </div>
      </div>

      {toast && (
        <div className="rounded-2xl border border-brand/40 bg-brand/10 px-4 py-3 text-xs sm:text-sm font-bold text-foreground flex items-center justify-between shadow-xs">
          <span>{toast}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="text-muted-foreground hover:text-foreground px-2 cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* ================= MAIN WORKSPACE: FORM + STAGING QUEUE + LIVE PREVIEW ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* ----------------- RIGHT COLUMN: ADD/EDIT TO SANDBOX & STAGED ITEMS LIST ----------------- */}
        {!isFullscreenPreview && (
          <div className="xl:col-span-5 space-y-6">
            {/* 1. Editor Card */}
            <div className="rounded-3xl border border-border bg-card p-5 sm:p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="font-display text-base sm:text-lg font-extrabold text-foreground flex items-center gap-2">
                  <PlusCircle className="size-4 text-brand" />
                  <span>
                    {editingId ? "تعديل عنصر في بيئة الاختبار" : "إضافة عنصر جديد للمعاينة والاختبار"}
                  </span>
                </h3>
                <label className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={liveTypingSync}
                    onChange={(e) => setLiveTypingSync(e.target.checked)}
                    className="accent-emerald-500 rounded cursor-pointer"
                  />
                  <span>معاينة حية أثناء الكتابة ⚡</span>
                </label>
              </div>

              {/* Select Item Type */}
              <div>
                <label className="block text-xs font-bold text-muted-foreground mb-2">
                  1. اختر نوع العنصر الذي تريد تجربته ومعاينته:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {ITEM_TYPE_META.map((meta) => {
                    const Icon = meta.icon;
                    const active = itemType === meta.id;
                    return (
                      <button
                        key={meta.id}
                        type="button"
                        onClick={() => handleSelectItemType(meta.id)}
                        className={`flex flex-col items-start gap-1 rounded-2xl border p-2.5 text-right transition-all cursor-pointer ${
                          active
                            ? "border-brand bg-brand/15 text-foreground ring-2 ring-brand/25 font-extrabold"
                            : "border-border bg-surface/60 text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        <Icon className={`size-4 ${active ? "text-brand" : ""}`} />
                        <span className="text-xs leading-tight">{meta.label}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="text-[11px] text-muted-foreground mt-1.5">
                  {ITEM_TYPE_META.find((m) => m.id === itemType)?.desc}
                </p>
              </div>

              {/* Dynamic Fields */}
              <div className="space-y-3 pt-1">
                {itemType === "country_file" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-bold text-foreground mb-1">
                        اسم الدولة:
                      </label>
                      <input
                        type="text"
                        value={countryName}
                        onChange={(e) => setCountryName(e.target.value)}
                        placeholder="مثال: تركيا / ألمانيا / المملكة المتحدة"
                        className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs focus:border-brand focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-foreground mb-1">
                        اسم الشهادة / نظام التعليم:
                      </label>
                      <input
                        type="text"
                        value={certificateName}
                        onChange={(e) => setCertificateName(e.target.value)}
                        placeholder="مثال: الشهادة الثانوية / المعادلة الدولية"
                        className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs focus:border-brand focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-foreground mb-1">
                    {itemType === "country_file"
                      ? "عنوان ملف / دليل الدولة:"
                      : itemType === "course"
                        ? "اسم الدورة التدريبية:"
                        : itemType === "major"
                          ? "اسم التخصص الجامعي:"
                          : itemType === "university"
                            ? "اسم الجامعة:"
                            : "العنوان الرئيسي:"}
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder={
                      itemType === "country_file"
                        ? "مثال: دليل القبول والمعادلة الشامل لطلبة الشهادة الثانوية"
                        : itemType === "course"
                          ? "مثال: أساسيات هندسة الأوامر والذكاء الاصطناعي التوليدي"
                          : itemType === "major"
                            ? "مثال: هندسة الروبوتات والأنظمة الذكية"
                            : itemType === "university"
                              ? "مثال: الجامعة التقنية الحديثة"
                              : "مثال: فتح باب التقديم لمنح التفوق الأكاديمي 2026"
                    }
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs sm:text-sm focus:border-brand focus:outline-none"
                  />
                </div>

                {(itemType === "custom_card" || itemType === "university" || itemType === "country_file") && (
                  <div>
                    <label className="block text-xs font-bold text-foreground mb-1">
                      {itemType === "university" ? "ملخص التصنيف والاعتماد:" : "شارة فرعية توضيحية (اختياري):"}
                    </label>
                    <input
                      type="text"
                      value={subtitle}
                      onChange={(e) => setSubtitle(e.target.value)}
                      placeholder="مثال: ملف دولة معتمد 2026"
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-xs focus:border-brand focus:outline-none"
                    />
                  </div>
                )}

                {itemType === "country_file" && (
                  <div className="space-y-2.5">
                    <div>
                      <label className="block text-xs font-bold text-foreground mb-1">
                        القاعدة الحسابية / أسس القبول والمعادلة:
                      </label>
                      <input
                        type="text"
                        value={calculationRule}
                        onChange={(e) => setCalculationRule(e.target.value)}
                        placeholder="مثال: احتساب المعدل التراكمي وفق تعليمات المعادلة الرسمية..."
                        className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-foreground mb-1">
                        الوثائق والتصديقات المطلوبة:
                      </label>
                      <input
                        type="text"
                        value={equivalencyDocStatus}
                        onChange={(e) => setEquivalencyDocStatus(e.target.value)}
                        placeholder="مثال: استخراج وثيقة معادلة من وزارة التربية والتعليم الأردنية..."
                        className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-foreground mb-1">
                        تسكين الشعب والمسارات في الحقول الأردنية الأربعة:
                      </label>
                      <textarea
                        rows={2}
                        value={tracksSummary}
                        onChange={(e) => setTracksSummary(e.target.value)}
                        placeholder="مثال: المسار العلمي -> يفتح جميع الحقول الأربعة..."
                        className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs leading-5"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-foreground mb-1">
                        ملاحظات تنظيمية خاصة بالدولة (اختياري):
                      </label>
                      <input
                        type="text"
                        value={specialNotes}
                        onChange={(e) => setSpecialNotes(e.target.value)}
                        placeholder="أي استثناءات أو شروط إضافية..."
                        className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs"
                      />
                    </div>
                  </div>
                )}

                {itemType === "announcement" && (
                  <div>
                    <label className="block text-xs font-bold text-foreground mb-1">
                      لون وطابع الإعلان:
                    </label>
                    <div className="flex gap-2">
                      {(
                        [
                          { id: "brand", label: "أزرق رسمي" },
                          { id: "emerald", label: "أخضر إيجابي" },
                          { id: "amber", label: "ذهبي تنبيهي" },
                        ] as const
                      ).map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setTone(t.id)}
                          className={`flex-1 rounded-xl border py-1.5 text-xs font-bold cursor-pointer ${
                            tone === t.id
                              ? "border-brand bg-brand text-brand-foreground"
                              : "border-border bg-surface text-foreground"
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {itemType === "course" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-foreground mb-1">
                        القسم الأكاديمي للدورة:
                      </label>
                      <select
                        value={courseCategory}
                        onChange={(e) => {
                          const cat = e.target.value as CourseCategory;
                          setCourseCategory(cat);
                          setPreviewPath(`/certifications?category=${encodeURIComponent(cat)}`);
                        }}
                        className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs focus:border-brand focus:outline-none"
                      >
                        {courseCategories.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-foreground mb-1">
                        الجهة المانحة:
                      </label>
                      <input
                        type="text"
                        value={provider}
                        onChange={(e) => setProvider(e.target.value)}
                        className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-foreground mb-1">
                        رابط الدورة المباشر:
                      </label>
                      <input
                        type="url"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs dir-ltr text-left"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-foreground mb-1">
                        طريقة الحصول على الشهادة:
                      </label>
                      <input
                        type="text"
                        value={howToGet}
                        onChange={(e) => setHowToGet(e.target.value)}
                        className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs"
                      />
                    </div>
                  </div>
                )}

                {itemType === "major" && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div className="sm:col-span-3">
                      <label className="block text-xs font-bold text-foreground mb-1">
                        المجال / الكلية:
                      </label>
                      <select
                        value={majorField}
                        onChange={(e) => setMajorField(e.target.value)}
                        className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs"
                      >
                        {majorFields.map((f) => (
                          <option key={f} value={f}>
                            {f}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-foreground mb-1">
                        التصنيف السوقي:
                      </label>
                      <select
                        value={classification}
                        onChange={(e) => setClassification(e.target.value as MarketClassification)}
                        className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs"
                      >
                        <option value="مطلوب">مطلوب</option>
                        <option value="مشبع">مشبع</option>
                        <option value="راكد">راكد</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-foreground mb-1">
                        مستوى الخطر:
                      </label>
                      <select
                        value={risk}
                        onChange={(e) => setRisk(e.target.value as RiskLevel)}
                        className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs"
                      >
                        <option value="منخفض">منخفض</option>
                        <option value="متوسط">متوسط</option>
                        <option value="مرتفع">مرتفع</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-foreground mb-1">
                        نسبة التشغيل:
                      </label>
                      <input
                        type="text"
                        value={employmentRate}
                        onChange={(e) => setEmploymentRate(e.target.value)}
                        className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs"
                      />
                    </div>
                  </div>
                )}

                {itemType === "university" && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div>
                      <label className="block text-xs font-bold text-foreground mb-1">
                        نوع الجامعة:
                      </label>
                      <select
                        value={uniType}
                        onChange={(e) => setUniType(e.target.value as UniversityType)}
                        className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs"
                      >
                        <option value="حكومية">حكومية</option>
                        <option value="خاصة">خاصة</option>
                        <option value="حكومية بنموذج دولي">حكومية بنموذج دولي</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-foreground mb-1">
                        الإقليم:
                      </label>
                      <select
                        value={region}
                        onChange={(e) => setRegion(e.target.value as UniversityRegion)}
                        className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs"
                      >
                        <option value="الوسط">الوسط</option>
                        <option value="الشمال">الشمال</option>
                        <option value="الجنوب">الجنوب</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-foreground mb-1">
                        المدينة:
                      </label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label className="block text-xs font-bold text-foreground mb-1">
                        أبرز الكليات الرائدة (مفصولة بفاصلة):
                      </label>
                      <input
                        type="text"
                        value={flagshipColleges}
                        onChange={(e) => setFlagshipColleges(e.target.value)}
                        className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-foreground mb-1">
                    {itemType === "country_file"
                      ? "الملخص والمعلومات التفصيلية لملف الدولة:"
                      : "التفاصيل / الوصف الذي سيظهر في البطاقة:"}
                  </label>
                  <textarea
                    rows={3}
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="اكتب الوصف والتفاصيل هنا وستشاهدها تتحدث أمامك مباشرة في شاشة المعاينة الحية..."
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs leading-6 focus:border-brand focus:outline-none"
                  />
                </div>

                {(itemType === "announcement" || itemType === "custom_card") && (
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-bold text-foreground mb-1">
                        نص زر الانتقال (اختياري):
                      </label>
                      <input
                        type="text"
                        value={ctaLabel}
                        onChange={(e) => setCtaLabel(e.target.value)}
                        placeholder="مثال: استكشف الآن"
                        className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-foreground mb-1">
                        رابط الزر (اختياري):
                      </label>
                      <input
                        type="text"
                        value={ctaHref}
                        onChange={(e) => setCtaHref(e.target.value)}
                        placeholder="/majors أو رابط خارجي"
                        className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs dir-ltr text-left"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Save Actions: Save to Testing (Hidden from students) vs Publish Directly */}
              <div className="pt-3 border-t border-border space-y-2">
                <button
                  type="button"
                  onClick={() => void handleSaveItem("testing")}
                  className="w-full flex items-center justify-center gap-2 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white py-3 px-4 text-xs sm:text-sm font-extrabold shadow-sm transition-colors cursor-pointer"
                >
                  <FlaskConical className="size-4" />
                  <span>
                    {editingId
                      ? "حفظ التعديلات في «قيد الاختبار» (مخفي عن الطلاب)"
                      : "حفظ في «قيد الاختبار» للمعاينة فقط (لا يظهر للطلاب)"}
                  </span>
                </button>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => void handleSaveItem("published")}
                    className="flex-1 flex items-center justify-center gap-1.5 rounded-2xl border border-emerald-500/50 bg-emerald-500/10 hover:bg-emerald-500 hover:text-white text-emerald-700 dark:text-emerald-300 py-2.5 px-3 text-xs font-extrabold transition-colors cursor-pointer"
                  >
                    <Rocket className="size-3.5" />
                    <span>إظهار ونشر رسمي على المنصة مباشرة</span>
                  </button>
                  {editingId && (
                    <button
                      type="button"
                      onClick={resetForm}
                      className="rounded-2xl border border-border bg-surface px-4 py-2.5 text-xs font-bold text-muted-foreground hover:text-foreground cursor-pointer"
                    >
                      إلغاء التعديل
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* 2. Staged & Published Items Queue ("قيد الاختبار" vs "إظهار رسمي") */}
            <div className="rounded-3xl border border-border bg-card p-5 sm:p-6 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                <div>
                  <h3 className="font-display text-base font-extrabold text-foreground">
                    سجل العناصر التجريبية والمنشورة ({items.length})
                  </h3>
                  {testingCount > 1 && (
                    <button
                      type="button"
                      onClick={() => void handlePublishAllTesting()}
                      className="text-[11px] font-extrabold text-emerald-600 dark:text-emerald-400 hover:underline mt-0.5 cursor-pointer"
                    >
                      🚀 إظهار واعتماد جميع العناصر قيد الاختبار ({testingCount}) دفعة واحدة
                    </button>
                  )}
                </div>
                <div className="flex gap-1 rounded-xl bg-surface p-1 border border-border text-[11px] font-bold">
                  <button
                    type="button"
                    onClick={() => setStatusFilter("all")}
                    className={`rounded-lg px-2.5 py-1 cursor-pointer ${
                      statusFilter === "all" ? "bg-brand text-brand-foreground" : "text-muted-foreground"
                    }`}
                  >
                    الكل ({items.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setStatusFilter("testing")}
                    className={`rounded-lg px-2.5 py-1 cursor-pointer ${
                      statusFilter === "testing" ? "bg-amber-500 text-white" : "text-muted-foreground"
                    }`}
                  >
                    قيد الاختبار ({testingCount})
                  </button>
                  <button
                    type="button"
                    onClick={() => setStatusFilter("published")}
                    className={`rounded-lg px-2.5 py-1 cursor-pointer ${
                      statusFilter === "published" ? "bg-emerald-600 text-white" : "text-muted-foreground"
                    }`}
                  >
                    منشور ({publishedCount})
                  </button>
                </div>
              </div>

              {filteredItems.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-border bg-surface/50 p-8 text-center space-y-2">
                  <FlaskConical className="size-8 text-muted-foreground/50 mx-auto" />
                  <p className="text-xs font-bold text-foreground">
                    لا توجد عناصر في هذا التبويب حالياً
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    بيئة الاختبار جاهزة لاستقبال ملفات الدول أو أي تحديثات جديدة لفحصها قبل إظهارها للطلاب!
                  </p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[520px] overflow-y-auto pe-1">
                  {filteredItems.map((item) => {
                    const isTesting = item.status === "testing";
                    const typeMeta = ITEM_TYPE_META.find((m) => m.id === item.type);
                    return (
                      <div
                        key={item.id}
                        className={`rounded-2xl border p-4 space-y-3 transition-all ${
                          isTesting
                            ? "border-amber-500/45 bg-amber-500/5"
                            : "border-emerald-500/45 bg-emerald-500/5"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[11px] font-bold text-muted-foreground bg-surface px-2.5 py-0.5 rounded-full border border-border">
                            {typeMeta?.label}
                          </span>
                          {isTesting ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/40 px-2.5 py-0.5 text-[11px] font-extrabold">
                              <EyeOff className="size-3" />
                              <span>قيد الاختبار — مخفي عن الطلاب</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40 px-2.5 py-0.5 text-[11px] font-extrabold">
                              <CheckCircle2 className="size-3" />
                              <span>ظاهر ومنشور رسمياً على المنصة</span>
                            </span>
                          )}
                        </div>

                        <div>
                          <h4 className="font-display text-sm font-extrabold text-foreground">
                            {item.countryName ? `${item.countryName} — ${item.title}` : item.title}
                          </h4>
                          {item.summary && (
                            <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-5">
                              {item.summary}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border/60">
                          {isTesting ? (
                            <button
                              type="button"
                              onClick={() => void handleTogglePublishStatus(item)}
                              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-1.5 text-xs font-extrabold shadow-2xs transition-colors cursor-pointer"
                            >
                              <Eye className="size-3.5" />
                              <span>إظهار على المنصة رسمياً</span>
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => void handleTogglePublishStatus(item)}
                              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white px-3.5 py-1.5 text-xs font-extrabold shadow-2xs transition-colors cursor-pointer"
                            >
                              <EyeOff className="size-3.5" />
                              <span>إرجاع لقيد الاختبار (إخفاء)</span>
                            </button>
                          )}

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                if (typeMeta) setPreviewPath(typeMeta.defaultPage);
                              }}
                              title="عرض في شاشة المعاينة الحية"
                              className="rounded-xl border border-border bg-card hover:border-brand px-2.5 py-1.5 text-[11px] font-bold text-foreground cursor-pointer"
                            >
                              معاينة
                            </button>
                            <button
                              type="button"
                              onClick={() => handleEditItem(item)}
                              title="تعديل"
                              className="rounded-xl border border-border bg-card hover:border-brand p-1.5 text-muted-foreground hover:text-brand cursor-pointer"
                            >
                              <Edit3 className="size-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => void handleDeleteItem(item.id)}
                              title="حذف"
                              className="rounded-xl border border-border bg-card hover:border-red-500 p-1.5 text-muted-foreground hover:text-red-500 cursor-pointer"
                            >
                              <Trash2 className="size-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ----------------- LEFT COLUMN: 3-VIEWPORT LIVE PREVIEW STUDIO ----------------- */}
        <div className={isFullscreenPreview ? "xl:col-span-12" : "xl:col-span-7"}>
          <div className="rounded-3xl border-2 border-border bg-card p-4 sm:p-5 shadow-md space-y-4">
            {/* Viewport Switcher Bar (الكمبيوتر واللابتوب | الآيباد | التلفون | الثلاثة معاً) */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setViewport("desktop")}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition-all cursor-pointer ${
                    viewport === "desktop"
                      ? "bg-brand text-brand-foreground shadow-sm ring-2 ring-brand/30"
                      : "bg-surface border border-border text-foreground hover:border-brand/50"
                  }`}
                >
                  <Monitor className="size-4" />
                  <span>الكمبيوتر واللابتوب</span>
                </button>

                <button
                  type="button"
                  onClick={() => setViewport("ipad")}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition-all cursor-pointer ${
                    viewport === "ipad"
                      ? "bg-brand text-brand-foreground shadow-sm ring-2 ring-brand/30"
                      : "bg-surface border border-border text-foreground hover:border-brand/50"
                  }`}
                >
                  <Tablet className="size-4" />
                  <span>منظور الآيباد (iPad)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setViewport("phone")}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition-all cursor-pointer ${
                    viewport === "phone"
                      ? "bg-brand text-brand-foreground shadow-sm ring-2 ring-brand/30"
                      : "bg-surface border border-border text-foreground hover:border-brand/50"
                  }`}
                >
                  <Smartphone className="size-4" />
                  <span>منظور التلفون</span>
                </button>

                <button
                  type="button"
                  onClick={() => setViewport("triple")}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition-all cursor-pointer ${
                    viewport === "triple"
                      ? "bg-purple-600 text-white shadow-sm ring-2 ring-purple-500/30"
                      : "bg-surface border border-border text-foreground hover:border-purple-500/50"
                  }`}
                >
                  <Columns3 className="size-4" />
                  <span>المناظير الثلاثة معاً</span>
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                {viewport === "ipad" && (
                  <button
                    type="button"
                    onClick={() => setIpadLandscape((v) => !v)}
                    className="rounded-xl border border-border bg-surface px-2.5 py-1.5 text-[11px] font-bold text-foreground hover:border-brand cursor-pointer"
                  >
                    {ipadLandscape ? "وضع طولي ↕" : "تدوير عرضي ↔"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIframeReloadKey((k) => k + 1)}
                  title="تحديث شاشة المعاينة"
                  className="rounded-xl border border-border bg-surface p-2 text-foreground hover:border-brand cursor-pointer"
                >
                  <RotateCw className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsFullscreenPreview((v) => !v)}
                  title={isFullscreenPreview ? "إظهار لوحة الإضافة بجانب المعاينة" : "تكبير شاشة المعاينة بعرض كامل"}
                  className="inline-flex items-center gap-1 rounded-xl border border-border bg-surface px-3 py-2 text-xs font-bold text-foreground hover:border-brand cursor-pointer"
                >
                  {isFullscreenPreview ? (
                    <>
                      <Minimize2 className="size-3.5" />
                      <span>إظهار المحرر</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="size-3.5" />
                      <span>توسيع الشاشة</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Page Selector inside Live Preview */}
            <div className="flex flex-wrap items-center justify-between gap-2 bg-surface/80 rounded-2xl p-2.5 border border-border">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-extrabold text-muted-foreground px-2">
                  الصفحة المعروضة بالمعاينة:
                </span>
                {PREVIEW_PAGES.map((pg) => {
                  const isCurrent = previewPath.split("?")[0] === pg.path;
                  return (
                    <button
                      key={pg.path}
                      type="button"
                      onClick={() => setPreviewPath(pg.path)}
                      className={`rounded-xl px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                        isCurrent
                          ? "bg-brand/15 text-brand-ink border border-brand/30 font-extrabold"
                          : "text-muted-foreground hover:text-foreground hover:bg-card"
                      }`}
                    >
                      {pg.label}
                    </button>
                  );
                })}
              </div>

              <a
                href={previewUrl}
                target="sf_sandbox_preview_external"
                className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-ink hover:underline px-2"
              >
                <span>فتح المعاينة في تبويب معزول</span>
                <ExternalLink className="size-3" />
              </a>
            </div>

            {/* ================= DEVICE VIEWPORT STAGE ================= */}
            <div className="rounded-2xl bg-slate-950/95 p-4 sm:p-6 min-h-[680px] flex items-center justify-center overflow-x-auto">
              {/* 1) DESKTOP / LAPTOP VIEWPORT */}
              {viewport === "desktop" && (
                <div className="w-full space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-slate-300 px-1">
                    <span className="font-bold flex items-center gap-1.5">
                      <Sparkles className="size-3.5 text-sky-400" />
                      منظور الكمبيوتر واللابتوب (معزول كطالب / زائر مستقل)
                    </span>
                    <span className="font-mono text-slate-400">1280 × 800</span>
                  </div>
                  <div className="w-full rounded-2xl border-4 border-slate-700 bg-slate-900 shadow-2xl overflow-hidden">
                    <div className="flex items-center justify-between bg-slate-800 px-4 py-2 border-b border-slate-700">
                      <div className="flex items-center gap-1.5">
                        <span className="size-3 rounded-full bg-rose-500" />
                        <span className="size-3 rounded-full bg-amber-400" />
                        <span className="size-3 rounded-full bg-emerald-500" />
                      </div>
                      <div className="rounded-lg bg-slate-900/90 border border-slate-700 px-4 py-1 text-[11px] font-mono text-slate-300 dir-ltr">
                        students-future.com{previewPath} (Isolated Student Sandbox)
                      </div>
                      <span className="text-[10px] font-bold text-emerald-400">🔒 جلسة معزولة</span>
                    </div>
                    <iframe
                      key={`desktop-${iframeReloadKey}`}
                      name="sf_sandbox_preview_desktop"
                      title="معاينة الكمبيوتر واللابتوب"
                      src={previewUrl}
                      className="w-full h-[640px] bg-white border-0"
                    />
                  </div>
                </div>
              )}

              {/* 2) IPAD / TABLET VIEWPORT */}
              {viewport === "ipad" && (
                <div className="flex flex-col items-center space-y-2">
                  <div className="flex items-center gap-4 text-[11px] text-slate-300">
                    <span className="font-bold">
                      منظور الآيباد والتابلت (iPad Air / Pro — جلسة طالب معزولة)
                    </span>
                    <span className="font-mono text-slate-400">
                      {ipadLandscape ? "1024 × 768" : "768 × 1024"}
                    </span>
                  </div>
                  <div
                    className="rounded-[2.25rem] border-[12px] border-slate-800 bg-slate-900 shadow-2xl overflow-hidden ring-2 ring-slate-700 transition-all"
                    style={{
                      width: ipadLandscape ? "min(100%, 960px)" : "768px",
                      maxWidth: "100%",
                    }}
                  >
                    <div className="bg-slate-900 py-1.5 flex justify-center">
                      <span className="size-2 rounded-full bg-slate-700" />
                    </div>
                    <iframe
                      key={`ipad-${iframeReloadKey}-${ipadLandscape ? "l" : "p"}`}
                      name="sf_sandbox_preview_ipad"
                      title="معاينة الآيباد"
                      src={previewUrl}
                      style={{ height: ipadLandscape ? "620px" : "760px" }}
                      className="w-full bg-white border-0"
                    />
                  </div>
                </div>
              )}

              {/* 3) PHONE / MOBILE VIEWPORT */}
              {viewport === "phone" && (
                <div className="flex flex-col items-center space-y-2">
                  <div className="flex items-center gap-4 text-[11px] text-slate-300">
                    <span className="font-bold">
                      منظور التلفون الذكي (Smartphone — جلسة طالب معزولة)
                    </span>
                    <span className="font-mono text-slate-400">390 × 844</span>
                  </div>
                  <div
                    className="rounded-[2.75rem] border-[12px] border-slate-800 bg-slate-900 shadow-2xl overflow-hidden ring-2 ring-slate-700"
                    style={{ width: "390px", maxWidth: "100%" }}
                  >
                    <div className="bg-slate-900 py-2 flex justify-center">
                      <div className="h-4 w-24 rounded-full bg-black border border-slate-800" />
                    </div>
                    <iframe
                      key={`phone-${iframeReloadKey}`}
                      name="sf_sandbox_preview_phone"
                      title="معاينة التلفون"
                      src={previewUrl}
                      className="w-full h-[680px] bg-white border-0"
                    />
                    <div className="bg-slate-900 py-2 flex justify-center">
                      <div className="h-1 w-28 rounded-full bg-slate-600" />
                    </div>
                  </div>
                </div>
              )}

              {/* 4) TRIPLE SIMULTANEOUS VIEWPORT */}
              {viewport === "triple" && (
                <div className="w-full space-y-6">
                  <div className="text-center text-xs font-bold text-slate-300">
                    المعاينة الحية المتزامنة للمناظير الثلاثة معاً (لابتوب + آيباد + تلفون — جلسات معزولة)
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                    <div className="lg:col-span-12 space-y-1.5">
                      <span className="text-[11px] font-bold text-sky-400 block">
                        1) منظور الكمبيوتر واللابتوب (Desktop / Laptop):
                      </span>
                      <div className="rounded-2xl border-4 border-slate-700 bg-slate-900 overflow-hidden shadow-xl">
                        <iframe
                          key={`triple-desktop-${iframeReloadKey}`}
                          name="sf_sandbox_preview_triple_desktop"
                          title="معاينة اللابتوب"
                          src={previewUrl}
                          className="w-full h-[460px] bg-white border-0"
                        />
                      </div>
                    </div>

                    <div className="lg:col-span-7 flex flex-col items-center space-y-1.5">
                      <span className="text-[11px] font-bold text-purple-400 block">
                        2) منظور الآيباد (768px):
                      </span>
                      <div
                        className="rounded-[2rem] border-[10px] border-slate-800 bg-slate-900 overflow-hidden shadow-xl w-full"
                        style={{ maxWidth: "768px" }}
                      >
                        <iframe
                          key={`triple-ipad-${iframeReloadKey}`}
                          name="sf_sandbox_preview_triple_ipad"
                          title="معاينة الآيباد"
                          src={previewUrl}
                          className="w-full h-[540px] bg-white border-0"
                        />
                      </div>
                    </div>

                    <div className="lg:col-span-5 flex flex-col items-center space-y-1.5">
                      <span className="text-[11px] font-bold text-emerald-400 block">
                        3) منظور التلفون (390px):
                      </span>
                      <div
                        className="rounded-[2.5rem] border-[10px] border-slate-800 bg-slate-900 overflow-hidden shadow-xl"
                        style={{ width: "375px", maxWidth: "100%" }}
                      >
                        <iframe
                          key={`triple-phone-${iframeReloadKey}`}
                          name="sf_sandbox_preview_triple_phone"
                          title="معاينة التلفون"
                          src={previewUrl}
                          className="w-full h-[540px] bg-white border-0"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
