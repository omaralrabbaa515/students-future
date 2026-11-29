import { Globe2 } from "lucide-react";
import { useCountry } from "@/lib/country-context";

export function CountrySwitcher() {
  const { country, availableCountries, setCountry } = useCountry();

  // إذا كانت الأردن وحدها منشورة خارج وضع الاختبار لا داعي لإظهار مبدّل الدول للطلاب
  if (availableCountries.length <= 1) {
    return (
      <span
        className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 text-[11px] font-bold text-muted-foreground"
        title="الدولة الحالية للمنصة"
      >
        <Globe2 className="size-3.5 text-brand" />
        <span>🇯🇴 الأردن</span>
      </span>
    );
  }

  return (
    <div
      className="inline-flex items-center gap-1 rounded-full border border-border bg-surface p-0.5 shadow-2xs"
      role="group"
      aria-label="تبديل دولة المنصة"
    >
      {availableCountries.map((c) => {
        const active = c.code === country;
        return (
          <button
            key={c.code}
            type="button"
            onClick={() => setCountry(c.code)}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-extrabold transition-all cursor-pointer ${
              active
                ? "bg-brand text-brand-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground hover:bg-background"
            }`}
            title={`تبديل كامل المنصة إلى ${c.name}`}
          >
            <span>{c.flag}</span>
            <span>{c.shortName}</span>
            {c.isTesting && (
              <span className="rounded-full bg-amber-500 px-1.5 py-0.2 text-[9px] font-black text-white">
                اختبار
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
