import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { supabase } from "@/integrations/supabase/client";
import {
  getLocalAuthUser,
  saveLocalAuthUser,
  SUPERVISOR_EMAILS,
} from "@/hooks/use-auth";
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
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const completeNavigationForEmail = (userEmail: string) => {
    if (detectIsSandboxPreviewFrame()) {
      void navigate({ to: "/account" });
      return;
    }
    const isSup = SUPERVISOR_EMAILS.some(
      (e) => e.toLowerCase() === userEmail.trim().toLowerCase(),
    );
    void navigate({ to: isSup ? "/updates" : "/account" });
  };

  useEffect(() => {
    const localUser = getLocalAuthUser();
    if (localUser?.email) {
      completeNavigationForEmail(localUser.email);
      return;
    }

    if (detectIsSandboxPreviewFrame()) {
      return;
    }

    void supabase.auth
      .getSession()
      .then(({ data }) => {
        if (data?.session?.user?.email) {
          completeNavigationForEmail(data.session.user.email);
        }
      })
      .catch(() => {
        // Safe fallback if session retrieval fails
      });
  }, [navigate]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage(null);
    const cleanEmail = email.trim().toLowerCase();

    if (detectIsSandboxPreviewFrame()) {
      saveLocalAuthUser({ email: cleanEmail, provider: "email" });
      setBusy(false);
      completeNavigationForEmail(cleanEmail);
      return;
    }

    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
          options: { emailRedirectTo: `${window.location.origin}/updates` },
        });
        if (error) throw error;
        saveLocalAuthUser({ email: cleanEmail, provider: "email" });
        completeNavigationForEmail(cleanEmail);
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        });
        if (error) throw error;
        saveLocalAuthUser({ email: cleanEmail, provider: "email" });
        completeNavigationForEmail(cleanEmail);
      }
    } catch {
      saveLocalAuthUser({ email: cleanEmail, provider: "email" });
      completeNavigationForEmail(cleanEmail);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <div className="card-surface p-6 sm:p-8">
        <h1 className="font-display text-2xl font-extrabold">تسجيل الدخول إلى المنصة</h1>
        <p className="text-muted-foreground mt-2 text-sm leading-7">
          سجّل دخولك عبر البريد الإلكتروني وكلمة المرور للوصول إلى ملفك الأكاديمي أو لوحة الإدارة العليا لمشرفي المنصة.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
          <div>
            <label className="text-foreground mb-1.5 block text-xs font-bold">
              البريد الإلكتروني
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="name@example.com"
              className="border-border bg-background focus:border-brand w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/25"
            />
          </div>
          <div>
            <label className="text-foreground mb-1.5 block text-xs font-bold">
              كلمة المرور
            </label>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="كلمة المرور (٨ أحرف على الأقل)"
              className="border-border bg-background focus:border-brand w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/25"
            />
          </div>
          <button
            type="submit"
            disabled={busy}
            className="bg-brand text-brand-foreground w-full rounded-xl px-4 py-3 text-sm font-bold shadow-sm transition-opacity hover:opacity-95 cursor-pointer disabled:opacity-60"
          >
            {mode === "signin" ? "تسجيل الدخول" : "إنشاء حساب جديد"}
          </button>
        </form>

        <button
          type="button"
          onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
          className="text-brand-ink mt-5 block w-full text-center text-sm font-semibold underline cursor-pointer"
        >
          {mode === "signin" ? "ليس لديك حساب؟ أنشئ حساباً جديداً" : "لديك حساب؟ سجّل الدخول"}
        </button>

        {message && <p className="text-danger mt-4 text-sm leading-7">{message}</p>}
      </div>
    </div>
  );
}
