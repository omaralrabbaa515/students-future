import { createFileRoute } from "@tanstack/react-router";
import { bearerFrom, callPlatformAI, PlatformAiError } from "@/lib/ai-gateway.server";

export type VisionTargetType = "cutoffs" | "certs" | "majors" | "magazine";

interface VisionRequestBody {
  images?: string[]; // Array of base64 data URLs
  targetType?: VisionTargetType;
  notes?: string;
}

export const Route = createFileRoute("/api/vision")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = (await request.json()) as VisionRequestBody;
          const images = body.images || [];
          const targetType = body.targetType || "cutoffs";
          const accessToken = bearerFrom(request);
          if (!accessToken) {
            return new Response(
              JSON.stringify({ success: false, error: "سجّل الدخول بحساب ذروة العلم أولاً" }),
              { status: 401, headers: { "Content-Type": "application/json" } },
            );
          }

          if (!images || images.length === 0) {
            return new Response(
              JSON.stringify({
                success: false,
                error: "لم يتم إرسال أي صور للتحليل",
              }),
              { status: 400, headers: { "Content-Type": "application/json" } },
            );
          }

          let aiError = "تعذّر قراءة الصور الآن";
          try {
            const prompt = buildVisionExtractionPrompt(targetType, body.notes);
            const text = await callPlatformAI({
              accessToken,
              maxTokens: 4000,
              temperature: 0.1,
              messages: [
                {
                  role: "user",
                  content: [
                    { type: "text", text: prompt },
                    ...images
                      .slice(0, 5)
                      .map((url) => ({ type: "image_url" as const, image_url: { url } })),
                  ],
                },
              ],
            });

            const extractedItems = parseJsonFromAiText(text, targetType);
            if (extractedItems && extractedItems.length > 0) {
              return new Response(
                JSON.stringify({
                  success: true,
                  engine: "multimodal_ai",
                  count: extractedItems.length,
                  targetType,
                  items: extractedItems,
                }),
                { headers: { "Content-Type": "application/json" } },
              );
            }
            aiError = "ما لقينا بيانات بالصور. جرّب صوراً أوضح.";
          } catch (err) {
            console.warn("[Vision API] platform-ai error:", err);
            if (err instanceof PlatformAiError) aiError = err.message;
          }

          // Never invent rows from images that were not read: official data is reviewed from these.
          return new Response(JSON.stringify({ success: false, error: aiError }), {
            status: 503,
            headers: { "Content-Type": "application/json" },
          });
        } catch (e: any) {
          return new Response(
            JSON.stringify({
              success: false,
              error: e.message || "حدث خطأ أثناء معالجة الصور",
            }),
            { status: 500, headers: { "Content-Type": "application/json" } },
          );
        }
      },
    },
  },
});

function buildVisionExtractionPrompt(targetType: VisionTargetType, notes?: string): string {
  const base = `You are a high-precision OCR and data extraction system specialized in Jordanian higher education, Ministry of Higher Education (MOHE) admission cutoffs, Civil Service Commission (SPAC) reports, and professional certification documents.
Read all attached images carefully. Extract ALL information present in tables, headings, and text with 100% precision. Return ONLY a valid JSON array of objects.`;

  switch (targetType) {
    case "cutoffs":
      return `${base}
Target: University Competitive Admission Cutoffs (الحدود الدنيا لمعدلات القبول التنافسي).
Extract an array of objects matching this JSON schema:
[
  {
    "university": "اسم الجامعة الرسمية",
    "major": "اسم التخصص الدقيق",
    "branch": "الفرع (علمي / أدبي / صناعي / IT)",
    "cutoff": 88.5,
    "year": "2024/2025",
    "creditHourPrice": 35
  }
]
${notes ? `Additional context: ${notes}` : ""}`;

    case "certs":
      return `${base}
Target: Free Professional Certifications (الشهادات العالمية المجانية المعتمدة).
Extract an array of objects matching this JSON schema:
[
  {
    "title": "عنوان الشهادة أو المسار",
    "provider": "الجهة المانحة (Harvard, Google, IBM, Cisco...)",
    "durationHours": 40,
    "level": "مبتدئ إلى متوسط",
    "url": "https://...",
    "domain": "المجال التقني أو الإداري",
    "summary": "نبذة عن محتوى الشهادة وأهميتها للخريج"
  }
]
${notes ? `Additional context: ${notes}` : ""}`;

    case "majors":
      return `${base}
Target: Academic Majors & Labor Market Indicators (دليل التخصصات وسوق العمل).
Extract an array of objects matching this JSON schema:
[
  {
    "name": "اسم التخصص",
    "field": "المجال الأكاديمي",
    "classification": "مطلوب" | "مشبع" | "راكد",
    "employmentRate": "85%",
    "entrySalary": 600,
    "remoteWorkIndex": "مرتفع" | "متوسط" | "نادر",
    "gulfDemand": "مرتفع" | "متوسط" | "محدود",
    "summary": "ملخص توجيهي عن التخصص في الأردن"
  }
]
${notes ? `Additional context: ${notes}` : ""}`;

    case "magazine":
      return `${base}
Target: Expert Magazine Article or Ministerial Decree (مقال خبير أو قرار وزاري).
Extract an array of objects matching this JSON schema:
[
  {
    "title": "عنوان المقال أو القرار الرسمي",
    "author": "اسم الكاتب أو الجهة الرسمية",
    "summary": "خلاصة تنفيذية مركزة",
    "category": "tawjihi_advice" | "market_trends" | "ai_and_tech" | "admissions_and_grants",
    "sourceReference": "المصدر الرسمي",
    "keyTakeaways": ["نقطة 1", "نقطة 2", "نقطة 3"],
    "content": ["فقرة 1...", "فقرة 2..."]
  }
]
${notes ? `Additional context: ${notes}` : ""}`;
  }
}

function parseJsonFromAiText(text: string, targetType: VisionTargetType): any[] | null {
  try {
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.warn("Failed to parse JSON directly, retrying markdown code block:", e);
  }

  try {
    const blockMatch = text.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
    if (blockMatch) {
      const parsed = JSON.parse(blockMatch[1]);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.warn("Failed to parse code block JSON:", e);
  }

  return null;
}
