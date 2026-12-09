import { useChat } from "@ai-sdk/react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { DefaultChatTransport } from "ai";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Scale, Sparkles, User, Bot, Copy, Check, ArrowRight } from "lucide-react";

import { majors } from "@/data/majors";
import {
  buildMetaTags,
  buildWebApplicationSchema,
  buildBreadcrumbSchema,
  SITE_URL,
} from "@/lib/seo";
import { useCountry } from "@/lib/country-context";
import { IraqAdvisorView } from "@/components/iraq/IraqAdvisorView";
import { authHeaders } from "@/integrations/supabase/auth-headers";

type AdvisorSearch = { q?: string | undefined };

export const Route = createFileRoute("/advisor")({
  validateSearch: (search: Record<string, unknown>): AdvisorSearch => {
    const raw = search["q"];
    return { q: typeof raw === "string" && raw.trim() ? raw.trim() : undefined };
  },

  head: () => ({
    meta: buildMetaTags({
      title: "المستشار الأكاديمي والمهني الذكي التفاعلي 2026",
      description:
        "استشر مرشدك الأكاديمي الذكي في منصة «الطلاب والمستقبل»: تحليل نسب التشغيل، فحص فرص القبول التنافسي والموازي بمعدلك، استعراض الرواتب وأسعار الساعات في الجامعات الأردنية.",
      keywords:
        "المستشار الذكي، مستشار الطلاب والمستقبل، توجيه أكاديمي بالذكاء الاصطناعي، تخصصات التوجيهي، معدلات القبول الأردن، رواتب التخصصات الأردنية",
      path: "/advisor",
    }),
    links: [{ rel: "canonical", href: `${SITE_URL}/advisor` }],
  }),
  component: AdvisorWrapper,
});

function AdvisorWrapper() {
  const { isIraq } = useCountry();
  const { q } = Route.useSearch();
  if (isIraq) return <IraqAdvisorView initialQuery={q} />;
  return <Advisor />;
}

const QUICK_FOLLOWUPS = [
  "كم راتب هذا التخصص في الأردن والخليج والعمل عن بُعد؟",
  "كم سعر الساعة وتكلفة الدراسة ومعدل القبول (تنافس وموازي)؟",
  "ما هي أفضل جامعة أردنية تطرح هذا التخصص؟",
  "هل دراسة التخصص صعبة وما هي أبرز مواده؟",
  "اعرض لي الشهادات العالمية المجانية المعتمدة لدعم هذا المسار",
  "ما هي البدائل الأكاديمية الذكية ذات الأمان الأعلى؟",
];

const STARTER_QUESTIONS = [
  { icon: "💡", text: "شو التخصصات الأكثر طلباً واللي بتنصح فيها لسوق العمل؟" },
  { icon: "⚖️", text: "قارن بين الأمن السيبراني والذكاء الاصطناعي من حيث الرواتب والطلب" },
  { icon: "💰", text: "كم رواتب تخصصات تكنولوجيا المعلومات والتمريض في الأردن والخليج؟" },
  { icon: "🎯", text: "معدلي 85 علمي بالتوجيهي.. شو أفضل التخصصات والجامعات إلي؟" },
  {
    icon: "🌍",
    text: "أنا طالب وافد بشهادة عربية.. كيف أحسب معادلتي واستثناء الـ 5 علامات والحقول الأربعة؟",
  },
  { icon: "📜", text: "اقترح لي أقوى الدورات والشهادات المجانية المعتمدة لتقوية سيرتي الذاتية" },
  { icon: "💳", text: "كم سعر ساعة الطب البشري وهندسة البرمجيات في التنافس والموازي؟" },
  { icon: "🏛️", text: "قارن بين الجامعة الأردنية وجامعة العلوم والتكنولوجيا (التكنو)" },
  { icon: "🩺", text: "احكيلي عن التخصصات الطبية والصحية وأيها أسرع توظيفاً؟" },
  { icon: "🇩🇪", text: "احكيلي عن الجامعة الألمانية الأردنية وسنة التدريب في ألمانيا" },
];

