import { useEffect, useState } from "react";
import type { User, Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { consumeSsoToken } from "@/integrations/supabase/althrowAuth";
import { detectIsSandboxPreviewFrame } from "@/lib/platform-sandbox";

export const SUPERVISOR_EMAILS = ["mralrba0@gmail.com", "jowmahmoud6@gmail.com"] as const;

export const EXECUTIVE_ADMIN_EMAIL = SUPERVISOR_EMAILS[0];

export const LOCAL_AUTH_STORAGE_KEY = "sf_local_auth_user_v1";
export const PREVIEW_ISOLATED_AUTH_KEY = "sf_preview_isolated_auth_v1";

/**
 * قراءة جلسة المستخدم مع عزل تام 100% بين المنصة الرئيسية وشاشة المعاينة الحية:
 * - إذا كانت الصفحة داخل شاشة المعاينة (Sandbox Preview)، نقرأ حصراً من sessionStorage المعزولة للإطار الفرعي فقط.
 * - إذا كانت في المنصة الرئيسية، نقرأ من localStorage الرسمية.
 */
export function getLocalAuthUser(): User | null {
  if (typeof window === "undefined") return null;
  const isPreview = detectIsSandboxPreviewFrame();
  // A typed-in email is never a login on the real site: only the admin's sandbox preview frame
  // (which can't open the protected pages) keeps its isolated demo user. Real sign-in = afaqalilm.com.
  if (!isPreview) {
    localStorage.removeItem(LOCAL_AUTH_STORAGE_KEY);
    return null;
  }
  try {
    const raw = isPreview
      ? sessionStorage.getItem(PREVIEW_ISOLATED_AUTH_KEY)
      : localStorage.getItem(LOCAL_AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as User;
    if (parsed && typeof parsed.email === "string" && parsed.email.includes("@")) {
      return parsed;
    }
  } catch {
    // ignore invalid JSON
  }
  return null;
}

export function saveLocalAuthUser(opts: {
  email: string;
  name?: string;
  avatarUrl?: string;
  provider?: "email";
}): User {
  const cleanEmail = opts.email.trim().toLowerCase();
  const isSupervisor = SUPERVISOR_EMAILS.some((e) => e.toLowerCase() === cleanEmail);
  const defaultName =
    cleanEmail === "mralrba0@gmail.com"
      ? "عمر الرباع"
      : cleanEmail === "jowmahmoud6@gmail.com"
        ? "محمود جوارنة"
        : opts.name?.trim() || cleanEmail.split("@")[0] || "طالب";

  const userObj: User = {
    id: `local-${cleanEmail.replace(/[^a-z0-9]/g, "-")}`,
    app_metadata: {
      provider: opts.provider ?? "email",
      role: isSupervisor ? "admin" : "student",
    },
    user_metadata: {
      full_name: defaultName,
      name: defaultName,
      avatar_url: opts.avatarUrl || undefined,
    },
    aud: "authenticated",
    created_at: new Date().toISOString(),
    email: cleanEmail,
  };

  if (typeof window !== "undefined") {
    const isPreview = detectIsSandboxPreviewFrame();
    if (isPreview) {
      sessionStorage.setItem(PREVIEW_ISOLATED_AUTH_KEY, JSON.stringify(userObj));
      window.dispatchEvent(new Event("sf-preview-auth-changed"));
    } else {
      localStorage.setItem(LOCAL_AUTH_STORAGE_KEY, JSON.stringify(userObj));
      window.dispatchEvent(new Event("sf-local-auth-changed"));
    }
  }
  return userObj;
}

export function clearLocalAuthUser() {
  if (typeof window !== "undefined") {
    const isPreview = detectIsSandboxPreviewFrame();
    if (isPreview) {
      sessionStorage.removeItem(PREVIEW_ISOLATED_AUTH_KEY);
      window.dispatchEvent(new Event("sf-preview-auth-changed"));
    } else {
      localStorage.removeItem(LOCAL_AUTH_STORAGE_KEY);
      window.dispatchEvent(new Event("sf-local-auth-changed"));
    }
  }
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(() => getLocalAuthUser());
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const isPreview = detectIsSandboxPreviewFrame();

    // إذا كنا داخل شاشة المعاينة الحية: عزل تام 100% عن جلسة المشرف وجلسة Supabase الرئيسية
    if (isPreview) {
      setUser(getLocalAuthUser());
      setSession(null);
      setLoading(false);

      const onPreviewAuthChange = () => {
        if (!mounted) return;
        setUser(getLocalAuthUser());
        setLoading(false);
      };

      window.addEventListener("sf-preview-auth-changed", onPreviewAuthChange);
      return () => {
        mounted = false;
        window.removeEventListener("sf-preview-auth-changed", onPreviewAuthChange);
      };
    }

    const syncLocal = () => {
      const localUser = getLocalAuthUser();
      if (localUser && mounted) {
        setUser(localUser);
        setLoading(false);
        return true;
      }
      return false;
    };

    async function loadSession() {
      if (syncLocal()) return;
      try {
        // coming back from www.afaqalilm.com/sso with a one-time token: turn it into a session
        await consumeSsoToken(supabase);
        const { data } = await supabase.auth.getSession();
        if (mounted) {
          if (data.session?.user) {
            setSession(data.session);
            setUser(data.session.user);
          } else {
            setUser(getLocalAuthUser());
          }
        }
      } catch {
        if (mounted) {
          setUser(getLocalAuthUser());
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    void loadSession();

    const onLocalChange = () => {
      if (!mounted) return;
      setUser(getLocalAuthUser());
      setLoading(false);
    };

    window.addEventListener("sf-local-auth-changed", onLocalChange);

    let subscription: { unsubscribe: () => void } | null = null;
    try {
      const res = supabase.auth.onAuthStateChange((_event, currentSession) => {
        if (mounted) {
          if (currentSession?.user) {
            setSession(currentSession);
            setUser(currentSession.user);
          } else {
            setSession(null);
            setUser(getLocalAuthUser());
          }
          setLoading(false);
        }
      });
      subscription = res.data.subscription;
    } catch {
      // ignore if supabase client fails
    }

    return () => {
      mounted = false;
      window.removeEventListener("sf-local-auth-changed", onLocalChange);
      subscription?.unsubscribe();
    };
  }, []);

  const avatarUrl =
    (user?.user_metadata?.avatar_url as string | undefined) ||
    (user?.user_metadata?.picture as string | undefined) ||
    null;

  const displayName =
    (user?.user_metadata?.full_name as string | undefined) ||
    (user?.user_metadata?.name as string | undefined) ||
    (user?.email ? user.email.split("@")[0] : "طالب");

  const isAdmin =
    Boolean(
      user?.email && SUPERVISOR_EMAILS.some((e) => e.toLowerCase() === user.email?.toLowerCase()),
    ) || Boolean(user?.app_metadata?.role === "admin");

  const signOut = async () => {
    const isPreview = detectIsSandboxPreviewFrame();
    if (isPreview) {
      // تسجيل الخروج داخل شاشة المعاينة يمسح جلسة المعاينة المعزولة فقط ولا يلمس جلسة المنصة الرئيسية أبداً!
      clearLocalAuthUser();
      if (typeof window !== "undefined") {
        window.location.assign("/?sandbox_preview=1");
      }
      return;
    }

    clearLocalAuthUser();
    try {
      await supabase.auth.signOut();
    } catch {
      // ignore offline signOut errors
    }
    if (typeof window !== "undefined") {
      window.location.assign("/");
    }
  };

  return {
    user,
    session,
    loading,
    avatarUrl,
    displayName,
    isAdmin,
    signOut,
  };
}
