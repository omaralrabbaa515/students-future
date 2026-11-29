import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";

import { majorFields, majors, type MarketClassification } from "@/data/majors";
import { buildMetaTags, buildBreadcrumbSchema, SITE_URL } from "@/lib/seo";
import { sandboxItemToMajor, usePlatformSandbox } from "@/lib/platform-sandbox";
import { useCountry } from "@/lib/country-context";
import { IraqMajorsView } from "@/components/iraq/IraqMajorsView";

export const Route = createFileRoute("/majors/")({
  head: () => ({
    meta: buildMetaTags({
      title: "دليل التخصصات الأردنية وسوق العمل 2026 (121 تخصصاً جامعياً)",
      description:
        "دليل التخصصات الجامعية المعتمدة في الأردن: استكشف 121 تخصصاً مصنفة بين مطلوب ومشبع وراكد وفق ديوان الخدمة المدنية، مع نسب التشغيل ومستوى الخطر وأسعار الساعات والبدائل الآمنة.",
      keywords:
        "دليل التخصصات الأردنية، التخصصات الراكدة في ديوان الخدمة المدنية، التخصصات الأكثر طلباً، تخصصات التوجيهي، نسب التشغيل للتخصصات، دراسة التخصصات في الأردن، عمر الرباع، محمود جوارنة",
      path: "/majors",
    }),
    links: [{ rel: "canonical", href: `${SITE_URL}/majors` }],
  }),
  component: MajorsIndexWrapper,
});

function MajorsIndexWrapper() {
  const { isIraq } = useCountry();
  if (isIraq) return <IraqMajorsView />;
  return <MajorsIndex />;
}

const classifications: MarketClassification[] = ["مطلوب", "مشبع", "راكد"];

export function classificationBadge(value: string) {
  if (value === "مطلوب") return "tone-good";
  if (value === "مشبع") return "tone-warn";
  return "tone-bad";
}

export function riskBadge(value: string) {
  if (value === "منخفض") return "tone-good";
  if (value === "متوسط") return "tone-warn";
  return "tone-bad";
}

function MajorsIndex() {
  const { visibleItems } = usePlatformSandbox();
  const [classification, setClassification] = useState<string>("الكل");
  const [field, setField] = useState<string>("الكل");
  const [query, setQuery] = useState("");

  const allMajors = useMemo(() => {
    const extra = visibleItems
      .filter((item) => item.type === "major")
      .map(sandboxItemToMajor);
    return [...extra, ...majors];
  }, [visibleItems]);

  const filtered = useMemo(
    () =>
      allMajors.filter(
        (major) =>
          (classification === "الكل" || major.classification === classification) &&
          (field === "الكل" || major.field === field) &&
          (!query.trim() || major.name.includes(query.trim())),
      ),
    [allMajors, classification, field, query],
  );

  const breadcrumbsSchema = buildBreadcrumbSchema([
    { name: "الرئيسية", path: "/" },
    { name: "دليل التخصصات", path: "/majors" },
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />
      <h1 className="font-display text-3xl font-extrabold sm:text-4xl">دليل التخصصات</h1>
      <p className="text-muted-foreground mt-2 text-sm leading-7">
        {allMajors.length} تخصصاً مع تقدير نسبة التشغيل خلال أول سنتين بعد التخرج، ومستوى الخطر،
        والتصنيف الرسمي في سوق العمل الأردني.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <input
          aria-label="ابحث باسم التخصص"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="ابحث باسم التخصص"
          className="border-border bg-card focus:border-brand rounded-xl border px-4 py-2.5 text-sm focus:outline-none"
        />
        <select
          aria-label="تصفية حسب التصنيف في سوق العمل"
          value={classification}
          onChange={(event) => setClassification(event.target.value)}
          className="border-border bg-card focus:border-brand rounded-xl border px-4 py-2.5 text-sm focus:outline-none"
        >
          <option value="الكل">كل التصنيفات</option>
          {classifications.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <select
          aria-label="تصفية حسب المجال"
          value={field}
          onChange={(event) => setField(event.target.value)}
          className="border-border bg-card focus:border-brand rounded-xl border px-4 py-2.5 text-sm focus:outline-none"
        >
          <option value="الكل">كل المجالات</option>
          {majorFields.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((major) => {
          const sbMajor = major as typeof major & {
            _sandboxStatus?: "testing" | "published";
            _isDraft?: boolean;
          };
          const isTesting = sbMajor._sandboxStatus === "testing" || sbMajor._isDraft;
          return (
            <Link
              key={major.slug}
              to={sbMajor._sandboxStatus ? "/advisor" : "/majors/$slug"}
              params={sbMajor._sandboxStatus ? undefined : { slug: major.slug }}
              search={sbMajor._sandboxStatus ? { q: major.name } : undefined}
              className={`card-surface card-hover flex flex-col p-5 ${
                isTesting ? "ring-2 ring-amber-500/60" : ""
              }`}
            >
              <div className="flex flex-wrap items-center gap-2">
                {isTesting && (
                  <span className="rounded-full bg-amber-500 px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                    {sbMajor._isDraft ? "⚡ مسودة حية" : "🧪 قيد الاختبار"}
                  </span>
                )}
                <span
                  className={`pill ${classificationBadge(major.classification)}`}
                >
                  {major.classification}
                </span>
                <span
                  className={`pill ${riskBadge(major.risk)}`}
                >
                  الخطر: {major.risk}
                </span>
              </div>
              <h2 className="font-display mt-3 text-lg font-bold">{major.name}</h2>
              <p className="text-muted-foreground mt-1 text-xs">{major.field}</p>
              <p className="text-muted-foreground mt-3 line-clamp-3 text-sm leading-7">
                {major.summary}
              </p>
              <p className="mt-4 text-sm font-bold">
                تقدير التشغيل: <span className="text-brand-ink">{major.employmentRate}</span>
              </p>
            </Link>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="text-muted-foreground mt-8 text-sm">لا توجد تخصصات مطابقة لهذه التصفية.</p>
      )}
    </div>
  );
}
