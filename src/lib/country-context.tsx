import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { detectIsSandboxPreviewFrame, usePlatformSandbox } from "@/lib/platform-sandbox";

export type PlatformCountryCode = "jo" | "iq";

export interface PlatformCountryMeta {
  code: PlatformCountryCode;
  name: string;
  shortName: string;
  flag: string;
  currency: string;
  currencyCode: string;
  sandboxItemId?: string;
  alwaysPublished?: boolean;
  heroBadge: string;
  footerSourcesNote: string;
}

export const PLATFORM_COUNTRIES: PlatformCountryMeta[] = [
  {
    code: "jo",
    name: "المملكة الأردنية الهاشمية",
    shortName: "الأردن",
    flag: "🇯🇴",
    currency: "د.أ",
    currencyCode: "JOD",
    alwaysPublished: true,
    heroBadge: "مستشار المسار الأكاديمي والمهني · الأردن · 2026",
    footerSourcesNote:
      "جميع نِسَب التشغيل والتصنيفات تقديرات استرشادية مبنية على أحدث البيانات الرسمية المتاحة من ديوان الخدمة المدنية ودائرة الإحصاءات العامة ووزارة التعليم العالي ومنصة سجّل، وليست أرقاماً لحظية.",
  },
  {
    code: "iq",
    name: "جمهورية العراق",
    shortName: "العراق",
    flag: "🇮🇶",
    currency: "د.ع",
    currencyCode: "IQD",
    sandboxItemId: "seeded-country-iraq-2026",
    heroBadge: "مستشار المسار الأكاديمي والمهني · جمهورية العراق · 2026",
    footerSourcesNote:
      "جميع مؤشرات السوق والحدود الدنيا والأقساط مستندة إلى البيانات الرسمية لوزارة التعليم العالي والبحث العلمي العراقية (الحكومة الاتحادية وإقليم كردستان)، مجلس الخدمة العامة الاتحادي، هيئة الإحصاء (COSIT)، النقابات المهنية العراقية، ومنظمة العمل الدولية (ILO).",
  },
];

const COUNTRY_STORAGE_KEY = "sf_active_country_v1";
const PREVIEW_COUNTRY_SESSION_KEY = "sf_preview_active_country_v1";

interface CountryContextValue {
  country: PlatformCountryCode;
  countryMeta: PlatformCountryMeta;
  availableCountries: Array<PlatformCountryMeta & { isTesting: boolean }>;
  setCountry: (code: PlatformCountryCode) => void;
  isIraq: boolean;
  isJordan: boolean;
}

const CountryContext = createContext<CountryContextValue>({
  country: "jo",
  countryMeta: PLATFORM_COUNTRIES[0],
  availableCountries: [{ ...PLATFORM_COUNTRIES[0], isTesting: false }],
  setCountry: () => {},
  isIraq: false,
  isJordan: true,
});

export function PlatformCountryProvider({ children }: { children: ReactNode }) {
  const { visibleItems, isPreviewFrame } = usePlatformSandbox();
  const [selected, setSelected] = useState<PlatformCountryCode>("jo");

  const availableCountries = useMemo(() => {
    return PLATFORM_COUNTRIES.map((meta) => {
      if (meta.alwaysPublished) {
        return { ...meta, visible: true, isTesting: false };
      }
      const linkedItem = visibleItems.find((item) => item.id === meta.sandboxItemId);
      if (!linkedItem) {
        return { ...meta, visible: false, isTesting: true };
      }
      return {
        ...meta,
        visible: true,
        isTesting: linkedItem.status === "testing",
      };
    }).filter((c) => c.visible);
  }, [visibleItems]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const urlCountry = params.get("country");
    if (urlCountry === "iq" || urlCountry === "jo") {
      const allowed = availableCountries.some((c) => c.code === urlCountry);
      if (allowed) {
        setSelected(urlCountry);
        return;
      }
    }

    const inPreview = detectIsSandboxPreviewFrame();
    const saved = inPreview
      ? sessionStorage.getItem(PREVIEW_COUNTRY_SESSION_KEY)
      : localStorage.getItem(COUNTRY_STORAGE_KEY);
    if ((saved === "jo" || saved === "iq") && availableCountries.some((c) => c.code === saved)) {
      setSelected(saved);
    } else if (!availableCountries.some((c) => c.code === selected)) {
      setSelected("jo");
    }
  }, [availableCountries, isPreviewFrame]);

  const setCountry = (code: PlatformCountryCode) => {
    if (!availableCountries.some((c) => c.code === code)) return;
    setSelected(code);
    if (typeof window !== "undefined") {
      if (detectIsSandboxPreviewFrame()) {
        sessionStorage.setItem(PREVIEW_COUNTRY_SESSION_KEY, code);
      } else {
        localStorage.setItem(COUNTRY_STORAGE_KEY, code);
      }
    }
  };

  const activeCode: PlatformCountryCode = availableCountries.some((c) => c.code === selected)
    ? selected
    : "jo";

  const countryMeta =
    PLATFORM_COUNTRIES.find((c) => c.code === activeCode) || PLATFORM_COUNTRIES[0];

  const value = useMemo<CountryContextValue>(
    () => ({
      country: activeCode,
      countryMeta,
      availableCountries: availableCountries.map(({ visible: _v, ...rest }) => rest),
      setCountry,
      isIraq: activeCode === "iq",
      isJordan: activeCode === "jo",
    }),
    [activeCode, countryMeta, availableCountries],
  );

  return <CountryContext.Provider value={value}>{children}</CountryContext.Provider>;
}

export function useCountry() {
  return useContext(CountryContext);
}
