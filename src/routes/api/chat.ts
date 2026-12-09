import { createFileRoute } from "@tanstack/react-router";
import { createUIMessageStream, createUIMessageStreamResponse, type UIMessage } from "ai";

import { bearerFrom, callPlatformAI, type PlatformMessage } from "@/lib/ai-gateway.server";
import { ADVISOR_SYSTEM_PROMPT } from "@/lib/advisor-prompt";
import { generateLocalAdvisorResponse } from "@/lib/local-advisor-ai";

type ChatRequestBody = { messages?: unknown };

const MAX_MESSAGES = 20;
const MAX_MESSAGE_CHARS = 4000;
const ALLOWED_ROLES = new Set(["user", "assistant"]);

/** التحقق من الرسائل القادمة: أدوار مسموحة فقط، وحد أقصى للعدد والطول */
function sanitizeMessages(input: unknown): UIMessage[] | null {
  if (!Array.isArray(input) || input.length === 0 || input.length > MAX_MESSAGES) {
    return null;
  }
  const cleaned: UIMessage[] = [];
  for (const raw of input) {
    if (typeof raw !== "object" || raw === null) return null;
    const msg = raw as Record<string, unknown>;
    if (typeof msg["role"] !== "string" || !ALLOWED_ROLES.has(msg["role"])) return null;
    if (!Array.isArray(msg["parts"])) return null;
    let chars = 0;
    for (const part of msg["parts"] as unknown[]) {
      if (typeof part !== "object" || part === null) return null;
      const p = part as Record<string, unknown>;
      if (p["type"] === "text" && typeof p["text"] === "string") {
        chars += p["text"].length;
      }
    }
    if (chars > MAX_MESSAGE_CHARS) return null;
    cleaned.push(raw as UIMessage);
  }
  return cleaned;
}

/** توليد دفق استجابة محلي ذكي مستند إلى بيانات المنصة عند عدم توفر مفتاح خارجي أو حدوث خطأ */
function createLocalSmartStreamResponse(userQuery: string, originalMessages?: UIMessage[]) {
  return streamTextAsUIMessages(
    generateLocalAdvisorResponse(userQuery, originalMessages),
    originalMessages,
  );
}

/** يعرض نصاً جاهزاً (من المحرك المحلي أو من platform-ai) بنفس شكل دفق المحادثة */
function streamTextAsUIMessages(fullText: string, originalMessages?: UIMessage[]) {
  const stream = createUIMessageStream({
    originalMessages,
    async execute({ writer }) {
      const partId = `part-${Date.now()}`;
      writer.write({ type: "text-start", id: partId });

      // تقسيم النص لمحاكاة تدفق الذكاء الاصطناعي بسلاسة تدريجية
      const words = fullText.split(" ");
      for (let i = 0; i < words.length; i += 2) {
        const chunk = words.slice(i, i + 2).join(" ") + (i + 2 < words.length ? " " : "");
        writer.write({
          type: "text-delta",
          id: partId,
          delta: chunk,
        });
        // فاصل زمني قصير لمحاكاة التفاعل الحي والسلس للمستشار
        await new Promise((resolve) => setTimeout(resolve, 16));
      }

      writer.write({ type: "text-end", id: partId });
    },
  });

  return createUIMessageStreamResponse({ stream });
}

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: ChatRequestBody;
        try {
          body = (await request.json()) as ChatRequestBody;
        } catch {
          return new Response("طلب غير صالح", { status: 400 });
        }

        const messages = sanitizeMessages(body.messages);
        if (!messages || messages.length === 0) {
          return new Response("الرسائل غير صالحة", { status: 400 });
        }

        // استخراج نص آخر رسالة للمستخدم
        const lastMsg = messages[messages.length - 1];
        const lastUserText =
          lastMsg.parts
            ?.map((p) => (p.type === "text" ? p.text : ""))
            .join(" ")
            .trim() || "";

        // signed out → the platform's own data engine (no AI cost); signed in → platform-ai
        const accessToken = bearerFrom(request);
        if (!accessToken) {
          return createLocalSmartStreamResponse(lastUserText, messages);
        }

        try {
          const history: PlatformMessage[] = messages.map((m) => ({
            role: m.role === "assistant" ? "assistant" : "user",
            content: (m.parts ?? [])
              .map((p) => (p.type === "text" ? p.text : ""))
              .join(" ")
              .trim(),
          }));
          const text = await callPlatformAI({
            accessToken,
            system: ADVISOR_SYSTEM_PROMPT,
            messages: history.filter((m) => m.content),
            maxTokens: 1800,
          });
          return streamTextAsUIMessages(text, messages);
        } catch (error) {
          console.error("[Advisor AI] platform-ai failed, falling back to local engine:", error);
          return createLocalSmartStreamResponse(lastUserText, messages);
        }
      },
    },
  },
});