function Advisor() {
  const { q } = Route.useSearch();
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const sentInitial = useRef(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat", headers: authHeaders }),
    onError: (err) =>
      setError(
        err.message.includes("402")
          ? "انتهى رصيد خدمة الذكاء الاصطناعي في هذه المنصة. يرجى إبلاغ مسؤول المنصة لتعبئة الرصيد."
          : "تعذّر الحصول على رد من المستشار الآن. حاول مرة أخرى بعد قليل.",
      ),
  });

  const isLoading = status === "submitted" || status === "streaming";

  useEffect(() => {
    if (q && !sentInitial.current) {
      sentInitial.current = true;
      const initialPrompt =
        q.trim().split(/\s+/).length > 4
          ? q.trim()
          : `أرغب بتحليل شامل واستشارة تفاعلية لتخصص: ${q}`;
      void sendMessage({ text: initialPrompt });
    }
  }, [q, sendMessage]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const submit = (text: string) => {
    const value = text.trim();
    if (!value || isLoading) return;
    setError(null);
    setInput("");
    void sendMessage({ text: value });
  };

  const handleCopy = (id: string, text: string) => {
    void navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const advisorAppSchema = buildWebApplicationSchema(
    "المستشار الأكاديمي والمهني الذكي",
    "نظام ذكاء اصطناعي تفاعلي لمرافقة طلبة التوجيهي والجامعات في اختيار التخصص والجامعة بناءً على بيانات سوق العمل الأردني.",
    "/advisor",
  );
  const breadcrumbsSchema = buildBreadcrumbSchema([
    { name: "الرئيسية", path: "/" },
    { name: "المستشار الذكي", path: "/advisor" },
  ]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(advisorAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-3.5 py-1 text-xs font-bold text-brand mb-2">
            <Bot className="size-3.5" />
            <span>مرشدك الأكاديمي والمهني التفاعلي 2026</span>
          </div>
          <h1 className="font-display text-3xl font-extrabold sm:text-4xl text-foreground">
            المستشار الذكي المعتمد
          </h1>
          <p className="text-muted-foreground mt-2 text-sm leading-7 max-w-2xl">
            متكامل مع كافة أقسام المنصة: يحلل مؤشرات التشغيل للـ 121 تخصصاً، ويقارن الـ 19 جامعة
            أردنية، ويقترح عليك من بنك الـ 481 دورة مجانية معتمدة، ويجيب عن معادلة الشهادات العربية
            والحقول الأربعة للطلبة الوافدين.
          </p>
        </div>

        <div className="flex flex-wrap sm:flex-col gap-2 shrink-0">
          <Link
            to="/compare"
            className="inline-flex items-center gap-1.5 rounded-xl border border-secondary/40 bg-secondary/10 px-3.5 py-2 text-xs font-bold text-secondary hover:bg-secondary/20 transition-colors"
          >
            <Scale className="size-3.5" />
            <span>مختبر المقارنة اللحظية</span>
          </Link>
          <Link
            to="/international-guide"
            className="inline-flex items-center gap-1.5 rounded-xl border border-brand/40 bg-brand/10 px-3.5 py-2 text-xs font-bold text-brand-ink hover:bg-brand/20 transition-colors"
          >
            <span>🌍 مرشد الطلبة الوافدين</span>
          </Link>
          <Link
            to="/account"
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3.5 py-2 text-xs font-bold text-foreground hover:bg-secondary/40 transition-colors"
          >
            <User className="size-3.5 text-brand" />
            <span>ملفي الأكاديمي</span>
          </Link>
        </div>
      </div>

      {/* Suggested Starter Questions and Majors */}
      {messages.length === 0 && (
        <div className="mt-8 space-y-4">
          <div className="card-surface p-6">
            <p className="text-xs font-bold text-muted-foreground mb-3 flex items-center gap-1.5">
              <Sparkles className="size-3.5 text-brand" />
              <span>أسئلة شائعة لبدء استشارتك التفاعلية خطوة بخطوة:</span>
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {STARTER_QUESTIONS.map((qItem) => (
                <button
                  key={qItem.text}
                  type="button"
                  onClick={() => submit(qItem.text)}
                  className="flex items-center gap-2.5 text-right p-3 rounded-xl border border-border bg-card hover:border-brand/60 hover:bg-brand/5 text-foreground text-xs font-semibold transition-all cursor-pointer shadow-xs"
                >
                  <span className="text-base shrink-0">{qItem.icon}</span>
                  <span className="line-clamp-2 leading-5">{qItem.text}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="card-surface p-5">
            <p className="text-xs font-bold text-muted-foreground mb-3 flex items-center gap-1.5">
              <Bot className="size-3.5 text-brand" />
              <span>أو اختر تخصصاً للبدء الفوري بالتحليل المرحلي:</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {majors.slice(0, 10).map((major) => (
                <button
                  key={major.slug}
                  type="button"
                  onClick={() => submit(`أرغب باستشارة تفاعلية لتخصص: ${major.name}`)}
                  className="border-border bg-card hover:border-brand hover:text-brand rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer shadow-xs"
                >
                  {major.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Chat Messages */}
      <div className="mt-6 space-y-5">
        {messages.map((message) => {
          const text =
            message.parts && message.parts.length > 0
              ? message.parts.map((part) => (part.type === "text" ? part.text : "")).join("")
              : ((message as Record<string, unknown>)["content"] as string) || "";
          const isUser = message.role === "user";

          return (
            <div
              key={message.id}
              className={
                isUser
                  ? "bg-brand text-brand-foreground ms-auto max-w-[85%] rounded-2xl px-5 py-3.5 text-sm shadow-md"
                  : "card-surface p-6 shadow-sm"
              }
            >
              {isUser ? (
                <p className="leading-7 font-medium">{text}</p>
              ) : (
                <>
                  <div className="flex items-center gap-2 mb-3 pb-2 border-b border-border/60 text-xs font-bold text-brand">
                    <Bot className="size-4" />
                    <span>تحليل المستشار الذكي لمنصة الطلاب والمستقبل</span>
                  </div>

                  <div className="prose-ar text-sm leading-8 text-foreground">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{text}</ReactMarkdown>
                  </div>

                  {text && (
                    <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs">
                      <button
                        type="button"
                        onClick={() => handleCopy(message.id, text)}
                        className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 cursor-pointer"
                      >
                        {copiedId === message.id ? (
                          <>
                            <Check className="size-3.5 text-accent" />
                            <span className="text-accent font-bold">تم نسخ الرد!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="size-3.5" />
                            <span>نسخ التحليل</span>
                          </>
                        )}
                      </button>

                      <Link
                        to="/compare"
                        className="text-brand-ink hover:underline font-bold inline-flex items-center gap-1"
                      >
                        <span>مقارنة هذا التخصص بمختبر المقارنة ←</span>
                      </Link>
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })}

        {isLoading && (
          <div className="card-surface p-4 text-xs text-muted-foreground flex items-center gap-2 animate-pulse">
            <Bot className="size-4 text-brand animate-spin" />
            <span>يجري مطابقة بيانات ديوان الخدمة المدنية ومصادر المنصة وإعداد الرد التفاعلي…</span>
          </div>
        )}

        {error && (
          <p className="border-destructive/40 bg-destructive/10 text-destructive rounded-xl border p-4 text-sm font-medium">
            {error}
          </p>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Quick Follow-up chips when conversation is active */}
      {messages.length > 0 && !isLoading && (
        <div className="mt-5 space-y-2">
          <p className="text-xs text-muted-foreground font-bold">اقتراحات لمواصلة الحوار:</p>
          <div className="flex flex-wrap gap-2">
            {QUICK_FOLLOWUPS.map((followUp) => (
              <button
                key={followUp}
                type="button"
                onClick={() => submit(followUp)}
                className="rounded-full border border-brand/30 bg-brand/5 hover:bg-brand/15 hover:border-brand text-foreground px-3 py-1 text-xs transition-colors cursor-pointer"
              >
                {followUp}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Bar */}
      <form
        className="bg-background/95 sticky bottom-0 mt-6 flex gap-2 py-4 backdrop-blur-xl border-t border-border"
        onSubmit={(event) => {
          event.preventDefault();
          submit(input);
        }}
      >
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="اكتب سؤالك أو اذكر معدلك بالتوجيهي… مثال: معدلي 82، ما أفضل تخصص مطلوب؟"
          className="border-border bg-card focus:border-brand min-w-0 flex-1 rounded-xl border px-4 py-3 text-sm text-foreground focus:outline-none shadow-xs"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="bg-brand text-brand-foreground rounded-xl px-6 py-3 text-sm font-bold shadow-sm transition-transform hover:-translate-y-0.5 disabled:opacity-50 cursor-pointer shrink-0"
        >
          إرسال
        </button>
      </form>
    </div>
  );
}
