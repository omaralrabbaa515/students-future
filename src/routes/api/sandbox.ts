import { createFileRoute } from "@tanstack/react-router";
import type { SandboxItem } from "@/lib/platform-sandbox";

let serverSandboxItems: SandboxItem[] = [];

export const Route = createFileRoute("/api/sandbox")({
  server: {
    handlers: {
      GET: async () => {
        return new Response(JSON.stringify({ items: serverSandboxItems }), {
          status: 200,
          headers: { "Content-Type": "application/json; charset=utf-8" },
        });
      },
      POST: async ({ request }) => {
        try {
          const body = (await request.json()) as { items?: unknown };
          if (Array.isArray(body.items)) {
            serverSandboxItems = body.items.slice(0, 200) as SandboxItem[];
          }
          return new Response(JSON.stringify({ ok: true, count: serverSandboxItems.length }), {
            status: 200,
            headers: { "Content-Type": "application/json; charset=utf-8" },
          });
        } catch {
          return new Response(JSON.stringify({ ok: false }), {
            status: 400,
            headers: { "Content-Type": "application/json; charset=utf-8" },
          });
        }
      },
    },
  },
});
