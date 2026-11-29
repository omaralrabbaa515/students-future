import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Bot, Check, Copy, Sparkles, User } from "lucide-react";
import { generateIraqAdvisorResponse } from "@/lib/iraq-advisor-ai";

const IRAQ_STARTER_QUESTIONS = [
  { icon: "🎯", text: "معدلي 92% علمي بالسادس الإعدادي.. ما أفضل التخصصات المتاحة لي في العراق؟" },
  { icon: "📊", text: "ما التخصصات المشمولة بالتعيين المركزي وما الفائضة حسب مجلس الخدمة الاتحادي؟" },
  { icon: "💳", text: "كم تبلغ أقساط الموازي والجامعات الأهلية في العراق بالدينار العراقي؟" },
  { icon: "💰", text: "كم متوسط الرواتب الشهرية في العراق للطب والهندسة والبرمجة والمحاسبة؟" },
  { icon: "🏛️", text: "احكيلي عن الجامعة التكنولوجية وجامعة بغداد وجامعة المستقبل الأهلية" },
  { icon: "🌍", text: "ما شروط ومنح مبادرة ادرس في العراق ومعادلة الشهادات للطلبة الوافدين؟" },
  { icon: "📚", text: "كيف يعمل نظام السادس الإعدادي الموحّد بعد إلغاء الإحيائي والتطبيقي وزانكولاين؟" },
  { icon: "⚡", text: "أعطني تحليلاً لتخصص الذكاء الاصطناعي والأمن السيبراني في العراق" },
];

type IraqMsg = { id: string; role: "user" | "assistant"; text: string };

export function IraqAdvisorView({ initialQuery }: { initialQuery?: string }) {
  const [messages, setMessages] = useState<IraqMsg[]>([]);
  const [input, setInput] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const sentInitial = useRef(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    const userMsg: IraqMsg = { id: `u-${Date.now()}`, role: "user", text };
    const replyText = generateIraqAdvisorResponse(text);
    const botMsg: IraqMsg = { id: `a-${Date.now() + 1}`, role: "assistant", text: replyText };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  useEffect(() => {
    if (initialQuery && !sentInitial.current) {
      sentInitial.current = true;
      send(initialQuery);
    }
  }, [initialQuery]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <div className="card-surface rounded-3xl border border-border p-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-3.5 py-1 text-xs font-extrabold text-brand">
          <Sparkles className="size-3.5" />
          <span>🇮🇶 المستشار الذكي — جمهورية العراق (بيانات رسمية 100%)</span>
        </div>
        <h1 className="font-display mt-3 text-2xl font-black sm:text-3xl text-foreground">
          المستشار الأكاديمي والمهني لطلبة جمهورية العراق
        </h1>
        <p className="mt-2 text-xs sm:text-sm leading-7 text-muted-foreground">
          يجيبك فوراً ببيانات عراقية رسمية منفصلة تماماً: الحدود الدنيا للقبول المركزي والموازي والأهلي، مجلس الخدمة
          الاتحادي، الـ 127 جامعة وكلية عراقية، الرواتب والأقساط بالدينار العراقي، ومبادرة «ادرس في العراق».
        </p>
      </div>

      {/* Starter questions */}
      {messages.length === 0 && (
        <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
          {IRAQ_STARTER_QUESTIONS.map((q) => (
            <button
              key={q.text}
              type="button"
              onClick={() => send(q.text)}
              className="card-surface flex items-start gap-2.5 rounded-2xl border border-border p-3.5 text-right text-xs font-bold text-foreground hover:border-brand/50 transition cursor-pointer"
            >
              <span className="text-base">{q.icon}</span>
              <span className="leading-6">{q.text}</span>
            </button>
          ))}
        </div>
      )}

      {/* Messages */}
      <div className="mt-6 space-y-4">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : "flex-row"}`}
          >
            <div
              className={`flex size-9 shrink-0 items-center justify-center rounded-2xl ${
                m.role === "user" ? "bg-brand text-brand-foreground" : "bg-surface-2 text-brand"
              }`}
            >
              {m.role === "user" ? <User className="size-4" /> : <Bot className="size-4" />}
            </div>

            <div
              className={`max-w-[85%] rounded-3xl border px-5 py-4 text-sm leading-8 ${
                m.role === "user"
                  ? "border-brand/30 bg-brand text-brand-foreground"
                  : "card-surface border-border text-foreground"
              }`}
            >
              {m.role === "user" ? (
                <p className="font-bold">{m.text}</p>
              ) : (
                <div className="prose prose-sm dark:prose-invert max-w-none">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.text}</ReactMarkdown>
                  <div className="mt-3 flex justify-end border-t border-border/60 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        void navigator.clipboard.writeText(m.text);
                        setCopiedId(m.id);
                        setTimeout(() => setCopiedId(null), 2000);
                      }}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-muted-foreground hover:text-brand cursor-pointer"
                    >
                      {copiedId === m.id ? <Check className="size-3.5 text-emerald-500" /> : <Copy className="size-3.5" />}
                      <span>{copiedId === m.id ? "تم النسخ" : "نسخ الإجابة"}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="card-surface sticky bottom-4 mt-6 flex gap-2 rounded-2xl border border-border p-2 shadow-lg"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="اكتب سؤالك عن السادس الإعدادي، جامعة عراقية، التعيين المركزي، أو الأقساط..."
          className="flex-1 bg-transparent px-3 py-2 text-sm text-foreground focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-xl bg-brand px-5 py-2.5 text-xs font-extrabold text-brand-foreground cursor-pointer"
        >
          <Sparkles className="size-3.5" />
          <span>إرسال</span>
        </button>
      </form>
    </div>
  );
}
