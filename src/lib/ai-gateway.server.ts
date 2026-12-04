import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
// Every AI call of this platform goes to ذروة العلم's `platform-ai` function, with the signed-in
// user's own token: the AI keys stay on the main platform's server (none here, none in the browser),
// and each student has a daily limit. Server-only module.
const SUPABASE_URL =
  (typeof process !== "undefined" &&
    (process.env["SUPABASE_URL"] || process.env["VITE_SUPABASE_URL"])) ||
  "https://esifpjjehdnpkhyilctv.supabase.co";

export class PlatformAiError extends Error {
  constructor(
    message: string,
    public status: number,
    public code?: string,
  ) {
    super(message);
  }
}

/** The Bearer token the browser sent with the request, or "" when not signed in. */
export function bearerFrom(request: Request): string {
  return (request.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
}

type Part = { type: "text"; text: string } | { type: "image_url"; image_url: { url: string } };
export type PlatformMessage = { role: "system" | "user" | "assistant"; content: string | Part[] };

export async function callPlatformAI(opts: {
  accessToken: string;
  messages: PlatformMessage[];
  system?: string;
  maxTokens?: number;
  temperature?: number;
}): Promise<string> {
  if (!opts.accessToken)
    throw new PlatformAiError("سجّل الدخول بحساب ذروة العلم", 401, "auth_required");
  const res = await fetch(`${SUPABASE_URL}/functions/v1/platform-ai`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${opts.accessToken}` },
    body: JSON.stringify({
      app: "future",
      system: opts.system,
      messages: opts.messages,
      maxTokens: opts.maxTokens,
      temperature: opts.temperature,
    }),
  });
  const data = (await res.json().catch(() => ({}))) as {
    text?: string;
    error?: string;
    code?: string;
  };
  if (!res.ok) throw new PlatformAiError(data.error || `AI ${res.status}`, res.status, data.code);
  return String(data.text ?? "");
}

// ---------------------------------------------------------------------------------------------
// The weekly scheduled scan (scan.server.ts) runs with no signed-in user, so it cannot use
// platform-ai. It keeps its own optional server-side key (LOVABLE_API_KEY in the Vercel env;
// never sent to the browser); without that key the scan simply skips the AI review step.

export function createLovableAiGatewayProvider(lovableApiKey: string) {
  return createOpenAICompatible({
    name: "lovable",
    baseURL: "https://ai.gateway.lovable.dev/v1",
    headers: {
      "Lovable-API-Key": lovableApiKey,
      "X-Lovable-AIG-SDK": "vercel-ai-sdk",
    },
  });
}
