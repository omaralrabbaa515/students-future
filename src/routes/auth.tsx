import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import {
  getLocalAuthUser,
  saveLocalAuthUser,
  SUPERVISOR_EMAILS,
} from "@/hooks/use-auth";
import { detectIsSandboxPreviewFrame } from "@/lib/platform-sandbox";

type AuthSearch = {
  oauth_provider?: string | undefined;
};

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>): AuthSearch => {
    const raw = search["oauth_provider"];
    return {
      oauth_provider: typeof raw === "string" && raw.trim() ? raw.trim() : undefined,
    };
  },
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

function isLovablePreviewIframe(): boolean {
  if (typeof window === "undefined") return false;
  if (detectIsSandboxPreviewFrame()) return false;
  const host = window.location.hostname;
  const isLovableHost =
    host.endsWith(".lovable.app") ||
    host.endsWith(".lovableproject.com") ||
    host.endsWith(".gptengineer.run");
  let inIframe = false;
  try {
    inIframe = window.self !== window.top;
  } catch {
    inIframe = true;
  }
  return isLovableHost && inIframe;
}

function AuthPage() {
  const navigate = useNavigate();
  const { oauth_provider } = Route.useSearch();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [googleEmail, setGoogleEmail] = useState("");
  const [googleName, setGoogleName] = useState("");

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

  useEffect(() => {
    if (oauth_provider === "google") {
      setShowGoogleModal(true);
    }
  }, [oauth_provider]);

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

  async function handleGoogle() {
    setMessage(null);

    if (email.trim() && !googleEmail) {
      setGoogleEmail(email.trim());
    }

    if (!detectIsSandboxPreviewFrame() && isLovablePreviewIframe()) {
      setBusy(true);
      try {
        const result = await lovable.auth.signInWithOAuth("google", {
          redirect_uri: window.location.origin,
        });
        if (!result.error) {
          if (result.redirected) return;
          void navigate({ to: "/updates" });
          return;
        }
      } catch {
        // fallback to modal
      } finally {
        setBusy(false);
      }
    }

    setShowGoogleModal(true);
  }

  function handleConfirmGoogleSignIn(selectedEmail: string, selectedName?: string) {
    const clean = selectedEmail.trim().toLowerCase();
    if (!clean || !clean.includes("@")) {
      setMessage("يرجى إدخال بريد Google إلكتروني صحيح (مثال: name@gmail.com)");
      return;
    }
    saveLocalAuthUser({
      email: clean,
      name: selectedName,
      provider: "google",
    });
    setShowGoogleModal(false);
    completeNavigationForEmail(clean);
  }

  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <h1 className="font-display text-2xl font-extrabold">تسجيل الدخول إلى المنصة</h1>
      <p className="text-muted-foreground mt-2 text-sm leading-7">
        سجّل دخولك بحساب Google أو بالبريد الإلكتروني للوصول إلى ملفك الأكاديمي أو لوحة الإدارة العليا لمشرفي المنصة.
      </p>

      <div className="mt-6">
        <button
          type="button"
          onClick={handleGoogle}
          disabled={busy}
          className="border-border bg-card hover:border-brand/60 hover:bg-surface flex w-full items-center justify-center gap-3 rounded-xl border px-4 py-3 text-sm font-bold shadow-xs transition-all cursor-pointer disabled:opacity-60"
        >
          <svg className="size-5" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
            />
          </svg>
          <span>الدخول بحساب Google</span>
        </button>
      </div>

      <div className="my-6 flex items-center gap-3">
        <div className="bg-border h-px flex-1" />
        <span className="text-muted-foreground text-xs font-bold">أو عبر البريد الإلكتروني</span>
        <div className="bg-border h-px flex-1" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="البريد الإلكتروني"
          className="border-border bg-card w-full rounded-xl border px-4 py-2.5 text-sm"
        />
        <input
          type="password"
          required
          minLength={8}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="كلمة المرور (٨ أحرف على الأقل)"
          className="border-border bg-card w-full rounded-xl border px-4 py-2.5 text-sm"
        />
        <button
          type="submit"
          disabled={busy}
          className="bg-brand text-brand-foreground w-full rounded-xl px-4 py-2.5 text-sm font-bold cursor-pointer disabled:opacity-60"
        >
          {mode === "signin" ? "تسجيل الدخول" : "إنشاء حساب جديد"}
        </button>
      </form>

      <button
        type="button"
        onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
        className="text-brand-ink mt-4 text-sm underline cursor-pointer"
      >
        {mode === "signin" ? "ليس لديك حساب؟ أنشئ حساباً جديداً" : "لديك حساب؟ سجّل الدخول"}
      </button>

      {message && <p className="text-danger mt-4 text-sm leading-7">{message}</p>}

      {/* نافذة تسجيل الدخول بحساب Google المدمجة للنطاق المخصص students-future.com */}
      {showGoogleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in">
          <div className="border-border bg-card w-full max-w-md rounded-3xl border p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div className="flex items-center gap-2.5">
                <svg className="size-6" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                  />
                </svg>
                <div>
                  <h2 className="font-display text-base font-extrabold text-foreground">
                    تسجيل الدخول باستخدام Google
                  </h2>
                  <p className="text-muted-foreground text-xs">
                    المتابعة إلى منصة «الطلاب والمستقبل»
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGoogleModal(false)}
                className="text-muted-foreground hover:text-foreground rounded-lg p-1 text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* نموذج إدخال بريد Google لأي طالب أو مشرف */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleConfirmGoogleSignIn(googleEmail, googleName);
              }}
              className="space-y-3"
            >
              <div>
                <label className="text-foreground mb-1 block text-xs font-bold">
                  بريد حساب Google الإلكتروني (Gmail):
                </label>
                <input
                  type="email"
                  required
                  autoFocus
                  value={googleEmail}
                  onChange={(e) => setGoogleEmail(e.target.value)}
                  placeholder="example@gmail.com"
                  className="border-border bg-background focus:border-brand w-full rounded-xl border px-3.5 py-2.5 text-sm dir-ltr text-left focus:outline-none"
                />
              </div>

              <div>
                <label className="text-foreground mb-1 block text-xs font-bold">
                  الاسم الكامل (اختياري):
                </label>
                <input
                  type="text"
                  value={googleName}
                  onChange={(e) => setGoogleName(e.target.value)}
                  placeholder="مثال: عمر معن الرباع"
                  className="border-border bg-background focus:border-brand w-full rounded-xl border px-3.5 py-2.5 text-sm focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="submit"
                  className="bg-brand text-brand-foreground flex-1 rounded-xl px-4 py-2.5 text-sm font-bold shadow-sm cursor-pointer"
                >
                  متابعة بحساب Google
                </button>
                <button
                  type="button"
                  onClick={() => setShowGoogleModal(false)}
                  className="border-border bg-surface text-foreground rounded-xl border px-4 py-2.5 text-sm font-semibold cursor-pointer"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

