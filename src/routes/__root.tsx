import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { ThemeToggle } from "@/components/ThemeToggle";
import { UserNav } from "@/components/UserNav";
import { CountrySwitcher } from "@/components/CountrySwitcher";
import { PlatformCountryProvider, useCountry } from "@/lib/country-context";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { usePlatformSandbox } from "@/lib/platform-sandbox";

function NotFoundComponent() {
  useEffect(() => {
    if (typeof window !== "undefined" && window.location.pathname.startsWith("/~oauth")) {
      window.location.replace("/auth?oauth_provider=google");
    }
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">٤٠٤</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">الصفحة غير موجودة</h2>
        <p className="mt-2 text-sm leading-7 text-muted-foreground">
          الصفحة التي تبحث عنها غير متوفرة أو تم نقلها إلى مكان آخر.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            العودة إلى الرئيسية
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          تعذّر تحميل هذه الصفحة
        </h1>
        <p className="mt-2 text-sm leading-7 text-muted-foreground">
          حدث خطأ غير متوقع من جانبنا. يمكنك إعادة المحاولة أو العودة إلى الصفحة الرئيسية.
        </p>
        {error?.message && (
          <p className="mt-3 rounded-lg border border-destructive/30 bg-destructive/10 p-3 font-mono text-xs text-destructive text-left dir-ltr max-h-32 overflow-auto">
            {error.message}
          </p>
        )}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            إعادة المحاولة
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            العودة إلى الرئيسية
          </a>
        </div>
      </div>
    </div>
  );
}


import {
  SITE_URL,
  BRAND_NAME,
  buildMetaTags,
  buildWebSiteSchema,
  buildOrganizationSchema,
} from "@/lib/seo";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, maximum-scale=5" },
      ...buildMetaTags({ path: "/" }),
    ],
    links: [
      { rel: "canonical", href: SITE_URL },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "sitemap", type: "application/xml", href: "/sitemap.xml" },
      { rel: "alternate", hrefLang: "ar", href: SITE_URL },
      { rel: "alternate", hrefLang: "x-default", href: SITE_URL },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Noto+Kufi+Arabic:wght@500;700;800&display=swap",
      },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "apple-touch-icon", href: "/logo.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const websiteSchema = buildWebSiteSchema();
  const orgSchema = buildOrganizationSchema();

  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'){document.documentElement.classList.add('dark')}else{document.documentElement.classList.remove('dark')}}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <HeadContent />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-brand/20 selection:text-brand">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

const navLinks = [
  { to: "/", label: "الرئيسية" },
  { to: "/advisor", label: "المستشار الذكي" },
  { to: "/ministerial-exams", label: "امتحاناتك الوزارية" },
  { to: "/majors", label: "دليل التخصصات" },
  { to: "/universities", label: "استكشاف الجامعات" },
  { to: "/international-guide", label: "مرشد الطلبة الوافدين" },
  { to: "/compare", label: "مختبر المقارنة" },
  { to: "/certifications", label: "دورات مجانية" },
  { to: "/sources", label: "المصادر الرسمية" },
] as const;


function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <PlatformCountryProvider>
        <RootInner />
      </PlatformCountryProvider>
    </QueryClientProvider>
  );
}

function RootInner() {
  const { visibleItems, isPreviewFrame } = usePlatformSandbox();
  const { countryMeta } = useCountry();
  const announcements = visibleItems.filter((item) => item.type === "announcement");

  return (
    <div className="bg-background flex min-h-screen flex-col">
      {isPreviewFrame && (
        <div className="bg-amber-500/15 border-b border-amber-500/40 px-4 py-1.5 text-center text-[11px] font-extrabold text-amber-700 dark:text-amber-300">
          🧪 وضع المعاينة الحية (اختبار المنصة) — يمكنك التبديل بين الدول قيد الاختبار ({countryMeta.flag} {countryMeta.shortName}) من الشريط العلوي ومعاينتها بالمناظير الثلاثة قبل الإظهار الرسمي
        </div>
      )}

      <header className="border-border/70 bg-background/85 sticky top-0 z-50 border-b backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <Link to="/" preload="intent" preloadDelay={20} className="group flex items-center gap-2.5">
              <img
                src="/logo.png"
                alt="شعار منصة الطلاب والمستقبل"
                width={512}
                height={512}
                className="size-9.5 object-contain rounded-xl drop-shadow-[0_2px_8px_rgba(56,189,248,0.25)] transition-transform duration-300 group-hover:scale-105"
              />
              <span className="font-display text-base font-extrabold tracking-tight">
                الطلاب <span className="text-brand-ink">والمستقبل</span>
              </span>
            </Link>
            <CountrySwitcher />
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <nav className="flex flex-wrap items-center gap-0.5 text-sm">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  preload="intent"
                  preloadDelay={20}
                  className="text-muted-foreground hover:text-foreground hover:bg-surface rounded-full px-3 py-1.5 transition-colors duration-150"
                  activeProps={{
                    className: "bg-surface-2 text-foreground font-bold shadow-xs",
                  }}
                  activeOptions={{ exact: link.to === "/" }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-2 border-r border-border pr-2 mr-1">
              <ThemeToggle />
              <UserNav />
            </div>
          </div>
        </div>
      </header>

      {announcements.length > 0 && (
        <div className="border-b border-border/60 bg-surface/60">
          <div className="mx-auto max-w-6xl space-y-2 px-4 py-2.5">
            {announcements.map((ann) => {
              const toneClass =
                ann.tone === "emerald"
                  ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-950 dark:text-emerald-100"
                  : ann.tone === "amber"
                    ? "border-amber-500/35 bg-amber-500/10 text-amber-950 dark:text-amber-100"
                    : "border-brand/35 bg-brand/10 text-foreground";
              return (
                <div
                  key={ann.id}
                  className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-2.5 text-xs sm:text-sm ${toneClass}`}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    {(ann.status === "testing" || ann.isLiveDraft) && (
                      <span className="rounded-full bg-amber-500 px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                        {ann.isLiveDraft ? "⚡ مسودة معاينة حية" : "🧪 قيد الاختبار"}
                      </span>
                    )}
                    <span className="font-extrabold">{ann.title}</span>
                    {ann.summary && <span className="opacity-90">— {ann.summary}</span>}
                  </div>
                  {ann.ctaLabel && ann.ctaHref && (
                    <a
                      href={ann.ctaHref}
                      className="bg-brand text-brand-foreground rounded-xl px-3 py-1 text-xs font-bold shadow-2xs"
                    >
                      {ann.ctaLabel} ←
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-border/70 bg-surface/70 mt-16 border-t">
        <div className="text-muted-foreground mx-auto max-w-6xl px-4 py-10 text-sm">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="شعار منصة الطلاب والمستقبل"
              width={512}
              height={512}
              className="size-8 object-contain rounded-lg drop-shadow-sm"
            />
            <p className="font-display text-foreground text-base font-bold">
              منصة الطلاب والمستقبل — {countryMeta.flag} {countryMeta.name}
            </p>
          </div>
          <p className="mt-3 max-w-3xl leading-8">{countryMeta.footerSourcesNote}</p>
          <p className="mt-4 text-xs opacity-80">
            جميع الحقوق محفوظة — بإشراف عمر الرباع ومحمود جوارنة © {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
}

