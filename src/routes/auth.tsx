import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { supabase } from "@/integrations/supabase/client";
import { consumeSsoToken, signInViaAlthrow } from "@/integrations/supabase/althrowAuth";
import { getLocalAuthUser, saveLocalAuthUser, SUPERVISOR_EMAILS } from "@/hooks/use-auth";
import { detectIsSandboxPreviewFrame } from "@/lib/platform-sandbox";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "تسجيل الدخول | الطلاب والمستقبل" },
      {
        name: "description",
        content: "صفحة تسجيل الدخول للطلبة ومشرفي منصة الطلاب والمستقبل.",
      },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "تسجيل الدخول | الطلاب والمستقبل" },
      {
        property: "og:description",
        content: "دخول الطلبة وإدارة تحديثات منصة الطلاب والمستقبل.",
      },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [checking, setChecking] = useState(true);
  const isPreview = typeof window !== "undefined" && detectIsSandboxPreviewFrame();

  const completeNavigationForEmail = (userEmail: string) => {
    if (detectIsSandboxPreviewFrame()) {
      void navigate({ to: "/account" });
      return;
    }
    const isSup = SUPERVISOR_EMAILS.some((e) => e.toLowerCase() === userEmail.trim().toLowerCase());
    void navigate({ to: isSup ? "/updates" : "/account" });
  };

  useEffect(() => {
    if (detectIsSandboxPreviewFrame()) {
      const localUser = getLocalAuthUser();
      if (localUser?.email) completeNavigationForEmail(localUser.email);
      setChecking(false);
      return;
    }
    void (async () => {
      try {
        await consumeSsoToken(supabase);
        const { data } = await supabase.auth.getSession();
        if (data?.session?.user?.email) {
          completeNavigationForEmail(data.session.user.email);
          return;
        }
      } catch {
        // fall through to the sign-in button
      }
      setChecking(false);
    })();
  }, [navigate]);

  // the admin's sandbox preview frame only: an isolated demo user, never a real login
  function handlePreviewSubmit(event: React.FormEvent) {
    event.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    saveLocalAuthUser({ email: cleanEmail, provider: "email" });
    completeNavigationForEmail(cleanEmail);
  }

  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <div className="card-surface p-6 sm:p-8">
        <h1 className="font-display text-2xl font-extrabold">تسجيل الدخول إلى المنصة</h1>
        <p className="text-muted-foreground mt-2 text-sm leading-7">
          منصة الطلاب والمستقبل جزء من ذروة العلم: ادخل بحسابك في ذروة العلم مرة وحدة، وبتلاقي حالك
          مسجّل بكل منصاتها.
        </p>

        {isPreview ? (
          <form onSubmit={handlePreviewSubmit} className="mt-6 space-y-3.5">
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="بريد تجريبي للمعاينة"
              className="border-border bg-background focus:border-brand w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/25"
            />
            <button
              type="submit"
              className="bg-brand text-brand-foreground w-full rounded-xl px-4 py-3 text-sm font-bold shadow-sm"
            >
              دخول المعاينة
            </button>
          </form>
        ) : (
          <button
            type="button"
            disabled={checking}
            onClick={() => signInViaAlthrow(`${window.location.origin}/auth`)}
            className="bg-brand text-brand-foreground mt-6 w-full rounded-xl px-4 py-3 text-sm font-bold shadow-sm transition-opacity hover:opacity-95 cursor-pointer disabled:opacity-60"
          >
            {checking ? "لحظة…" : "سجّل الدخول بحساب ذروة العلم"}
          </button>
        )}
      </div>
    </div>
  );
}
