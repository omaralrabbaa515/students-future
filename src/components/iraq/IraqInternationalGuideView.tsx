import { CheckCircle2, ExternalLink, Globe2, GraduationCap, ShieldCheck } from "lucide-react";
import {
  IRAQ_INTL_GUIDE_SECTIONS,
  IRAQ_INTL_STEPS,
  IRAQ_STUDY_FUNDING_TRACKS,
} from "@/data/countries/iraq/international-guide";

export function IraqInternationalGuideView() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <div className="border-b border-border pb-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-3.5 py-1 text-xs font-bold text-brand mb-3">
          <Globe2 className="size-3.5" />
          <span>🇮🇶 مرشد الطلبة الوافدين — مبادرة «ادرس في العراق» (Study in Iraq)</span>
        </div>
        <h1 className="font-display text-3xl font-black sm:text-4xl text-foreground">
          دليل الطلبة العرب والأجانب للدراسة في جمهورية العراق
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-8 text-muted-foreground">
          المرجع الرسمي الشامل للتقديم على المنح المجانية ونصف المجانية والنفقة الخاصة في الجامعات العراقية الحكومية
          والأهلية عبر بوابة دائرة البعثات والعلاقات الثقافية في وزارة التعليم العالي والبحث العلمي العراقية.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href="https://studyiniraq.scrd-gate.gov.iq/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl bg-brand px-5 py-2.5 text-xs font-extrabold text-brand-foreground shadow-sm"
          >
            <span>البوابة الرسمية: studyiniraq.scrd-gate.gov.iq</span>
            <ExternalLink className="size-3.5" />
          </a>
          <a
            href="https://scrd-gate.gov.iq/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl border border-border bg-card px-5 py-2.5 text-xs font-extrabold text-foreground hover:border-brand/50"
          >
            <span>دائرة البعثات ومعادلة الشهادات: scrd-gate.gov.iq</span>
            <ExternalLink className="size-3.5" />
          </a>
        </div>
      </div>

      {/* 3 Funding Tracks */}
      <section className="mt-8">
        <h2 className="font-display text-xl font-black text-foreground mb-4">
          مسارات القبول والمنح المتاحة للطلبة الوافدين
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {IRAQ_STUDY_FUNDING_TRACKS.map((t) => (
            <div key={t.id} className="card-surface rounded-3xl border border-border p-5">
              <span className="rounded-full bg-brand/10 px-3 py-1 text-[11px] font-extrabold text-brand">
                {t.badge}
              </span>
              <h3 className="font-display text-base font-black text-foreground mt-3">{t.title}</h3>
              <p className="mt-2 text-xs leading-6 text-muted-foreground">{t.description}</p>
              <ul className="mt-3 space-y-1.5 text-xs">
                {t.benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-2 text-foreground">
                    <CheckCircle2 className="size-3.5 shrink-0 text-emerald-600 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 3 Official Guide Sections */}
      <section className="mt-10 space-y-5">
        {IRAQ_INTL_GUIDE_SECTIONS.map((sec) => (
          <div key={sec.partNumber} className="card-surface rounded-3xl border border-border p-6">
            <span className="rounded-full bg-surface-2 px-3 py-1 text-[11px] font-extrabold text-brand">
              {sec.partLabel}
            </span>
            <h2 className="font-display text-xl font-black text-foreground mt-2">{sec.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground leading-7">{sec.summary}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {sec.bulletPoints.map((bp, idx) => (
                <li key={idx} className="flex items-start gap-2.5 leading-7 text-foreground">
                  <ShieldCheck className="size-4 shrink-0 text-brand mt-1" />
                  <span>{bp}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs font-bold text-amber-900 dark:text-amber-200">
              💡 القاعدة الذهبية: {sec.goldenRule}
            </div>
          </div>
        ))}
      </section>

      {/* 5 Application Steps */}
      <section className="mt-10 rounded-3xl border border-border bg-surface/50 p-6">
        <div className="flex items-center gap-2 text-brand font-extrabold text-sm mb-4">
          <GraduationCap className="size-4" />
          <span>خطوات التقديم الإلكتروني عبر منصة «ادرس في العراق» (5 خطوات)</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {IRAQ_INTL_STEPS.map((s) => (
            <div key={s.step} className="rounded-2xl border border-border bg-card p-4">
              <span className="inline-flex size-7 items-center justify-center rounded-full bg-brand text-xs font-black text-brand-foreground">
                {s.step}
              </span>
              <h3 className="mt-2.5 text-xs font-extrabold text-foreground">{s.title}</h3>
              <p className="mt-1.5 text-[11px] leading-5 text-muted-foreground">{s.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
